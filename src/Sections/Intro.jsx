import React from "react";
import ProfileSidebar from "../components/ProfileSidebar.jsx";
import ExpandableBio from "../components/ExpandableBio.jsx";
import Right from "./Right.jsx";

const Intro = () => {
  return (
    <div className="w-screen h-screen bg-[#ffffff] flex justify-center">
      <div className="w-4/6 bg-white h-full flex justify-center border-x-2 border-dashed border-[#bfc6c7]">
        {/* <ProfileSidebar /> */}
        <ProfileSidebar />
        <Right />
      </div>
    </div>
  );
};

export default Intro;
