// src/app/page.tsx
"use client"; // This tells Next.js this is an interactive page

import { useState } from "react";
import { Plane, Map, Sparkles, Loader2 } from "lucide-react";
import PriceCard from "../components/PriceCard";

// Define the shape of our data
interface Activity {
  activity_name: string;
  day_number: number;
  time_of_day: string;
  description: string;
  estimated_official_cost: number;
}

export default function Home() {
  // State variables (The "Memory" of the page)
  const [loading, setLoading] = useState(false);
  const [itinerary, setItinerary] = useState<Activity[]>([]);
  
  // Form inputs
  const [destination, setDestination] = useState("Tokyo");
  const [days, setDays] = useState(3);
  const [vibe, setVibe] = useState("Cyberpunk & Food");

  // The function that talks to your Backend
  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault(); // Stop page from reloading
    setLoading(true);
    setItinerary([]); // Clear previous results

    try {
      const response = await fetch("http://127.0.0.1:8000/api/generate-trip", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ destination, days, vibe }),
      });

      const data = await response.json();
      
      if (data.activities) {
        setItinerary(data.activities);
      } else {
        console.error("No activities found", data);
      }
    } catch (error) {
      console.error("Failed to fetch:", error);
      alert("Error connecting to server. Is the backend running?");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 pb-20">
      {/* Header / Hero Section */}
      <div className="bg-slate-900 text-white py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-4">
            <Plane className="w-8 h-8 text-blue-400" />
            <h1 className="text-3xl font-bold tracking-tight">Street Smarts Travel</h1>
          </div>
          <p className="text-slate-400 text-lg max-w-2xl">
            Don't just visit—survive. AI-powered itineraries that expose tourist traps and reveal real local prices.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 -mt-8">
        {/* The Input Form */}
        <div className="bg-white rounded-xl shadow-xl p-6 border border-slate-200">
          <form onSubmit={handleGenerate} className="grid md:grid-cols-4 gap-4 items-end">
            
            <div className="col-span-1 md:col-span-1">
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Destination</label>
              <div className="relative">
                <Map className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-slate-900 font-medium"
                />
              </div>
            </div>

            <div className="col-span-1 md:col-span-1">
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Days</label>
              <select 
                value={days}
                onChange={(e) => setDays(Number(e.target.value))}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-slate-900 font-medium"
              >
                {[1, 2, 3, 4, 5, 7].map(num => (
                  <option key={num} value={num}>{num} Days</option>
                ))}
              </select>
            </div>

            <div className="col-span-1 md:col-span-1">
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Vibe</label>
              <div className="relative">
                <Sparkles className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  value={vibe}
                  onChange={(e) => setVibe(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-slate-900 font-medium"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="col-span-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg transition-colors flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Thinking...
                </>
              ) : (
                "Generate Plan"
              )}
            </button>
          </form>
        </div>

        {/* The Results Section */}
        {itinerary.length > 0 && (
          <div className="mt-12">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Your Street Smart Plan</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {itinerary.map((item, index) => (
                <PriceCard
                  key={index}
                  activityName={item.activity_name}
                  day={item.day_number}
                  time={item.time_of_day}
                  cost={item.estimated_official_cost}
                  description={item.description}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}