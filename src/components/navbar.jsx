import React from "react";
import { NavLink } from "react-router";

export const Navbar = () => {
  const links = [
    { to: "/", title: "Home" },
    { to: "/projects", title: "Projects" },
    { to: "/skills", title: "Skills" },
    { to: "/experience", title: "Experience" },
  ];

  return (
    <nav className="flex flex-row justify-center items-center gap-10">
      {links.map((link) => (
        <NavLink
          key={link.title}
          className={({ isActive }) =>
            `${
              isActive ? "border-2 border-white" : ""
            } text-2xl px-6 py-1 rounded-4xl`
          }
          to={link.to}
        >
          {link.title}
        </NavLink>
      ))}
    </nav>
  );
};
