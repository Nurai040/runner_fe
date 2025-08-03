"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import dynamic from "next/dynamic";

// Lazy load Map so it works only on client
const Map = dynamic(() => import("./Map"), { ssr: false });

type Run = {
  id: number;
  distance: number;
  time: number;
  location: string;
  photoUrl?: string;
  createdAt: string;
};

export default function Dashboard() {
  const [runs, setRuns] = useState<Run[]>([]);
  const [selectedRun, setSelectedRun] = useState<Run | null>(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    axios
      .get("https://runnerbe-production.up.railway.app/runs", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setRuns(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="p-4 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Your Runs</h1>
      <table className="w-full text-sm border">
        <thead>
          <tr className="bg-gray-100 text-left">
            <th className="p-2">Date</th>
            <th className="p-2">Location</th>
            <th className="p-2">Distance (km)</th>
            <th className="p-2">Time (min)</th>
            <th className="p-2">Pace</th>
            <th className="p-2">Photo</th>
            <th className="p-2">Map</th>
          </tr>
        </thead>
        <tbody>
          {runs.map((run) => (
            <tr key={run.id} className="border-t">
              <td className="p-2">
                {new Date(run.createdAt).toLocaleDateString()}
              </td>
              <td className="p-2">{run.location}</td>
              <td className="p-2">{run.distance}</td>
              <td className="p-2">{run.time}</td>
              <td className="p-2">
                {(run.time / run.distance).toFixed(2)} min/km
              </td>
              <td className="p-2">
                {run.photoUrl && (
                  <img
                    src={`https://runnerbe-production.up.railway.app${run.photoUrl}`}
                    alt="run"
                    className="w-12 h-12 object-cover cursor-pointer"
                    onClick={() =>
                      window.open(
                        `https://runnerbe-production.up.railway.app${run.photoUrl}`,
                        "_blank"
                      )
                    }
                  />
                )}
              </td>
              <td className="p-2">
                <button
                  className="text-blue-600 underline"
                  onClick={() => setSelectedRun(run)}
                >
                  View Map
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {selectedRun && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50">
          <div className="bg-white p-4 rounded-lg w-[90%] max-w-lg">
            <h2 className="text-xl font-bold mb-2">
              Map - {selectedRun.location}
            </h2>
            <Map location={selectedRun.location} />
            <button
              onClick={() => setSelectedRun(null)}
              className="mt-4 px-4 py-2 bg-blue-600 text-white rounded"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
