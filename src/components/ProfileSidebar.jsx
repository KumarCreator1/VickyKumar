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
    <div className="w-full md:w-4/12 h-auto bg-white flex flex-col items-center md:items-start pb-10 md:pb-0">
      <div className="relative z-0 mt-10 md:mt-9 md:ml-12 w-max group">
        {/* 
          2. Positioned SVG absolute, centered using translate, and placed behind image using -z-10
          3. Added viewBox="-30 -40 330 330" so the path scales correctly 
        */}
        <img
          className="h-62.5 w-62.5 overflow-hidden transition-transform duration-300 ease-out rounded-3xl hover:-rotate-5 relative"
          src="/assets/image.jpg"
          alt="Profile"
        />
        <svg
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[130%] h-[130%] -z-10 pointer-events-none"
          viewBox="-30 -40 330 330"
          fill="none"
          stroke="#7f99bc"
          strokeWidth="1.5"
        >
          <path
            d="M182.1867651377001 -20.549494005298783 C197.09307365809204 -17.47179042939713, 209.75514267772303 -6.517004928997061, 221.49797619116117 3.9575460368702124 C233.24080970459931 14.432097002737486, 244.2180784754782 28.596832411306245, 252.64376621832892 42.297811789904856 C261.06945396117965 55.998791168503466, 268.2987784681982 71.12825426673307, 272.0521026482656 86.16342230846186 C275.805426828333 101.19859035019066, 276.322563177528 116.99535748653635, 275.16371129873335 132.50882004027764 C274.00485941993867 148.02228259401892, 270.6789172227586 164.751536654599, 265.0989913754975 179.24419763090958 C259.5190655282364 193.73685860722017, 251.39524046777876 207.31043011534663, 241.68415621516655 219.46478589814123 C231.97307196255434 231.61914168093583, 220.06470373102385 243.6761190320114, 206.83248585982432 252.1703323276772 C193.60026798862478 260.664545623343, 177.63377618964807 266.632819087416, 162.29084898796927 270.43006567213604 C146.94792178629046 274.22731225685607, 130.56881390046902 275.85229439865344, 114.77492264975157 274.9538118359973 C98.98103139903414 274.0553292733412, 82.43301129991019 270.885327551533, 67.52750148366464 265.03917029619925 C52.62199166741908 259.1930130408655, 37.413846761843466 250.01500009420607, 25.341863752278257 239.87686830399474 C13.269880742713049 229.7387365137834, 2.846029611024612 217.9631494530782, -4.904396573726615 204.21037955493134 C-12.654822758477842 190.45760965678448, -17.72460090506156 172.95583030756006, -21.160693356229103 157.36024891511366 C-24.596785807396646 141.76466752266725, -26.39480793737722 126.16749647400201, -25.52095128073188 110.63689120025285 C-24.647094624086538 95.10628592650369, -21.642017191133327 78.57556533856113, -15.917553416357066 64.17661727261867 C-10.193089641580805 49.777669206676215, -1.4247951275390776 36.26585416779896, 8.825831367925687 24.2432028045981 C19.076457863390452 12.220551441397234, 31.862612800578596 0.23421672946876093, 45.58620555643152 -7.959290906586517 C59.30979831228445 -16.152798542641797, 76.0756668533642 -21.269917075868566, 91.16738790304323 -24.917843011733567 C106.25910895272227 -28.565768947598567, 114.90219456087183 -34.177944161151565, 136.1365318545057 -29.846846521776513 C157.37086914813958 -25.51574888240146, 200.19142571189684 -9.6763225266195, 218.57341166484645 1.0687428245167467 C236.95539761779605 11.813808175652994, 248.09543214928323 32.361136259946136, 246.42844757220337 34.62354558504097"
            /* 2. Normalize the path length to 1 */
            pathLength="1"
            /* 3. Make the dash take up the entire length of the path */
            strokeDasharray="1"
            /* 
              4. The Animation Magic: 
              - transition-all duration-[800ms] ease-in-out: Makes it smooth.
              - [stroke-dashoffset:1]: By default, the path is offset by its entire length, rendering it invisible.
              - group-hover:[stroke-dashoffset:0]: When the wrapper is hovered, the offset drops to 0, drawing the line.
            */
            className="transition-all duration-[800ms] ease-in-out [stroke-dashoffset:1] group-hover:[stroke-dashoffset:0]"
          />
        </svg>

        {/* 
          4. Margins (ml-12 mt-9) moved to the parent wrapper. 
        */}
      </div>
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
