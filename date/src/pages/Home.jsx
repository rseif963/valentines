import React, { useState } from "react";
import logo from "../assets/logo.png";
import cheering from "../assets/cheering.gif";

export default function Home() {
  const [noScale, setNoScale] = useState(1);
  const [rejected, setRejected] = useState(false);

  const handleYes = () => {
    setNoScale((prev) => Math.min(prev + 0.6, 20));
  };

  const handleNo = () => {
    setRejected(true);
  };

  if (rejected) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-pink-100">
        <img
          src={cheering}
          alt="Cheering"
          className="w-[350px] md:w-[500px] rounded-2xl shadow-xl"
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-pink-100 via-rose-100 to-red-100 text-center px-4">
      <img src={logo} alt="logo" className="w-28 mb-10 drop-shadow-lg" />

      <div className="bg-white/70 backdrop-blur-md rounded-3xl shadow-2xl p-10 max-w-xl w-full">
        <h1 className="text-3xl md:text-4xl font-bold text-rose-600 mb-10">
          Will you be my Valentine's? ❤️
        </h1>

        <div className="flex flex-wrap items-center justify-center gap-6">
          <button
            onClick={handleYes}
            className="bg-rose-500 hover:bg-rose-600 text-white font-semibold px-8 py-4 rounded-2xl shadow-lg transition-all duration-300 active:scale-95"
          >
            Yes 💕
          </button>

          <button
            onClick={handleNo}
            style={{ transform: `scale(${noScale})`, zIndex: noScale > 5 ? 50 : 1 }}
            className="bg-gray-800 hover:bg-gray-900 text-white font-semibold px-8 py-4 rounded-2xl shadow-lg transition-all duration-300"
          >
            No 😢
          </button>
        </div>

      </div>
    </div>
  );
}
