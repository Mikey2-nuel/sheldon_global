import React from "react";
import Image from "next/image";
import "../styles/services.css";

export default function Services() {
  return (
    <section
      id="services"
      className="services-container p-10 bg-white text-primary"
    >
      <div className="get-started">
        <Image src="/download-bitcoin-teal.png" alt="" width={50} height={50} />
        <div className="get-started-text">
        <p className="mb-4">
          Download Bitcoin Wallet
        </p>
        <p className="mb-4">
          Get it on PC or Mobile to create, send and receive bitcoins.
        </p>
        </div>
      </div>

      <div className="get-started">
        <Image src="/add-bitcoins-teal.png" alt="" width={50} height={50} />
        <div className="get-started-text">
        <p className="mb-4">
          Add coins to your Wallet
        </p>
        <p className="mb-4">
          Add bitcoins you’ve created or exchanged via credit card.
        </p>
        </div>
      </div>
    </section>
  );
}
