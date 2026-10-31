import { useState, useEffect } from "react";
import "../Css/Hero.css";

console.log("Hero Runed");
function Hero() {
  const heroH1 = "DISCOVER YOUR NEXT FAVORITE MOVIE.";
  const herodes = "EXPLORE ACTION, DRAMA, COMEDY, HORROR AND MORE";
  return (
    <section className="Hero">
      <div className="hero-banner">
        <div className="overlay-left"></div>
        <div className="overlay-bottom"></div>
        <div className="hero-ad">
          <h2 className="hero-ad-number">#1</h2>
          <p className="hero-ad-desc ">Best Streaming Website</p>
        </div>

        <div className="hero-items aling-items-to-center">
          <div className="glowing-box"></div>
          <div className="hero-items-continer">
            <h1 className="hero-header">{heroH1}</h1>
            <p className="desc">{herodes}</p>
            <div className="buttons-continer">
              <button className="btn btn-green ">BROWSE MOVIES</button>
              <button className="btn button-unactive">ABOUT US</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
