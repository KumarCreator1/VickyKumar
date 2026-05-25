import React from "react";
import ExpandableBio from "../components/ExpandableBio";
import Tweet from "./Tweet";
import SocialCard from "../components/SocialCard";
import TechStackMarquee from "../components/TechStackMarquee";
import GithubStatsCard from "../components/GithubStatsCard";

const Right = () => {
  return (
    <div className="w-full md:w-8/12 h-screen md:overflow-auto md:overf no-scrollbar bg-white p-3 flex flex-col gap-1">
      <ExpandableBio />
      <TechStackMarquee />
      <Tweet />
      <GithubStatsCard username="kumarcreator1" />
      <SocialCard />
    </div>
  );
};

export default Right;
