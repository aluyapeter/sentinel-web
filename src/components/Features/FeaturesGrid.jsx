import FeatureCard from "./FeatureCard";
import "./Features.scss";

const FeaturesGrid = () => {
  const featuresData = [
    {
      id: "multi-tenant",
      icon: "❄️", // Using emojis as temporary placeholders for SVGs
      title: "Multi-tenant Architecture",
      description:
        "Isolate user data and market orderbooks across different organizational tiers while maintaining a unified liquidity pool.",
      span: 2,
    },
    {
      id: "real-time",
      icon: "⚡",
      title: "Real-time Odds",
      description:
        "Microsecond updates powered by our ultra-low latency WebSocket engine.",
      span: 1,
    },
    {
      id: "secure-wallet",
      icon: "🛡️",
      title: "Secure Wallet",
      description:
        "Non-custodial infrastructure for managing assets with zero trust.",
      span: 1,
    },
    {
      id: "scalable-api",
      icon: "🎫",
      title: "Scalable API Ecosystem",
      description:
        "REST and GraphQL endpoints designed for 100k+ concurrent market makers.",
      span: 2,
    },
  ];

  return (
    <section className="features-section">
      <div className="features-container">
        {featuresData.map((feature) => (
          <FeatureCard
            key={feature.id}
            id={feature.id}
            icon={feature.icon}
            title={feature.title}
            description={feature.description}
            span={feature.span}
          />
        ))}
      </div>
    </section>
  );
};

export default FeaturesGrid;
