import React from "react";
import Link from "next/link";
import "../styles/footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section branding third">
          <Link href="/">
            <h1 className="text-xl font-bold">@{new Date().getFullYear()} Sheldon Crypto Investment</h1>
          </Link>
          <p>
            A global leader in digital asset management, Sheldon delivers
            secure, data-driven crypto investment solutions to clients
            worldwide. Our mission is to simplify wealth creation through
            blockchain technology, offering transparency, performance, and
            personalized strategies. Stay connected for
            updates, insights, and opportunities that move your money forward.
          </p>
        </div>

        <div className="footer-section services third">
          <h4>company</h4>
          <ul>
            <li>
              <a href="/">home</a>
            </li>
            <li>
              <a href="/pages/about-us-proper">about us</a>
            </li>
            <li>
              <a href="/pages/guide">guide</a>
            </li>
            <li>
              <a href="/pages/affiliate">affiliate</a>
            </li>
            <li>
              <a href="/pages/fa-questions">faq</a>
            </li>
            <li>
              <a href="/pages/signup">sign up</a>
            </li>
            <li>
              <a href="/pages/signin">sign in</a>
            </li>
          </ul>
        </div>

        <div className="footer-section contact third">
          <h4>contact us</h4>
          <ul>
            <li>
              Admin@sheldon-global.org
            </li>
            <li>
              1 Changi Business Crescent, #03-08A, Singapore 486025
            </li>
          </ul>
        </div>

        <div className="footer-section newsletter full">
          <h4>Newsletter</h4>
          <p>
            Subscribe to our newsletter and we will inform you about latest
            updates and offers
          </p>
          <div className="newsletter-action">
            <input type="email" placeholder="Enter your email" />
            <button>Subscribe</button>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="privacy-terms">
          <p>Privacy Policy</p>
          <span></span>
          <p>Terms & Conditions</p>
        </div>
        <p>
          &copy; {new Date().getFullYear()} Sheldon. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
