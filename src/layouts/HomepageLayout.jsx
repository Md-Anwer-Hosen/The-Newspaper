import React from "react";
import { Outlet, useNavigation } from "react-router-dom";
import Header from "../components/Header";
import LatestNews from "../components/LatestNews";
import Navbar from "../components/Navbar";
import LeftAside from "../components/HomeLayout/LeftAside";
import SocialLogin from "../components/HomeLayout/SocialLogin";
import FindUs from "../components/HomeLayout/FindUs";
import Qzone from "../components/HomeLayout/Qzone";
import Loading from "../components/Loading";

const HomepageLayout = () => {
  const { state } = useNavigation();

  return (
    <div className="max-w-10/12 mx-auto">
      <header>
        <Header />
        <LatestNews />
        <Navbar />
      </header>

      {/* //main section--> */}

      <main className="grid grid-cols-12 mt-8 min-h-screen">
        <aside className="col-span-3 sticky top-4 h-fit">
          {" "}
          <LeftAside />
        </aside>
        <section className="main_section col-span-6">
          {" "}
          {state === "loading" ? <Loading /> : <Outlet />}
        </section>
        <aside className="col-span-3 sticky top-3 h-fit">
          <SocialLogin />
          <FindUs />
          <Qzone />
        </aside>
      </main>
    </div>
  );
};

export default HomepageLayout;
