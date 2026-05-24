import React from "react";

// Wrapper Component
// Wrapper component for the word "web"
const WebHighlight = ({ children }) => (
  <span className="relative inline-block whitespace-nowrap">
    <span className="relative z-10">{children}</span>
    <svg
      className="rough-annotation"
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        overflow: "visible",
        pointerEvents: "none",
        width: "100px",
        height: "100px",
      }}
    >
      <path
        d="M-5.386072386056185 13.899852681905031 C8.165725719018528 10.086294824936346, 24.53516222131004 7.971959168770269, 39.23487151786685 12.285727549344301"
        fill="none"
        stroke="#7f99bc"
        strokeWidth="19"
        style={{
          strokeDashoffset: "45.2243px",
          strokeDasharray: "45.2243px",
          animation: "406.349ms ease-out forwards rough-notation-dash",
        }}
      />
      <path
        d="M38.286262322217226 13.971244346350431 C27.620556601255846 16.297283337019092, 19.83014461198392 8.691848561666614, -4.93132121488452 17.193636309355497"
        fill="none"
        stroke="#7f99bc"
        strokeWidth="19"
        style={{
          strokeDashoffset: "43.8111px",
          strokeDasharray: "43.8111px",
          animation:
            "393.651ms ease-out 406.349ms forwards rough-notation-dash",
        }}
      />
    </svg>
  </span>
);

// Wrapper component for the word "mobile"
const MobileHighlight = ({ children }) => (
  <span className="relative inline-block whitespace-nowrap">
    <span className="relative z-10">{children}</span>
    <svg
      className="rough-annotation"
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        overflow: "visible",
        pointerEvents: "none",
        width: "100px",
        height: "100px",
      }}
    >
      <path
        d="M-2.6377863259986043 2.4162577213719487 C24.97791268506081 -0.09419678981486546, 55.74247930323693 3.7813063627940062, 75.6522763101384 3.635143888182938"
        fill="none"
        stroke="#7f99bc"
        strokeWidth="2"
        style={{
          strokeDashoffset: "78.3596px",
          strokeDasharray: "78.3596px",
          animation: "155.452ms ease-out forwards rough-notation-dash",
        }}
      />
      <path
        d="M75.88483889121562 3.663495066575706 C74.3548546282947 7.808145772479476, 74.09248031660914 16.762247581593694, 73.15981922764331 26.23931476753205"
        fill="none"
        stroke="#7f99bc"
        strokeWidth="2"
        style={{
          strokeDashoffset: "22.781px",
          strokeDasharray: "22.781px",
          animation:
            "45.1936ms ease-out 155.452ms forwards rough-notation-dash",
        }}
      />
      <path
        d="M71.99983647745103 24.711980235762894 C41.35268528346104 27.484046861540083, 10.041871179009632 22.651525989185576, -2.1826016874983907 26.633942765183747"
        fill="none"
        stroke="#7f99bc"
        strokeWidth="2"
        style={{
          strokeDashoffset: "74.3558px",
          strokeDasharray: "74.3558px",
          animation: "147.51ms ease-out 200.646ms forwards rough-notation-dash",
        }}
      />
      <path
        d="M-6.834900516085327 23.517188045196235 C-7.098229237869382 15.282203817926344, -5.339471080377698 9.456249551288781, -3.0131243346259 -1.524756726808846"
        fill="none"
        stroke="#7f99bc"
        strokeWidth="2"
        style={{
          strokeDashoffset: "25.4071px",
          strokeDasharray: "25.4071px",
          animation:
            "50.4035ms ease-out 348.156ms forwards rough-notation-dash",
        }}
      />
      <path
        d="M-2.7179684611037374 1.9444140614941716 C17.574027448186293 0.1057930895803052, 37.11932211693677 1.7652909168717938, 70.3132192818448 0.013331127353012562"
        fill="none"
        stroke="#7f99bc"
        strokeWidth="2"
        style={{
          strokeDashoffset: "73.0732px",
          strokeDasharray: "73.0732px",
          animation:
            "144.965ms ease-out 398.559ms forwards rough-notation-dash",
        }}
      />
      <path
        d="M70.60671128053218 1.1655997661873698 C74.5361454360187 7.230738019011916, 72.759242849797 17.97147727739066, 71.14865366835147 25.266602191142738"
        fill="none"
        stroke="#7f99bc"
        strokeWidth="2"
        style={{
          strokeDashoffset: "24.6622px",
          strokeDasharray: "24.6622px",
          animation:
            "48.9256ms ease-out 543.524ms forwards rough-notation-dash",
        }}
      />
      <path
        d="M75.63052127044648 27.497622919268906 C50.8992130405465 26.382668285801564, 33.28640742752885 22.912938474848424, -5.227845010347664 23.69350550789386"
        fill="none"
        stroke="#7f99bc"
        strokeWidth="2"
        style={{
          strokeDashoffset: "80.9908px",
          strokeDasharray: "80.9908px",
          animation: "160.672ms ease-out 592.45ms forwards rough-notation-dash",
        }}
      />
      <path
        d="M-6.506481724791229 24.620662602595985 C-3.141769224479795 19.368986452184615, -3.4261648298054936 11.945224539749322, -2.3161199567839503 1.5735660819336772"
        fill="none"
        stroke="#7f99bc"
        strokeWidth="2"
        style={{
          strokeDashoffset: "23.63px",
          strokeDasharray: "23.63px",
          animation: "46.878ms ease-out 753.122ms forwards rough-notation-dash",
        }}
      />
    </svg>
  </span>
);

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
        <span className=" pl-3">
          <WebHighlight>web</WebHighlight>
        </span>{" "}
        and{" "}
        <span className="">
          <MobileHighlight>mobile</MobileHighlight>
        </span>
      </p>
    </div>
  );
};

export default ProfileSidebar;
