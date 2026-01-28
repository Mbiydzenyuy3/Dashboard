/**
 * Kith Analytics SDK - Real-time tracking for web applications
 *
 * This SDK captures user behavior events and sends them to the Kith Analytics backend.
 * Track page views, clicks, form submissions, authentication, and custom events.
 *
 * @version 1.0.0
 * @license MIT
 */

(function (global) {
  "use strict";

  // Configuration
  const DEFAULT_CONFIG = {
    apiUrl: "http://localhost:3001/api/v1",
    sessionTimeout: 30 * 60 * 1000, // 30 minutes
    batchSize: 10,
    batchInterval: 5000, // 5 seconds
    debug: false
  };

  // SDK State
  let config = { ...DEFAULT_CONFIG };
  let sessionId = null;
  let userId = null;
  let eventQueue = [];
  let batchInterval = null;
  let sessionTimeout = null;
  let pageStartTime = null;
  let isInitialized = false;

  // ====================
  // Utility Functions
  // ====================

  function log(...args) {
    if (config.debug) {
      console.log("[Kith Analytics]", ...args);
    }
  }

  function generateId() {
    return "xxxxxxxxxxxx4xxxyxxxxxxxxxxxxxxx".replace(/[xy]/g, function (c) {
      const r = (Math.random() * 16) | 0;
      const v = c === "x" ? r : (r & 0x3) | 0x8;
      return v.toString(16);
    });
  }

  function getSessionStorage(key) {
    try {
      return sessionStorage.getItem(key);
    } catch (e) {
      return null;
    }
  }

  function setSessionStorage(key, value) {
    try {
      sessionStorage.setItem(key, value);
    } catch (e) {
      // Ignore
    }
  }

  function getLocalStorage(key) {
    try {
      return localStorage.getItem(key);
    } catch (e) {
      return null;
    }
  }

  function setLocalStorage(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (e) {
      // Ignore
    }
  }

  // ====================
  // Core SDK Functions
  // ====================

  /**
   * Initialize the Kith Analytics SDK
   * @param {string} trackingId - Your Kith tracking ID
   * @param {Object} options - Configuration options
   */
  function init(trackingId, options = {}) {
    if (isInitialized) {
      log("SDK already initialized");
      return;
    }

    config = { ...DEFAULT_CONFIG, ...options };

    // Restore or create session
    sessionId = getSessionStorage("kith_session_id");
    userId = getLocalStorage("kith_user_id");

    // Start tracking
    startSession(trackingId);

    // Setup page visibility tracking
    setupVisibilityTracking();

    // Setup beforeunload tracking
    setupBeforeUnload();

    // Start batch processor
    startBatchProcessor();

    isInitialized = true;
    log("SDK initialized with trackingId:", trackingId);
  }

  /**
   * Start a new tracking session
   */
  async function startSession(trackingId) {
    if (!sessionId) {
      // Register session with backend
      try {
        const response = await fetch(`${config.apiUrl}/track/session/start`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            trackingId,
            userId,
            userAgent: navigator.userAgent,
            referrer: document.referrer
          })
        });

        if (response.ok) {
          const data = await response.json();
          sessionId = data.sessionId;
          setSessionStorage("kith_session_id", sessionId);
        }
      } catch (error) {
        log("Failed to register session:", error);
        sessionId = generateId();
        setSessionStorage("kith_session_id", sessionId);
      }
    }

    // Reset session timeout
    resetSessionTimeout();

    // Track page view
    trackPageView();
  }

  /**
   * Reset session timeout
   */
  function resetSessionTimeout() {
    if (sessionTimeout) {
      clearTimeout(sessionTimeout);
    }

    sessionTimeout = setTimeout(() => {
      log("Session timeout - ending session");
      endSession();
    }, config.sessionTimeout);
  }

  /**
   * End the current session
   */
  async function endSession() {
    if (!sessionId) return;

    const duration = Date.now() - (pageStartTime || Date.now());

    try {
      await fetch(`${config.apiUrl}/track/session/end`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sessionId,
          duration,
          pagesViewed: 1,
          eventsCount: eventQueue.length
        })
      });
    } catch (error) {
      log("Failed to end session:", error);
    }

    sessionId = null;
    setSessionStorage("kith_session_id", "");
  }

  /**
   * Track a page view
   */
  function trackPageView(pagePath) {
    pageStartTime = Date.now();

    track("pageview", pagePath || window.location.pathname, {
      title: document.title,
      url: window.location.href,
      referrer: document.referrer,
      timestamp: new Date().toISOString()
    });
  }

  /**
   * Track a custom event
   * @param {string} eventName - Name of the event
   * @param {Object} properties - Event properties
   */
  function trackEvent(eventName, properties = {}) {
    track(eventName, window.location.pathname, properties);
  }

  /**
   * Track user authentication
   * @param {string} userId - User identifier
   * @param {Object} properties - Auth properties
   */
  function trackAuth(userId, properties = {}) {
    setLocalStorage("kith_user_id", userId);
    userId = userId;

    track("auth", window.location.pathname, {
      userId,
      authenticated: true,
      ...properties
    });
  }

  /**
   * Track a click event
   * @param {HTMLElement} element - Clicked element
   * @param {string} selector - CSS selector for the element
   */
  function trackClick(element, selector) {
    const properties = {
      tagName: element.tagName.toLowerCase(),
      text: element.textContent?.substring(0, 100),
      className: element.className,
      id: element.id,
      selector
    };

    track("click", window.location.pathname, properties);
  }

  /**
   * Track form submission
   * @param {HTMLFormElement} form - Submitted form
   * @param {Object} formData - Form data
   */
  function trackFormSubmit(form, formData = {}) {
    const properties = {
      formId: form.id,
      formName: form.name,
      action: form.action,
      method: form.method,
      ...formData
    };

    track("form_submit", window.location.pathname, properties);
  }

  /**
   * Track errors
   * @param {Error|Object} error - Error object or info
   * @param {string} context - Error context
   */
  function trackError(error, context = "") {
    track("error", window.location.pathname, {
      message: error.message || String(error),
      stack: error.stack,
      context,
      timestamp: new Date().toISOString()
    });
  }

  /**
   * Core tracking function
   */
  async function track(type, page, properties = {}) {
    const event = {
      trackingId: getTrackingId(),
      type,
      page,
      url: window.location.href,
      sessionId,
      userId,
      metadata: {
        ...properties,
        timestamp: new Date().toISOString()
      },
      userAgent: navigator.userAgent,
      referrer: document.referrer
    };

    // Add to queue
    eventQueue.push(event);

    // Send immediately for important events
    if (type === "auth" || type === "error") {
      await sendEvents([event]);
    }
  }

  /**
   * Get the current tracking ID
   */
  function getTrackingId() {
    return getSessionStorage("kith_tracking_id") || "";
  }

  /**
   * Set the tracking ID
   */
  function setTrackingId(id) {
    setSessionStorage("kith_tracking_id", id);
  }

  // ====================
  // Batch Processing
  // ====================

  function startBatchProcessor() {
    if (batchInterval) return;

    batchInterval = setInterval(async () => {
      if (eventQueue.length >= config.batchSize) {
        await flushEvents();
      }
    }, config.batchInterval);
  }

  async function flushEvents() {
    if (eventQueue.length === 0) return;

    const eventsToSend = eventQueue.splice(0, config.batchSize);
    await sendEvents(eventsToSend);
  }

  async function sendEvents(events) {
    if (!sessionId) {
      log("No session ID, cannot send events");
      return;
    }

    try {
      const response = await fetch(`${config.apiUrl}/track/event`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          trackingId: getTrackingId(),
          events
        })
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      log(`Sent ${events.length} events`);
    } catch (error) {
      log("Failed to send events:", error);
      // Put events back in queue
      eventQueue.unshift(...events);
    }
  }

  // ====================
  // Event Listeners
  // ====================

  function setupVisibilityTracking() {
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "hidden") {
        flushEvents();
      } else if (document.visibilityState === "visible") {
        resetSessionTimeout();
      }
    });
  }

  function setupBeforeUnload() {
    window.addEventListener("beforeunload", () => {
      // Send remaining events synchronously
      if (eventQueue.length > 0) {
        const blob = new Blob(
          [
            JSON.stringify({
              trackingId: getTrackingId(),
              events: eventQueue
            })
          ],
          { type: "application/json" }
        );

        navigator.sendBeacon(`${config.apiUrl}/track/event/batch`, blob);
      }
    });
  }

  // Auto-initialize if data-kith attribute is present
  if (
    document.currentScript &&
    document.currentScript.getAttribute("data-auto-init") !== "false"
  ) {
    const trackingId = document.currentScript.getAttribute("data-tracking-id");
    if (trackingId) {
      init(trackingId);
    }
  }

  // Expose SDK API
  global.kith = global.kith || {
    init,
    track: trackEvent,
    trackPageView,
    trackClick,
    trackFormSubmit,
    trackAuth,
    trackError,
    setTrackingId,
    getTrackingId,
    setUserId: (id) => {
      userId = id;
      setLocalStorage("kith_user_id", id);
    },
    getUserId: () => userId,
    flush: flushEvents,
    config: (key, value) => {
      if (value !== undefined) {
        config[key] = value;
        return value;
      }
      return config[key];
    }
  };
})(typeof window !== "undefined" ? window : global);
