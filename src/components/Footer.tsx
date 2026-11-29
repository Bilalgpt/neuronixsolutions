import { Logo } from "./icons";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <a href="#top" className="brand">
              <span className="brand-mark">
                <Logo size={20} />
              </span>
              Neuronix
            </a>
            <p>
              AI integration studio. We add production-grade AI to the software
              you already run — in your cloud, under your brand.
            </p>
          </div>

          <div className="footer-col">
            <h4>Company</h4>
            <ul>
              <li><a href="#about">About</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#work">Work</a></li>
              <li><a href="#why">Why Us</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Get in touch</h4>
            <ul>
              <li><a href="mailto:bilalafzal@neuronixsolutions.com">bilalafzal@neuronixsolutions.com</a></li>
              <li><a href="#contact">Start a project</a></li>
              <li><a href="https://neuronixsolutions.com">neuronixsolutions.com</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {year} Neuronix Solutions. All rights reserved.</span>
          <span>Built with care · AI &amp; Software Engineering</span>
        </div>
      </div>
    </footer>
  );
}
