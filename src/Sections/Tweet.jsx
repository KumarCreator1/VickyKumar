import React, { useState } from "react";
import TweetCard from "../components/TweetCard";
import TweetNav from "../components/TweetNav";
import { tweetData } from "../Data/tweet";

const ExpandableBio = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [activeTab, setActiveTab] = useState("technology");
  const currentTweets = tweetData[activeTab];

  // 1. SPLIT THE DATA INTO TWO COLUMNS
  const leftColumnTweets = currentTweets.filter((_, index) => index % 2 === 0);
  const rightColumnTweets = currentTweets.filter((_, index) => index % 2 !== 0);

  return (
    <div className="font-fragment text-[18px] text-[#5a5a5a] flex flex-col items-center  bg-[#ffffff]">
      <div className="relative w-full bg-[#fff] ">
        <TweetNav activeTab={activeTab} setActiveTab={setActiveTab} />
        <div
          className={` overflow-hidden transition-[max-height] bg-[#ffffff] duration-500 ease-in-out ${
            isExpanded ? "max-h-fit" : "max-h-[400px]"
          }`}
        >
          {/* 2. REPLACE COLUMNS-2 WITH A FLEX CONTAINER */}
          <div className="flex flex-col md:flex-row gap-4 items-start w-full px-2">
            {/* Left Column */}
            <div className="flex flex-col gap-4 w-full md:w-1/2">
              {leftColumnTweets.map((tweet) => (
                <TweetCard
                  key={tweet.id}
                  name={tweet.name}
                  handle={tweet.handle}
                  avatarUrl={tweet.avatarUrl}
                  content={tweet.content}
                  tweetImage={tweet.tweetImage}
                  postUrl={tweet.postUrl}
                />
              ))}
            </div>

            {/* Right Column */}
            <div className="flex flex-col gap-4 w-full md:w-1/2">
              {rightColumnTweets.map((tweet) => (
                <TweetCard
                  key={tweet.id}
                  name={tweet.name}
                  handle={tweet.handle}
                  avatarUrl={tweet.avatarUrl}
                  content={tweet.content}
                  tweetImage={tweet.tweetImage}
                  postUrl={tweet.postUrl}
                />
              ))}
            </div>
          </div>
        </div>

        {/* fading overlay */}
        {!isExpanded && (
          <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-white to-transparent pointer-events-none"></div>
        )}
      </div>
      {/* readmore button */}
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
          WebkitBackdropFilter: "blur(6px)",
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
