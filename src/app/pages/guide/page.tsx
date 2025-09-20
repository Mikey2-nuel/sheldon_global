import React from "react";
import Image from "next/image";
import Navbar from "@/app/components/navbar";
import Footer from "@/app/components/footer";
import "../../styles/guide.css";

const Guide = () => {
  return (
    <main>
      <Navbar />

      <section className="credit-card-hero">
        <Image src="/sajad-nori-XihAgOYNHn4-unsplash.jpg" alt="" fill />
        <div className="overlay"></div>
        <h1>bitcoin investment guide</h1>
      </section>

      <section className="credit-writeup">
        <div className="credit-cont-1">
          <div className="credit-text">
            <div className="icon-header">
              <h3>Create an Account</h3>
            </div>
            <p>
              Ready to start your journey with <strong>Sheldon</strong>
              ? Creating an account is your first step toward unlocking powerful
              investment opportunities. Simply click the Register
              button on our homepage, fill in your personal details accurately,
              and submit the form. Once completed, you’ll receive a confirmation
              email and gain full access to your personalized dashboard.
              Congratulations, you’re now officially a Sheldon client,
              with the tools to grow your financial future.
            </p>
          </div>
        </div>

        <div className="credit-cont-1">
          <div className="credit-text">
            <div className="icon-header">
              <h3>Make Your Investment</h3>
            </div>
            <p>
              After your account is set up and your payment is successfully
              confirmed, you’ll receive a notification directly in your
              dashboard. From there, explore our diverse range of investment
              plans tailored to different goals and risk levels. Click on
              Investment Plans and carefully review each option, every
              plan includes detailed information about returns, duration, and
              bonuses. Choose the one that aligns with your financial strategy
              and click Invest to begin. Your money starts working
              for you immediately.
            </p>
          </div>
        </div>

        <div className="credit-cont-1">
          <div className="credit-text">
            <div className="icon-header">
              <h3>Invest in Your Preferred Plan</h3>
            </div>
            <p>
              Sheldon offers a variety of investment plans, each
              designed to suit different financial goals. Whether you're looking
              for short-term gains or long-term growth, we’ve got you covered.
              Every plan comes with its own return percentage and bonus
              structure, depending on the duration and amount invested. Take
              your time to compare options and select the plan that best fits
              your needs. Our intuitive dashboard makes it easy to track your
              progress and maximize your returns.
            </p>
          </div>
        </div>

        <div className="credit-cont-1">
          <div className="credit-text">
            <div className="icon-header">
              <h3>Withdraw Your Profits</h3>
            </div>
            <p>
              When you're ready to enjoy the fruits of your investment,
              withdrawing your profits is simple and secure. Navigate to the
              Withdraw Funds section in your dashboard, enter the
              amount you wish to withdraw (minimum $10 USD), and submit your
              request. Our system processes withdrawals instantly, ensuring you
              receive your payout without delay. Your financial success is just
              a few clicks away.
            </p>
          </div>
        </div>
      </section>

      <section className="get-started">
            <div
              className="bitcoin-starter-container"
            >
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

export default Guide;
