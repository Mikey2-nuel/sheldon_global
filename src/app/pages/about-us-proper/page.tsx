import React from "react";
import Image from "next/image";
import Navbar from "@/app/components/navbar";
import Footer from "@/app/components/footer";
import "../../styles/affiliate.css";

export default function AboutUsProper() {
  return (
    <main>
      <Navbar />

      <section className="credit-card-hero">
        <Image src="/sajad-nori-XihAgOYNHn4-unsplash.jpg" alt="" fill />
        <div className="overlay"></div>
        <h1>About Sheldon Global</h1>
      </section>

      <section className="credit-writeup">
        <div className="credit-cont-1">
          <div className="credit-text">
            <div className="icon-header">
              <h3>Sheldon Global: Shaping the Future of Crypto Wealth</h3>
            </div>
            <p>
              In a world where digital assets are rewriting the rules of
              finance, Sheldon Global stands at the forefront bold, visionary,
              and relentlessly focused on unlocking the full potential of
              cryptocurrency investments. Founded with a mission to democratize
              access to blockchain-driven wealth, Sheldon Global has grown from
              a niche startup into a trusted name in the crypto investment
              space.
            </p>
            <p>
              Our journey began with a simple belief: that the future of finance
              should be inclusive, transparent, and powered by innovation. From
              our base in Singapore, we’ve built a platform that empowers
              investors, seasoned and new alike to navigate the complexities of
              the crypto market with confidence. Through strategic portfolio
              management, deep market analysis, and a commitment to long-term
              value, Sheldon Global has helped thousands of clients grow their
              digital wealth.
            </p>
            <p>
              But we’re not just about numbers, we’re about vision. Sheldon
              Global is actively expanding its reach across Southeast Asia, with
              operations in Malaysia, Thailand, and Vietnam, and ambitious plans
              to enter the United States, the United Kingdom, and Europe. Our
              goal is to create a global ecosystem where crypto investments are
              not just accessible, but transformative.
            </p>
            <p>
              What sets us apart is our holistic approach. We don’t chase
              trends, we build strategies. Our team of analysts, technologists,
              and financial experts work together to identify emerging
              opportunities, mitigate risks, and deliver consistent performance.
              Whether it's DeFi, NFTs, or next-gen blockchain protocols, Sheldon
              Global is always ahead of the curve.
            </p>
            <p>
              At Sheldon Global, we believe that crypto is more than a
              market, it’s a movement. And we’re here to lead it. With every
              investment, partnership, and expansion, we’re shaping a future
              where financial freedom is not a privilege, but a possibility for
              all. Would you like this adapted into a pitch deck, website copy,
              or investor brochure next?
            </p>
          </div>
        </div>
      </section>

      <section className="get-started">
        <div className="bitcoin-starter-container">
          <div className="bitcoin-starter-img-container">
            <Image src="/kanchanara-rhm7H8X5J98-unsplash.jpg" alt="" fill />
          </div>
          <div className="overlayy"></div>
          <h2>Get Started Today With Sheldon Investment</h2>

          <div className="bitcoin-starter-contents">
            <p>Open account for free and start trading Bitcoins!</p>
            <a href="">sign up now</a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
