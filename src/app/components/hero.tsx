import Image from "next/image";
import '../styles/hero.css';

export default function Hero() {
  return (
    <section className="hero-container bg-background text-primary p-10 text-center">
        <div className="hero-img-container">
            <Image 
            src="/ChatGPT Image Aug 26, 2025, 03_12_55 PM.png" 
            alt=""
            fill
             />
        </div>
        
        <div className="overlay"></div>

        <div className="hero-contents">
      <h2 className="text-4xl font-bold mb-4">Invest Smarter with <span>Sheldon</span></h2>
      <p className="text-lg mb-6">Your gateway to secure, data-driven crypto investments. Real-time insights, expert strategies, and seamless portfolio growth.</p>
      <a href="/pages/signup" className="bg-accent text-primary px-6 py-2 rounded font-semibold">invest now</a>
        </div>
    </section>
  );
}
