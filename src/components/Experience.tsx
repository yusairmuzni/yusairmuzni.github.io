
import { motion } from "motion/react";
import { GraduationCap, BriefcaseBusiness } from "lucide-react";

const education = [
  {
    period: "PRESENT",
    title: "B.Sc. (Hons) Data Science",
    organization: "SLTC Research University",
    description:
      "Undergraduate studies focused on Data Science and related areas of technology.",
  },
];

const experience = [
  {
    period: "2024 – PRESENT",
    title: "Founder & Lead Educator",
    organization: "ITTS.lk – IT Teaching & Solutions",
    description:
      "Building a technology education initiative focused on practical IT learning, programming fundamentals and digital solutions.",
  },
  {
    period: "2024 – PRESENT (Part-Time)",
    title: "Graphic Designer & Sales Assistant",
    organization: "Brandtech.lk",
    description:
      "Experience in graphic design and sales support.",
  },
];

export default function Experience() {
  return (
    <section className="section experience-section" id="experience">
      <div className="section-container">
        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="section-eyebrow">MY JOURNEY</span>
          <h2>Education & <span>Experience</span></h2>
          <p>My academic background and professional experience.</p>
        </motion.div>

        <div className="journey-grid">
          <div className="journey-column">
            <div className="journey-title">
              <GraduationCap size={23} />
              <h3>Education</h3>
            </div>

            <div className="timeline">
              {education.map((item, index) => (
                <motion.div
                  className="timeline-item"
                  key={item.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.12 }}
                >
                  <span className="timeline-dot" />
                  <span className="timeline-period">{item.period}</span>
                  <h4>{item.title}</h4>
                  <h5>{item.organization}</h5>
                  <p>{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="journey-column">
            <div className="journey-title">
              <BriefcaseBusiness size={23} />
              <h3>Experience</h3>
            </div>

            <div className="timeline">
              {experience.map((item, index) => (
                <motion.div
                  className="timeline-item"
                  key={item.title}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.12 }}
                >
                  <span className="timeline-dot" />
                  <span className="timeline-period">{item.period}</span>
                  <h4>{item.title}</h4>
                  <h5>{item.organization}</h5>
                  <p>{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
