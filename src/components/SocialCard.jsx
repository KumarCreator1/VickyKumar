import React from "react";

// --- 1. The Reusable Card Component ---
const SocialCard = ({
  platformName,
  handle,
  followers,
  buttonText,
  buttonUrl,
  buttonColorClass,
  iconElement,
}) => {
  return (
    <div className="flex flex-col bg-white border border-gray-200 rounded-2xl p-5 w-full max-w-[260px] shadow-sm">
      {/* Header: Logo and Platform Name */}
      <div className="flex items-center font-fragment gap-3 mb-4">
        {iconElement}
        <span className=" text-gray-800 text-[15px]">
          {platformName}
        </span>
      </div>

      {/* Stats and Info */}
      <p className="font-mono text-[13px] text-gray-500 mb-2">{handle}</p>
      <p className="text-[14px] text-gray-500 mb-6">{followers}</p>

      {/* Action Button */}
     <a href={buttonUrl} target="_blank" rel="noopener noreferrer">
       <button
        className={`w-full py-2.5 rounded-xl cursor-pointer text-white text-[14px] font-medium transition-opacity hover:opacity-90 ${buttonColorClass}`}
      >
        {buttonText}
      </button>
     </a>
    </div>
  );
};

// --- 2. The Main Layout Component ---
const SocialConnections = () => {
  return (
    <div className="flex flex-col md:flex-row gap-4 p-4">
      {/* X / Twitter Card */}
      <SocialCard
        platformName="X"
        handle="@kumarcreator1"
        followers="19 followers"
        buttonText="follow"
        buttonUrl="https://x.com/kumarcreator1"
        buttonColorClass="bg-[#0f1419]" // X brand dark color
        iconElement={
          <div className="w-10 h-10 bg-black rounded-xl flex items-center justify-center text-white flex-shrink-0">
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </div>
        }
      />

      {/* LinkedIn Card */}
      <SocialCard
        platformName="LinkedIn"
        handle="Kumarcreator1"
        followers="10+ connections"
        buttonText="connect"
        buttonUrl="https://linkedin.com/in/kumarcreator1"
        buttonColorClass="bg-[#2e7cca]" 
        iconElement={
          <div className="w-10 h-10 bg-[#0a66c2] rounded-xl flex items-center justify-center text-white flex-shrink-0">
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
          </div>
        }
      />
    </div>
  );
};

export default SocialConnections;