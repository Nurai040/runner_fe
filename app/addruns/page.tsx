"use client";

import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";

export default function AddRun() {
  const [distance, setDistance] = useState("");
  const [time, setTime] = useState("");
  const [location, setLocation] = useState("");
  const [photoFile, setPhoto] = useState<File | null>(null);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("distance", distance);
    formData.append("time", time);
    formData.append("location", location);

    let uploadedPhotoUrl = "";
    if (photoFile) {
      const uploadData = new FormData();
      uploadData.append("file", photoFile);

      const uploadRes = await axios.post(
        "https://runnerbe-production.up.railway.app/upload",
        uploadData
      );

      uploadedPhotoUrl = uploadRes.data.url;
    }

    if (uploadedPhotoUrl !== "") {
      formData.append("photoUrl", uploadedPhotoUrl);
    }
    try {
      const token = localStorage.getItem("token");

      await axios.post(
        "https://runnerbe-production.up.railway.app/runs",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      router.push("/dashboard");
    } catch (error) {
      console.error("Error uploading run:", error);
    }
  };

  return (
    <div className="max-w-md mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Add Run</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="number"
          step="any"
          placeholder="Distance (km)"
          value={distance}
          onChange={(e) => setDistance(e.target.value)}
          className="w-full border p-2 rounded"
          required
        />
        <input
          type="number"
          step="any"
          placeholder="Time (min)"
          value={time}
          onChange={(e) => setTime(e.target.value)}
          className="w-full border p-2 rounded"
          required
        />
        <input
          type="text"
          placeholder="Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="w-full border p-2 rounded"
          required
        />
        <input
          type="file"
          accept="image/*"
          onChange={(e) => {
            if (e.target.files && e.target.files.length > 0) {
              setPhoto(e.target.files[0]);
            }
          }}
          className="w-full"
        />
        <button
          type="submit"
          className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
        >
          Submit
        </button>
      </form>
    </div>
  );
}
