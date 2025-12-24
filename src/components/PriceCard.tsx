// src/components/PriceCard.tsx
import React from 'react';
import { DollarSign, AlertTriangle } from 'lucide-react';

interface PriceCardProps {
  activityName: string;
  cost: number;
  day: number;
  time: string;
  description: string;
}

export default function PriceCard({ activityName, cost, day, time, description }: PriceCardProps) {
  // Simulating "Street Smart" logic for the prototype
  // In a real app, this would come from the database
  const fairPriceLower = Math.floor(cost * 0.6); // 40% lower
  const fairPriceUpper = Math.floor(cost * 0.8); // 20% lower
  const isScamRisk = cost > 50; // Arbitrary flag for demo

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-3">
        <div>
          <span className="inline-block bg-blue-100 text-blue-800 text-xs font-bold px-2 py-0.5 rounded-full mb-2">
            Day {day} • {time}
          </span>
          <h3 className="font-bold text-lg text-slate-900 leading-tight">{activityName}</h3>
        </div>
        <div className="text-right">
            <p className="text-xs text-slate-500 font-medium uppercase">Official Price</p>
            <p className="text-xl font-bold text-slate-900">${cost}</p>
        </div>
      </div>

      <p className="text-sm text-slate-600 mb-4 leading-relaxed">{description}</p>

      {/* The "Street Smart" Intelligence Layer */}
      <div className="bg-slate-50 rounded-lg p-3 border border-slate-100">
        <div className="flex items-center gap-2 mb-1">
          <DollarSign className="w-4 h-4 text-green-600" />
          <span className="text-sm font-bold text-slate-700">Street Smart Price:</span>
          <span className="text-sm text-green-700 font-bold bg-green-100 px-1.5 rounded">
            ${fairPriceLower} - ${fairPriceUpper}
          </span>
        </div>
        
        {isScamRisk && (
            <div className="flex items-start gap-2 mt-2 text-xs text-amber-700 bg-amber-50 p-2 rounded">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>High tourist markup detected. Negotiate hard or book online in advance.</span>
            </div>
        )}
      </div>
    </div>
  );
}