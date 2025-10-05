import { Outlet } from "react-router";
import { Navbar } from "../components/navbar";

const HomeLayout = () => {
  return (
    <div className="flex flex-col gap-10">
      <Navbar />
      <section>
        <Outlet />
      </section>
    </div>
  );
};

export default HomeLayout;
