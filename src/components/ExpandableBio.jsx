import React, { useState } from "react";
import BioContent from "./BioContent";

const ExpandableBio = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="font-fragment pl-4 md:pl-8 py-4 text-[18px] text-[#5a5a5a] flex flex-col items-center bg-white">
      <div className="relative pt-6">
        <div
          className={`overflow-hidden md:flex md:justify-center md:items-start transition-[max-height] duration-500 ease-in-out ${
            isExpanded ? "max-h-[1000px]" : "max-h-[250px]"
          }`}
        >
          <BioContent />
        </div>

        {!isExpanded && (
          <div className="absolute bottom-0 left-0 right-0 h-[200px] bg-gradient-to-t from-white to-transparent pointer-events-none"></div>
        )}
      </div>

      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="mt-6 px-8 py-2.5 rounded-xl transition-all duration-300 hover:opacity-90 active:scale-98 relative"
        style={{
          display: isExpanded ? "none" : "inline-block",
          fontFamily: "Georgia, serif",
          fontSize: "14px",
          color: "#1f2937",
          background: "rgba(255, 255, 255, 0.75)",
          backdropFilter: "blur(10px)",
          WebkitBackdropFilter: "blur(10px)",
          // Creates the crisp subtle border with the colored accent reflection on the bottom right
          border: "1px solid transparent",
          backgroundImage:
            "linear-gradient(rgba(255, 255, 255, 0.8), rgba(255, 255, 255, 0.3)), linear-gradient(135deg, rgba(255,255,255,0.8) 0%, rgba(168, 85, 247, 0.5) 70%, rgba(59, 130, 246, 0.4) 100%)",
          backgroundOrigin: "border-box",
          backgroundClip: "padding-box, border-box",
          // Soft multi-colored glow beneath the button
          boxShadow:
            "0 10px 25px -5px rgba(168, 85, 247, 0.15), 0 8px 16px -6px rgba(59, 130, 246, 0.15)",
        }}
      >
        read more
      </button>
    </div>
  );
};

export default ExpandableBio;
