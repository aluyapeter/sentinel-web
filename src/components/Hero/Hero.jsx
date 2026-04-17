import "./Hero.scss";
import Button from "../UI/Button/Button";

const Hero = () => {
  return (
    <section className="hero-section">
      {/* Left Column: Copy and Actions */}
      <div className="hero-content">
        <div className="version-badge">
          <span className="dot"></span> V2.4 ARCHITECTURE NOW LIVE
        </div>

        <h1 className="hero-title">
          Embed
          <br />
          Prediction
          <br />
          Markets <span className="italic-text">Into</span>
          <br />
          <span className="italic-text">Your Product</span>
        </h1>

        <p className="hero-description">
          The API-first infrastructure built for precision-engineered betting
          and forecasting applications. High throughput, institutional security,
          and multi-tenant scaling as standard.
        </p>

        <div className="hero-actions">
          <Button variant="primary" theme="dark">
            Get API Key
          </Button>
          <Button variant="secondary" theme="dark">
            View Docs
          </Button>
        </div>
      </div>

      {/* Right Column: Code Snippet Window */}
      <div className="hero-code-block">
        <div className="window-header">
          <div className="window-controls">
            <span></span>
            <span></span>
            <span></span>
          </div>
          <div className="window-title">MARKET_FACTORY.JS</div>
        </div>
        <pre className="code-content">
          <code>
            <span className="keyword">const</span> sentinel ={" "}
            <span className="function">require</span>(
            <span className="string">'@sentinel/sdk'</span>);
            <br />
            <br />
            <span className="comment">// Initialize secure market factory</span>
            <br />
            <span className="keyword">const</span> market ={" "}
            <span className="keyword">await</span> sentinel.markets.
            <span className="function">create</span>(&#123;
            <br />
            &nbsp;&nbsp;<span className="property">title</span>:{" "}
            <span className="string">"Fed Rate Pivot - Q4 2024"</span>,<br />
            &nbsp;&nbsp;<span className="property">
              resolution_source
            </span>: <span className="string">"api.federalreserve.gov"</span>,
            <br />
            &nbsp;&nbsp;<span className="property">liquidity_depth</span>:{" "}
            <span className="string">"10.0M"</span>,<br />
            &nbsp;&nbsp;<span className="property">tenants</span>: [
            <span className="string">"node_alpha"</span>,{" "}
            <span className="string">"node_beta"</span>],
            <br />
            &nbsp;&nbsp;<span className="property">compliance</span>: &#123;
            <br />
            &nbsp;&nbsp;&nbsp;&nbsp;<span className="property">
              region
            </span>: <span className="string">"global-tiered"</span>,<br />
            &nbsp;&nbsp;&nbsp;&nbsp;<span className="property">
              rules
            </span>: <span className="string">"restricted-us"</span>
            <br />
            &nbsp;&nbsp;&#125;
            <br />
            &#125;);
            <br />
            <br />
            <span className="object">console</span>.
            <span className="function">log</span>(
            <span className="string">
              `Market deployed at: $&#123;market.id&#125;`
            </span>
            );
          </code>
        </pre>
      </div>
    </section>
  );
};

export default Hero;
