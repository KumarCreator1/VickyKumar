import React from "react";
import { useState } from "react";

const intro = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  return (
    <div className=" w-screen h-screen bg-gray-100 flex justify-center ">
      <div className="w-4/6 bg-white h-full flex justify-center border-x-2 border-dashed border-[#9e9999]">
        <div className="w-4/12 h-auto bg-gray-100 flex flex-col  ">
          <img
            className="h-62.5 w-62.5 ml-12 mt-9  overflow-hidden transition-transform duration-300 ease-out rounded-3xl hover:-rotate-5"
            src="/assets/image.png"
            alt=""
          />
          <h1 className="text-4xl font-extrabold font-fragment text-gray-700 mt-12 ml-12">
            Vicky Kumar
          </h1>
          <p className="font- font-departure leading-7 text-gray-700 mt-2 ml-12 w-2/3">
            Full-stack software engineer for the
            <span className=""> web</span> and <span>mobile</span>
          </p>
        </div>

        <div className="w-8/12 h-full bg-white ">
          <div className="font-fragment px-8 py-4 text-[18px] text-[#b1b146] flex flex-col items-center">
            <div className="relative pt-6">
              <div
                className={`overflow-hidden transition-[max-height] duration-500 ease-in-out ${
                  isExpanded ? "max-h-[1000px]" : "max-h-[250px]"
                }`}
              >
                <p className="">
                  I'm a software engineer with years of experience building
                  enterprise-grade applications, financial systems and scalable
                  platforms. I specialize in full stack development with
                  expertise in modern web technologies, cloud infrastructure and
                  system architecture. Currently, I'm developing cloud-native
                  solutions that enhance productivity and streamline complex
                  business workflows.
                </p>
                <br />
                <p className="">
                  My experience spans across financial technology where I built
                  anti-money laundering (AML) systems for major banks, sports
                  analytics platforms leveraging AI and machine learning for
                  performance insights and tax compliance software that
                  processes millions of transactions. I'm passionate about
                  writing clean, maintainable code that solves real-world
                  problems and delivers measurable business impact.
                </p>
                <br />
                <p className="">
                  Beyond coding, I contribute to open-source projects and mentor
                  developers through technical communities. I stay current with
                  industry trends and continuously expand my skill set to tackle
                  new challenges in software engineering.
                </p>
              </div>
              {!isExpanded && (
                <div className="absolute bottom-0 left-0 right-0 h-50 bg-gradient-to-t from-white to-transparent pointer-events-none"></div>
              )}
            </div>

            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="mt-9 px-4  py-2  bg-gray-200 rounded hover:bg-gray-300 transition-colors duration-300"
              style={{ display: isExpanded ? "none" : "block" }}
            >
              {isExpanded ? "Read Less" : "Read More"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default intro;
