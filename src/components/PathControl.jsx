// src/components/PathControl.jsx
import React, { useState, useEffect } from "react";
import { rtdb } from "../firebaseConfig";
import { ref, set, onValue } from "firebase/database";

const PathControl = () => {
  const [currentPath, setCurrentPath] = useState(null);

  useEffect(() => {
    const pathRef = ref(rtdb, "path_selection");
    onValue(pathRef, (snapshot) => setCurrentPath(snapshot.val()));
  }, []);

  const selectPath = (pathNumber) =>
    set(ref(rtdb, "path_selection"), pathNumber);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
      <h1 className="text-3xl font-bold mb-4 text-gray-800">
        ESP32 Path Control
      </h1>
      <p className="mb-6">
        Current Active Path: <strong>{currentPath || "Connecting..."}</strong>
      </p>
      <div className="flex space-x-4">
        {[1, 2, 3].map((num) => (
          <button
            key={num}
            onClick={() => selectPath(num)}
            className={`px-6 py-3 rounded-lg text-white font-medium transition ${currentPath === num ? "bg-green-500" : "bg-gray-300 text-gray-800 hover:bg-gray-400"}`}
          >
            Path {num}
          </button>
        ))}
      </div>
    </div>
  );
};

export default PathControl;
