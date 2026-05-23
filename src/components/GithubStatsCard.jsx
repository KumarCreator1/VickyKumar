import React from "react";
import {GitHubCalendar} from "react-github-calendar";

const GithubStatsCard = ({ username = "kumarcreator1" }) => {
  // The image shows a greyscale/monochrome theme rather than GitHub's default green.
  // We can customize the exact colors of the squares here (from lightest to darkest).
  const explicitTheme = {
    light: ['#ebedf0', '#e5e7eb', '#d1d5db', '#9ca3af', '#4b5563'],
    dark: ['#ebedf0', '#e5e7eb', '#d1d5db', '#9ca3af', '#4b5563'],
  };

  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-6 w-full max-w-3xl shadow-sm font-fragment">
      
      {/* 1. Header Section */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          {/* GitHub Logo */}
          <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center text-white">
            <svg viewBox="0 0 24 24" className="w-7 h-7 fill-current">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
            </svg>
          </div>
          <div className="font-departure">
            <h3 className="font-bold  text-gray-900 text-lg">Github</h3>
            <p className="text-gray-500 font-mono text-sm">kumarcreator1</p>
          </div>
        </div>
        
        {/* Follow Button */}
       <a  className="" href="https://github.com/kumarcreator1">
         <button className="px-5 cursor-pointer py-1.5 border border-gray-200 rounded-full text-sm font-medium hover:bg-gray-50 transition-colors">
          follow
        </button>
       </a>
      </div>

      {/* 2. The Heatmap Grid */}
      <div className="flex justify-center w-full overflow-hidden">
        <GitHubCalendar 
          username={username} 
          theme={explicitTheme}
          colorScheme="light"
          blockSize={12}      // Size of each square
          blockMargin={4}     // Space between squares
          fontSize={12}       // Font size of the months/text
          hideTotalCount={true} // Hides the default title to match your UI
        />
      </div>
      
    </div>
  );
};

export default GithubStatsCard;