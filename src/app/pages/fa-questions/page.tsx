import React from "react";
import Image from "next/image";
import Navbar from "@/app/components/navbar";
import Footer from "@/app/components/footer";
import "../../styles/fa-questions.css";

const RetirementLoan = () => {
  return (
    <main>
      <Navbar />

      <section className="credit-card-hero">
        <Image src="/sajad-nori-XihAgOYNHn4-unsplash.jpg" alt="" fill />
        <div className="overlay"></div>
        <h1>Sheldon affiliate program</h1>
      </section>

      <section className="credit-writeup">
                <h3 className="text-2xl font-bold mb-6">
          💬 Frequently Asked Questions (FAQs)
        </h3>
        <div className="credit-cont-1">
          <div className="credit-text">
            <div className="icon-header">
              <h3>1. What is Sheldon Crypto Investment?</h3>
            </div>
            <p>
              Sheldon Crypto Investment is a secure and user-friendly platform
              that allows individuals to grow their wealth by investing in
              carefully curated cryptocurrency plans. We offer flexible options,
              transparent returns, and a supportive community.
            </p>
          </div>
          <div className="credit-text">
            <div className="icon-header">
              <h3>2. How do I create an account?</h3>
            </div>
            <p>
              Simply click the “Register” button on our homepage, fill in your
              personal details, and verify your email. Once completed, you’ll
              gain access to your dashboard where you can manage your
              investments.
            </p>
          </div>
          <div className="credit-text">
            <div className="icon-header">
              <h3>3. Is my money safe with Sheldon?</h3>
            </div>
            <p>
              Yes. We prioritize security and transparency. All transactions are
              encrypted, and our investment plans are backed by real-time market
              analysis and risk management strategies.
            </p>
          </div>
          <div className="credit-text">
            <div className="icon-header">
              <h3>4. How do I make an investment?</h3>
            </div>
            <p>
              After logging in, go to your dashboard and select “Investment
              Plans.” Choose a plan that suits your goals, review the details,
              and click “Invest.” Your funds will be allocated instantly.
            </p>
          </div>
          <div className="credit-text">
            <div className="icon-header">
              <h3>5. What is the minimum amount I can invest?</h3>
            </div>
            <p>
              The minimum investment amount is $50. This allows new clients to
              start small and scale up as they gain confidence in our platform.
            </p>
          </div>
          <div className="credit-text">
            <div className="icon-header">
              <h3>6. How do I withdraw my profits?</h3>
            </div>
            <p>
              Go to the “Withdraw Funds” section in your dashboard, enter the
              amount you wish to withdraw (minimum $10), and submit your
              request. Withdrawals are processed instantly.
            </p>
          </div>
          <div className="credit-text">
            <div className="icon-header">
              <h3>7. How does the referral program work?</h3>
            </div>
            <p>
              Every registered user gets a unique referral link. When someone
              signs up and invests using your link, you earn a commission. Many
              of our clients joined through referrals, and it’s a great way to
              earn passive income.
            </p>
          </div>
          <div className="credit-text">
            <div className="icon-header">
              <h3>8. Can I track my investment performance?</h3>
            </div>
            <p>
              Absolutely. Your dashboard provides real-time updates on your
              investment status, returns, and transaction history so you’re
              always in control.
            </p>
          </div>
          <div className="credit-text">
            <div className="icon-header">
              <h3>9. Are there any hidden fees?</h3>
            </div>
            <p>
              No. Sheldon Crypto Investment is committed to transparency. All
              fees are clearly stated in each investment plan, and there are no
              surprise charges.
            </p>
          </div>
          <div className="credit-text">
            <div className="icon-header">
              <h3>10. What if I need help or have questions?</h3>
            </div>
            <p>
              Our support team is available 24/7 via live chat and email.
              Whether you’re new to crypto or a seasoned investor, we’re here to
              guide you every step of the way.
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

export default RetirementLoan;
