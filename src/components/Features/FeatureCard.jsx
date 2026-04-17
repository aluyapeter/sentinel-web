const FeatureCard = ({ id, icon, title, description, span }) => {
  return (
    <div className={`feature-card span-${span} card-${id}`}>
      <div className="feature-icon">{icon}</div>

      <div className="feature-content">
        <h3 className="feature-title">{title}</h3>
        <p className="feature-description">{description}</p>
      </div>

      <div className="card-watermark"></div>
    </div>
  );
};

export default FeatureCard;
