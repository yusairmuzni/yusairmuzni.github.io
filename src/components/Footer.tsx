
import { ArrowUp, Mail } from "lucide-react";

export default function Footer() {
  const emailLink =
    "https://mail.google.com/mail/?view=cm&fs=1&to=yusairmuzni@gmail.com&su=Portfolio%20Enquiry";

  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Footer Top */}
        <div className="footer-top">
          <div className="footer-info">
            <a href="#home" className="footer-brand">
              YA<span>.</span>
            </a>

            <p>
              Exploring ideas, building digital solutions,
              and creating meaningful experiences through technology.
            </p>
          </div>

          {/* Social Links */}
          <div className="footer-socials">

            {/* Email */}
            <a
              href={emailLink}
              target="_blank"
              rel="noreferrer"
              aria-label="Email Yusair"
              title="Email"
            >
              <Mail size={19} />
            </a>

            {/* GitHub */}
            <a
              href="https://github.com/yusairmuzni"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub Profile"
              title="GitHub"
            >
              <svg
                viewBox="0 0 24 24"
                width="19"
                height="19"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.23c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.75.08-.74.08-.74 1.2.08 1.83 1.23 1.83 1.23 1.07 1.84 2.8 1.31 3.49 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.34-5.47-5.95 0-1.31.47-2.38 1.23-3.22-.12-.3-.53-1.52.12-3.17 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.3-1.55 3.3-1.23 3.3-1.23.65 1.65.24 2.87.12 3.17.77.84 1.23 1.91 1.23 3.22 0 4.62-2.8 5.65-5.48 5.95.43.37.81 1.1.81 2.22v3.29c0 .32.22.69.83.57A12 12 0 0 0 12 .5Z" />
              </svg>
            </a>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/yusair-ahmed"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn Profile"
              title="LinkedIn"
            >
              <svg
                viewBox="0 0 24 24"
                width="19"
                height="19"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.44-2.13 2.94v5.67H9.35V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.26 2.37 4.26 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
              </svg>
            </a>

          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} Yusair Ahmed.
            All rights reserved.
          </p>

          <a href="#home" className="back-to-top">
            Back to Top <ArrowUp size={16} />
          </a>
        </div>

      </div>
    </footer>
  );
}
