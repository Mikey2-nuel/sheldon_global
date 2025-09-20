import Image from "next/image";
import "../styles/choose.css";

export default function ChooseUs() {
  const chooseUs = [
    {
      icon: "/data-analysis.png",
      title: "Data-Driven Strategies",
      desc: "We don’t guess, we analyze. Our investment decisions are backed by real-time blockchain analytics and market intelligence.",
    },
    {
      icon: "/profit.png",
      title: "Tailored Investment Packages",
      desc: "Whether you're starting small or investing big, our flexible plans are designed to match your goals and risk profile.",
    },
    {
      icon: "/cyber-security.png",
      title: "Secure & Transparent Transactions",
      desc: "Your assets are protected with top-tier encryption and blockchain transparency. What you see is what you get, no hidden fees.",
    },
    {
      icon: "/support.png",
      title: "Expert Support, 24/7",
      desc: "Our team of crypto analysts and support specialists are always available to guide you, answer questions, and keep your portfolio on track.",
    },
    {
      icon: "/payout.png",
      title: "Fast Payouts & Reliable Returns",
      desc: "We prioritize speed and consistency. Enjoy timely payouts and predictable profit margins across all investment tiers.",
    },
    {
      icon: "/web.png",
      title: "Trusted Globally",
      desc: "We understand the local market and global trends. Sheldon bridges the gap between opportunity and accessibility, right from your phone.",
    },
  ];

  return (
    <section id="choose" className="choose-container">
      <h3 className="text-2xl font-bold mb-6">Why People Choose Us</h3>
      <div className="choose-list">
        {chooseUs.map(({ icon, title, desc }) => (
          <ul key={title}>
            <div className="choose-img">
            <Image src={icon} alt="" width={60} height={60} />
            </div>
            <li key={title}>
                {title}
              <span>{desc}</span>
            </li>
          </ul>
        ))}
      </div>
    </section>
  );
}
