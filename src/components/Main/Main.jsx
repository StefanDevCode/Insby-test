import React from "react";
import "./Main.css";
import Shop from "./shop-section/Shop.jsx";
import Services from "./services-section/Services.jsx";
import About from "./about-section/About.jsx";
import Team from "./team-section/Team.jsx";
import Blog from "./blog-section/Blog.jsx";

const Main = () => {
  return (
    <main className="main">
      <Shop />
      <Services />
      <About />
      <Team />
      <Blog />
    </main>
  );
};

export default Main;
