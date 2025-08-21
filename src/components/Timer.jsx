import React, { useEffect, useState } from "react";

const Timer = () => {
  const [count, setCount] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let timer;
    if (isRunning) {
      timer = setInterval(() => {
        setCount((prevCount) => prevCount + 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isRunning]);

  return (
    <div className="bg-gray-200 py-28 mt-8 flex flex-col items-center justify-center rounded-2xl shadow-lg">
      <h1 className="text-2xl font-bold mb-6">Timer : {count}s</h1>
      <div className="flex gap-4">
        <button
          onClick={() => setIsRunning(true)}
          className="px-6 py-2 bg-green-500 text-white rounded-md"
        >
          Start
        </button>
        <button
          onClick={() => setIsRunning(false)}
          className="px-6 py-2 bg-red-500 text-white rounded-md"
        >
          Stop
        </button>
        <button
          onClick={() => {
            setCount(0);
            setIsRunning(false);
          }}
          className="px-6 py-2 bg-purple-600 text-white rounded-md"
        >
          Reset
        </button>
      </div>
    </div>
  );
};

export default Timer;
