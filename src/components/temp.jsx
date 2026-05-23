import React, { useState } from "react";

const ReadMoreComponent = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  // Sample long text
  const content = `Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Vestibulum tortor quam, feugiat vitae, ultricies eget, tempor sit amet, ante. Donec eu libero sit amet quam egestas semper. Aenean ultricies mi vitae est. Mauris placerat eleifend leo.`;

  return (
    <div className="max-w-xl mx-auto p-6 bg-white rounded-lg shadow-sm border border-gray-200">
      <div className="relative">
        {/* Text Container with Animated Max-Height */}
        <div
          className={`transition-[max-height] duration-500 ease-in-out overflow-hidden ${
            isExpanded ? "max-h-[1000px]" : "max-h-28" // max-h-28 gives roughly 4-5 lines
          }`}
        >
          <p className="text-gray-700 leading-relaxed">{content}</p>
        </div>

        {/* Fading Gradient Overlay - Only renders when collapsed */}
        
      </div>

      {/* Persistent Read More / Read Less Button */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="mt-3 text-blue-600 hover:text-blue-800 font-semibold focus:outline-none transition-colors"
      >
        {isExpanded ? "Read Less" : "Read More"}
      </button>
    </div>
  );
};

export default ReadMoreComponent;
