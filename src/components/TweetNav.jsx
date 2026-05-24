import React from "react";

const TweetNav = ({ activeTab, setActiveTab }) => {
  // Map the display labels to your exact data keys
  const tabs = [
    { label: "Technology", value: "technology" },
    { label: "Community", value: "community" },
    { label: "Built in public", value: "builtInPublic" }, // Matches your data key exactly!
  ];

  return (
    <div className="w-full h-11 bg-white flex items-center justify-start gap-2 px-4 rounded-lg mb-5">
      {tabs.map((tab) => {
        // Compare activeTab state directly to the exact object value
        const isSelected = activeTab === tab.value;

        return (
          <div
            key={tab.value}
            onClick={() => setActiveTab(tab.value)} // Sets state to "builtInPublic"
            className={`rounded-3xl p-2 cursor-pointer transition-colors ${
              isSelected
                ? "bg-black text-white hover:bg-gray-800"
                : "bg-white text-black hover:bg-gray-200"
            }`}
          >
            <h3 className="text-sm font-fragment font-semibold capitalize">
              {tab.label} {/* Displays "Built in public" visually */}
            </h3>
          </div>
        );
      })}
    </div>
  );
};

export default TweetNav;
