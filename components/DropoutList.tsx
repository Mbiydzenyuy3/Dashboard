
import React from 'react';
import { DROPOUT_POINTS } from '../constants';

const DropoutList: React.FC = () => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
      <h3 className="text-lg font-semibold text-slate-800 mb-6">Retention Funnel (Dropout Points)</h3>
      <div className="space-y-6">
        {DROPOUT_POINTS.map((point, index) => (
          <div key={index} className="space-y-2">
            <div className="flex justify-between text-sm font-medium">
              <span className="text-slate-600">{point.page}</span>
              <span className="text-slate-900">{point.dropouts.toLocaleString()} dropouts</span>
            </div>
            <div className="relative h-2 w-full bg-slate-100 rounded-full overflow-hidden">
              <div 
                className="absolute top-0 left-0 h-full bg-indigo-500 rounded-full transition-all duration-500"
                style={{ width: `${point.percentage}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DropoutList;
