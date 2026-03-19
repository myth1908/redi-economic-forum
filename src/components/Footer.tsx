export default function Footer() {
  return (
    <footer>
      <div className="footer-inner">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="footer-logo">
              <div className="footer-logo-mark">REF</div>
              <div className="footer-logo-text">Roma Economic Forum Brussels</div>
            </div>
            <p className="footer-desc">
              The premier annual gathering for Roma economic inclusion, social
              equity, and sustainable prosperity in Europe. Organised by REDI —
              Roma Entrepreneurship Development Initiative.
            </p>
            <div className="footer-socials">
              <a className="social-btn" href="#" title="LinkedIn" aria-label="LinkedIn">
                in
              </a>
              <a className="social-btn" href="#" title="Twitter/X" aria-label="Twitter">
                𝕏
              </a>
              <a className="social-btn" href="#" title="Facebook" aria-label="Facebook">
                f
              </a>
            </div>
          </div>

          <div className="footer-col">
            <h4>Forum</h4>
            <ul className="footer-links">
              <li><a href="#about">About</a></li>
              <li><a href="#themes">Themes</a></li>
              <li><a href="#programme">Programme</a></li>
              <li><a href="#speakers">Speakers</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Participate</h4>
            <ul className="footer-links">
              <li><a href="#register">Register</a></li>
              <li><a href="mailto:forum@redi-ngo.eu">Become a Partner</a></li>
              <li><a href="mailto:forum@redi-ngo.eu">Speak at the Forum</a></li>
              <li><a href="mailto:forum@redi-ngo.eu">Media Accreditation</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>REDI NGO</h4>
            <ul className="footer-links">
              <li>
                <a href="https://redi-ngo.eu" target="_blank" rel="noopener noreferrer">
                  redi-ngo.eu
                </a>
              </li>
              <li><a href="#">Roma Inclusion Network</a></li>
              <li><a href="#">Past Summits</a></li>
              <li><a href="mailto:forum@redi-ngo.eu">Contact</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2025 Roma Economic Forum Brussels · Organised by REDI NGO</span>
          <span>
            <a href="#">Privacy Policy</a>&nbsp;·&nbsp;<a href="#">Terms</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
