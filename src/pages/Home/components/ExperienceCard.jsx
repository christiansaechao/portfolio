import React from "react";
import { Dot, ExternalLink } from "lucide-react";

export const ExperienceCard = ({
  exp: { company, position, date, description, link },
}) => {
  return (
    <li className="flex flex-col items-start p-6 rounded hover:bg-slate-700 transition-all duration-200 ease-in-out">
      <div className="flex flex-row justify-between items-between w-full">
        <h2 className="text-xl">{company}</h2>
        {link ? (
          <a href={link} target="_blank" rel="noopener noreferrer">
            <ExternalLink />
          </a>
        ) : (
          ""
        )}
      </div>
      <p>{position}</p>
      <span>{date}</span>
      <ol className="space-y-2">
        {description.map((ele) => (
          <li key={ele} className="text-left flex">
            <div>
              <Dot />
            </div>
            {ele}
          </li>
        ))}
      </ol>
    </li>
  );
};
