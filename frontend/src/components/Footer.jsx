function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="site-footer" id="contact">
      <div className="container footer-grid">
        {/* About */}
        <div className="footer-col">
          <h3>About DUCC</h3>
          <p>
            Dhaka University Chess Club promotes analytical thinking,
            sportsmanship, and leadership through chess. We support players of
            all levels and organize events that help students sharpen both game
            skills and confidence.
          </p>
        </div>

        {/* Become a Member */}
        <div className="footer-col" id="join">
          <h3>Become a Member</h3>
          <p>
            Whether you are a complete beginner or a strong tournament player,
            DUCC welcomes you. Reach out through our social channels or contact
            us directly to get started.
          </p>
          <a href="#join" className="footer-btn">Join Now</a>
        </div>

        {/* Contact */}
        <div className="footer-col">
          <h3>Contact Us</h3>
          <p>Email: ducc@example.com</p>
          <p>University of Dhaka, Bangladesh</p>
          <div className="footer-social">
            <a
              href="https://facebook.com/duchessclub"
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
              aria-label="Facebook page"
            >
              <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"/>
              </svg>
              <span>Follow us on Facebook</span>
            </a>
          </div>
        </div>
      </div>

      <p className="copyright">
        © {currentYear} Dhaka University Chess Club. All rights reserved.
      </p>
    </footer>
  )
}

export default Footer
