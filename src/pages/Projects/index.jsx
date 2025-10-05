import React from "react";

const Projects = () => {
  return (
    <div className="flex flex-col justify-center items-start gap-2 w-3/4 m-auto ">
      <h2 className="text-3xl">MultAi</h2>
      <div className="relative w-full h-64 overflow-hidden border-6 border-black">
        <div className="absolute w-full inset-0 overlay clip-left-diagonal flex items-center justify-center bg-red-500 filter grayscale hover:grayscale-0 transition-all">
          Left side
        </div>
        <div className="absolute inset-0 bg-white clip-right-diagonal flex items-center justify-end hover:bg-blue-500 transition-all">
          <ol className="text-black flex flex-col justify-end items-end">
            <li>dummy data dummy data dummy data dummy data dummy data</li>
            <li>dummy data dummy data dummy data dummy data dummy data</li>
            <li>dummy data dummy data dummy data dummy data dummy data</li>
            <li>dummy data dummy data dummy data dummy data dummy data</li>
            <li>dummy data dummy data dummy data dummy data dummy data</li>
          </ol>
        </div>
      </div>
    </div>
  );
};

export default Projects;
