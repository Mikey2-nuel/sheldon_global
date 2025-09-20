import React from "react";
import Image from "next/image";
import Navbar from "@/app/components/navbar";
import Footer from "@/app/components/footer";
import "../../styles/affiliate.css";

const AffiliateProgram = () => {
  return (
    <main>
      <Navbar />

      <section className="credit-card-hero">
        <Image src="/sajad-nori-XihAgOYNHn4-unsplash.jpg" alt="" fill />
        <div className="overlay"></div>
        <h1>Sheldon affiliate program</h1>
      </section>

      <section className="credit-writeup">
        <div className="credit-cont-1 credit-cont-bigger">
          <div className="credit-text">
            <div className="icon-header">
              <h3>Affiliate Opportunity & Client Trust</h3>
            </div>
            <p>
              At Sheldon Crypto Investment, we understand that trust is the
              foundation of every successful financial journey. That’s why we’ve
              built a platform where transparency, reliability, and consistent
              returns speak louder than promises. Many of our valued clients
              joined us through referrals, proof that our community believes in
              what we offer. When you invest with Sheldon, you're not just
              choosing a plan; you're joining a network of forward-thinking
              individuals who are building wealth together.
            </p>
            <p>
              Our affiliate program allows you to earn passive income simply by
              recommending Sheldon to others. Whether you're a seasoned investor
              or just starting out, sharing your experience can benefit both you
              and those you refer. It’s simple, secure, and designed to grow
              with you.
            </p>
            <p>
              Join the movement. Refer with confidence. Invest with purpose.
            </p>
          </div>
        </div>
      </section>

      <section className="credit-writeup2">
        <div className="credit-cont-2">
          <div className="credit-text2">
            <div className="icon-header2">
              <h3>Promote Sheldon Crypto Investment</h3>
            </div>
            <p>
              Present our project to your friends, family, or any other
              community, advertise & promote it everywhere and enjoy the
              financial benefits. You don't even need an active deposit to
              receive affiliate commission.
            </p>
          </div>
        </div>

        <div className="credit-cont-2">
          <div className="credit-text2">
            <div className="icon-header2">
              <h3>Get Affiliates & Earn Money</h3>
            </div>
            <p>
              Once someone registers through your referral link, he
              automatically becomes your referral! You will receive 10% referral
              commission for every deposit that your direct referral makes from
              his wallet. We also offer a second level referral commission - 15%
              and third level 20%.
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
};

export default AffiliateProgram;
