import React from "react";

const ProfileSidebar = () => {
  return (
    <div className="w-4/12 h-auto bg-white flex flex-col">
      <img
        className="h-62.5 w-62.5 ml-12 mt-9 overflow-hidden transition-transform duration-300 ease-out rounded-3xl hover:-rotate-5"
        src="/assets/image.png"
        alt="Profile"
      />
      <h1 className="text-4xl font-extrabold font-fragment text-gray-700 mt-12 ml-12">
        Vicky Kumar
      </h1>
      <p className="font-departure leading-7 text-gray-700 mt-2 ml-12 w-2/3">
        Full-stack software engineer for the
        <span className=""> web</span> and <span>mobile</span>
      </p>
    </div>
  );
};

export default ProfileSidebar;