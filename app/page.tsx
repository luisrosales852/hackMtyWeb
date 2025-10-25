"use client";

import { useState } from "react";

export default function Home() {
  const [inputValue, setInputValue] = useState("");

  const handleCheck = () => {
    console.log("Check clicked:", inputValue);
  };

  const handleCancel = () => {
    setInputValue("");
  };

  return (
    <div className="min-h-screen bg-black p-12 flex flex-col">
      {/* Header Section */}
      <header className="flex justify-between items-center px-8 pt-4 pb-2 mb-20">
        <div className="flex-1 text-center px-7 py-2 text-[#2196F3] text-xl font-semibold hover:bg-gray-900 transition-colors cursor-pointer border-2 border-[#2196F3] mx-4">
          Resume
        </div>
        <div className="flex-1 text-center px-7 py-2 text-[#2196F3] text-xl font-semibold hover:bg-gray-900 transition-colors cursor-pointer border-t-2 border-b-2 border-r-2 border-[#2196F3] mx-4">
          what if
        </div>
        <div className="flex-1 text-center px-7 py-2 text-[#2196F3] text-xl font-semibold hover:bg-gray-900 transition-colors cursor-pointer border-t-2 border-b-2 border-r-2 border-[#2196F3] mx-4">
          News
        </div>
      </header>

      {/* Flow Visualization Section */}
      <div className="flex justify-center items-center gap-12 mb-24">
        {/* Box 1 */}
        <div className="w-[120px] h-[120px] border-2 border-[#2196F3] hover:bg-gray-900 transition-colors cursor-pointer"></div>

        {/* Arrow 1 */}
        <div className="text-4xl text-[#2196F3]">→</div>

        {/* Box 2 */}
        <div className="w-[120px] h-[120px] border-2 border-[#2196F3] hover:bg-gray-900 transition-colors cursor-pointer"></div>

        {/* Arrow 2 */}
        <div className="text-4xl text-[#2196F3]">→</div>

        {/* Box 3 */}
        <div className="w-[120px] h-[120px] border-2 border-[#2196F3] hover:bg-gray-900 transition-colors cursor-pointer"></div>
      </div>

      {/* Spacer to push bottom section down */}
      <div className="flex-grow"></div>

      {/* Bottom Input Section */}
      <div className="flex items-center gap-5 px-12 pb-8">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Enter text..."
          className="flex-1 h-[60px] px-5 border-2 border-gray-300 bg-black text-white rounded-lg text-lg focus:outline-none focus:border-[#2196F3] transition-colors placeholder-gray-500"
        />

        <button
          onClick={handleCheck}
          className="w-[60px] h-[60px] flex items-center justify-center border-2 border-green-500 text-green-500 text-2xl rounded-lg hover:bg-gray-900 transition-colors"
          aria-label="Confirm"
        >
          ✓
        </button>

        <button
          onClick={handleCancel}
          className="w-[60px] h-[60px] flex items-center justify-center border-2 border-red-500 text-red-500 text-2xl rounded-lg hover:bg-gray-900 transition-colors"
          aria-label="Cancel"
        >
          ✕
        </button>
      </div>
    </div>
  );
}
