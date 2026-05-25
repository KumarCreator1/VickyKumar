import React from "react";

const BioContent = () => {
  return (
    <div className="flex flex-col justify-center items-start">
      <p>
        <span className="font-extrabold text-4xl text-black">I</span> am a
        Computer Science and Engineering student specializing in{" "}
        <span className="font-medium text-black">
          Artificial Intelligence and Machine Learning
        </span>
        , with a strong foundation in{" "}
        <span className="font-normal text-black">full-stack development</span>.
        I specialize in the <span className="font-light text-black">MERN</span>{" "}
        stack, <span className="font-light text-black">Python</span>, and{" "}
        <span className="font-light text-black">C</span>, with a keen interest
        in <span className="font-bold text-black">computer vision</span> and
        privacy-first software architecture. Currently, I am focused on building
        scalable, on-device AI solutions that prioritize user privacy while
        delivering robust functionality.
      </p>
      <br />
      <br />
      <p>
        My development experience spans across building complex full-stack
        applications and implementing foundational AI models from scratch. I
        recently developed "Integrity," a dual-device online exam proctoring
        system that utilizes local AI processing, and engineered a real-time
        collaborative workspace using the MERN stack.{" "}
        <span className="font-medium text-black">
          Whether I am implementing facial recognition algorithms like
          Eigenfaces and Fisherfaces
        </span>{" "}
        without high-level libraries or designing real-time database
        architecture, I am passionate about writing clean, efficient code that
        solves complex, real-world problems.
      </p>
      <br />
      <p>
        Beyond core development, I actively participate in the tech community
        and competitive programming spaces, recently competing as a
        semi-finalist in the Hackathon worth 25K INR. I am dedicated to
        continuous learning—from exploring specialized technical literatures and{" "}
        <span className="font-light text-black">research papers</span>. I am
        always looking to expand my skill set, tackle new challenges, and build
        the next generation of AI-driven tools.
      </p>
    </div>
  );
};

export default BioContent;
