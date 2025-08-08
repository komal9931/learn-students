import React from "react";
import Header from "../components/common/Header";
import hero_title from "../assets/hero_title.png";
import TitleCards from "../components/TitleCards";
import Footer from "../components/common/Footer";

const Home = () => {
  return (
    <div className="home">
      <Header />

      {/* <img src="/bg.jpg" alt="Background Banner" className="banner-img" /> */}
      <div className="hero">
        <div className="banner-container">
          <img src="/bg.jpg" alt="Banner" className="banner-img" />
        </div>
        <div className="hero-caption">
          <img src={hero_title} alt="Hero Title" className="caption-img" />

          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Illo
            consequatur cupiditate nam fugiat neque deleniti dolores accusantium
            excepturi iure consectetur maxime, corrupti provident explicabo sed
            est! Ipsam repellat culpa ipsa.
          </p>

          <div className="hero-btn">
            <button>▶ Play Now</button>
            <button>◉ More Info</button>
          </div>
          <TitleCards />
        </div>
      </div>
      <div className="more-cards">
        <TitleCards title={"Blockbuster Movies"} category={"top_rated"} />
        <TitleCards title={"Popular on Netflix"} category={"popular"} />
        <TitleCards title={"Upcoming Movies"} category={"upcoming"} />
        <TitleCards title={"Trending Movies"} category={"now_playing"} />
        {/* <TitleCards title={"Trending on Netflix"}/> */}
      </div>
      <Footer />
    </div>
  );
};

export default Home;
