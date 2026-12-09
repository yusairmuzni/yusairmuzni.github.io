
import { motion } from "motion/react";
import {
  Mail,
  MapPin,
  ArrowUpRight,
  MessageCircle,
} from "lucide-react";

export default function Contact() {
  const emailLink =
    "https://mail.google.com/mail/?view=cm&fs=1&to=yusairmuzni@gmail.com&su=Portfolio%20Enquiry";

  return (
    <section className="section contact-section" id="contact">
      <div className="section-container">
        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="section-eyebrow">GET IN TOUCH</span>
          <h2>Let's <span>Connect</span></h2>
          <p>Have an opportunity, idea or project in mind? Let's talk.</p>
        </motion.div>

        <motion.div
          className="contact-content"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="contact-message">
            <div className="contact-message-icon">
              <MessageCircle size={28} />
            </div>

            <h3>Let's build something meaningful.</h3>
            <p>
              I'm interested in connecting with people, exploring new
              opportunities and working on ideas involving technology,
              data and software development.
            </p>

            <div className="contact-buttons">
              <a
                className="button-primary"
                href={emailLink}
                target="_blank"
                rel="noreferrer"
              >
                Send Me an Email <ArrowUpRight size={18} />
              </a>

              <a
                className="button-whatsapp"
                href="https://wa.me/94742860079?text=Hello%20Yusair%2C%20I%20visited%20your%20portfolio."
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle size={18} />
                WhatsApp Me
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>

          <div className="contact-details">
            <a
              className="contact-detail-card"
              href={emailLink}
              target="_blank"
              rel="noreferrer"
            >
              <div className="highlight-icon">
                <Mail size={22} />
              </div>
              <div>
                <span>Email</span>
                <h4>yusairmuzni@gmail.com</h4>
              </div>
              <ArrowUpRight className="contact-arrow" size={18} />
            </a>

            <a
              className="contact-detail-card"
              href="https://wa.me/94742860079"
              target="_blank"
              rel="noreferrer"
            >
              <div className="highlight-icon">
                <MessageCircle size={22} />
              </div>
              <div>
                <span>WhatsApp</span>
                <h4>+94 74 286 0079</h4>
              </div>
              <ArrowUpRight className="contact-arrow" size={18} />
            </a>

            <a
              className="contact-detail-card"
              href="https://www.linkedin.com/in/yusair-ahmed"
              target="_blank"
              rel="noreferrer"
            >
              <div className="highlight-icon linkedin-icon">
                <span>in</span>
              </div>
              <div>
                <span>LinkedIn</span>
                <h4>View Professional Profile</h4>
              </div>
              <ArrowUpRight className="contact-arrow" size={18} />
            </a>

            <div className="contact-detail-card">
              <div className="highlight-icon">
                <MapPin size={22} />
              </div>
              <div>
                <span>Location</span>
                <h4>197/8 I.L Lane, Galbokka, Weligama(81700), Sri Lanka</h4>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
