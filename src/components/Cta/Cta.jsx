import "./Cta.scss";
import Button from "../UI/Button/Button";

const Cta = () => {
  return (
    <section className="cta-section">
      <div className="cta-container">
        <h2 className="cta-title">
          Ready to build the future of
          <br />
          collective intelligence?
        </h2>
        <p className="cta-description">
          Get immediate access to our sandbox environment and start building
          <br />
          with Sentinel today.
        </p>
        <div className="cta-actions">
          <Button variant="primary" theme="light">
            Initialize Sandbox
          </Button>
          <Button variant="secondary" theme="light">
            Talk to Engineering
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Cta;
