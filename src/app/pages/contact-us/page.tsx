"use client";
import React from "react";
import Image from "next/image";
import Navbar from "@/app/components/navbar";
import Footer from "@/app/components/footer";
import "../../styles/contact.css";
import ContactForm from "@/app/components/contact-form";

const ContactUs = () => {
  return (
    <main className="contact-container">
      <Navbar />

      <section className="credit-card-hero">
        <Image src="/sajad-nori-XihAgOYNHn4-unsplash.jpg" alt="" fill />
        <div className="overlay"></div>
        <h1>contact us</h1>
      </section>

      <section className="contact-us">
        <div className="location-section">
          <div className="map-container">
            <iframe
              src="https://www.google.com/maps?q=1%20Changi%20Business%20Crescent,%20%2303-08A,%20Singapore%20486025&output=embed"
              width="100%"
              height="350"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>

          <a
            href="https://www.google.com/maps?q=1%20Changi%20Business%20Crescent,%20%2303-08A,%20Singapore%20486025"
            target="_blank"
            rel="noopener noreferrer"
            className="get-directions"
          >
            Get Directions
          </a>
        </div>

        <ContactForm />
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

export default ContactUs;
