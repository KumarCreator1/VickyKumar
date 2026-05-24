import React from "react";
import ProfileSidebar from "../components/ProfileSidebar.jsx";
import ExpandableBio from "../components/ExpandableBio.jsx";
import Right from "./Right.jsx";

const Intro = () => {
  return (
    <div className="w-screen h-screen bg-white flex justify-center">
      <div className="w-4/6 bg-white h-full flex justify-center border-x-2 border-dashed border-[#9e9999]">
        {/* <ProfileSidebar /> */}
        <ProfileSidebar />
        <Right />
      </div>
    </div>
  );
};

export default Intro;
