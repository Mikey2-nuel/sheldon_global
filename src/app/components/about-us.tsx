import React from "react";
import Image from "next/image";
import "../styles/about-us.css";

const AboutUs = () => {
  return (
    <section className="about-us-container">
      <div className="about-img">
        <div className="img-cont">
          <Image
            src="/freepik__the-style-is-candid-image-photography-with-natural__56557.jpeg"
            alt=""
            width={400}
            height={400}
          />
        </div>
      </div>
      <div className="about-contents">
        <h3>About us</h3>
        <h2>
          Empowering Your Financial Future with Intelligent Crypto Investing
        </h2>
        <p>
          At Sheldon Global Crypto Investment, we believe that smart decisions start
          with smart data. Our platform blends cutting-edge blockchain analytics
          with intuitive tools to help you navigate the crypto market
          confidently. Whether you're a first-time investor or a seasoned
          trader, Sheldon Global offers real-time insights, secure portfolio
          management, and strategic guidance tailored to your goals. We’re not
          just another crypto service, we’re your partner in building long-term
          digital wealth. Transparent, data-driven, and future-focused, that’s
          the Sheldon way.
        </p>
      </div>
    </section>
  );
};

export default AboutUs;
