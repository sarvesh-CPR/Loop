import { useState } from "react";
import { ArrowRight, Camera } from "lucide-react";
import { Link } from "react-router-dom";
export default function Footer() {
  const [email, setEmail] = useState(""),
    [subscribed, setSubscribed] = useState(false);
  return (
    <footer>
      <div className="footer-main">
        <div>
          <div className="logo">
            hushly<span>.</span>
          </div>
          <p>Small rituals for a better everyday.</p>
          <div className="social">
            <Camera size={18} />
            <span>@hushly.co</span>
          </div>
        </div>
        <div className="footer-links">
          <div>
            <h4>Explore</h4>
            <Link to="/shop">Shop all</Link>
            <Link to="/bundles">Bundles</Link>
            <Link to="/best-sellers">Best sellers</Link>
            <Link to="/quiz">Find your ritual</Link>
          </div>
          <div>
            <h4>Good to know</h4>
            <Link to="/faq">FAQs</Link>
            <Link to="/help">Help & contact</Link>
            <Link to="/cart">Your cart</Link>
            <Link to="/shipping">Shipping & returns</Link>
          </div>
          <div>
            <h4>Stay in the loop</h4>
            {subscribed ? (
              <p className="newsletter-success">
                You’re on the list. Welcome in.
              </p>
            ) : (
              <>
                <p>Notes, newness, and little joys.</p>
                <form
                  className="email-box"
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (email.trim()) setSubscribed(true);
                  }}
                >
                  <label className="sr-only" htmlFor="newsletter-email">
                    Email address
                  </label>
                  <input
                    id="newsletter-email"
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email"
                  />
                  <button aria-label="Subscribe to newsletter">
                    <ArrowRight size={18} />
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 Hushly Co.</span>
        <span>Thoughtfully made for real life.</span>
        <span>
          <Link to="/privacy">Privacy</Link> · <Link to="/terms">Terms</Link>
        </span>
      </div>
    </footer>
  );
}
