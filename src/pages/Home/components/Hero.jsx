import React from "react";
import { WorkExperiences } from "./WorkExperiences";
import { ExperienceCard } from "./ExperienceCard";
import { FaGithub, FaLinkedin, FaFilePdf } from "react-icons/fa";
import Resume from "@/assets/Christian_Saechao_Resume_2025.pdf";

const Hero = () => {
  return (
    <div className="flex flex-row justify-center items-start gap-10">
      {/* Self Description */}
      <section className="flex flex-col justify-start items-start gap-4 w-1/3">
        <h1 className="text-6xl">Christian Saechao</h1>
        <p className="text-start">
          Full-stack Developer with a focus on React/TypeScript, and Node.js.
          Experienced with PHP, MySQL, and Python. I love building fast,
          intuitive applications that bring ideas to life.
        </p>
        <div className="flex gap-6">
          <div
            onClick={() =>
              window.open(
                "https://www.linkedin.com/in/christian-saechao-5962301a0/",
                "_blank"
              )
            }
          >
            <FaLinkedin className="w-10 h-10 hover:cursor-pointer" />
          </div>
          <div
            onClick={() =>
              window.open("https://github.com/christiansaechao", "_blank")
            }
          >
            <FaGithub className="w-10 h-10 hover:cursor-pointer" />
          </div>
          <div onClick={() => window.open(Resume, "_blank")}>
            <FaFilePdf className="w-10 h-10 hover:cursor-pointer" />
          </div>
        </div>
      </section>

      {/* Experience */}
      <section className="w-1/2">
        <ul className="">
          {WorkExperiences.map((exp) => (
            <ExperienceCard exp={exp} />
          ))}
        </ul>
      </section>
    </div>
  );
};

export default Hero;
