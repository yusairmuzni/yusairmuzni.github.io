
import { motion } from "motion/react";
import {
  ArrowUpRight,
  GraduationCap,
  Code2,
  Lightbulb,
  BookOpen,
} from "lucide-react";

const highlights = [
  {
    icon: GraduationCap,
    title: "Education",
    description:
      "B.Sc. (Hons) Data Science Undergraduate at SLTC Research University.",
  },
  {
    icon: BookOpen,
    title: "Teaching & Mentoring",
    description:
      "Founder & Lead Educator at ITTS, supporting students in ICT, programming and practical technology education.",
  },
  {
    icon: Code2,
    title: "Development",
    description:
      "Exploring software development, web technologies programming and digital solutions.",
  },
  {
    icon: Lightbulb,
    title: "Interests",
    description:
      "Artificial Intelligence, Machine Learning and Big Data Analysis.",
  },
];

export default function About() {
  return (
    <section className="section about-section" id="about">
      <div className="section-container">
        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-eyebrow">GET TO KNOW ME</span>
          <h2>
            About <span>Me</span>
          </h2>
          <p>A little about my journey, experience, interests and goals.</p>
        </motion.div>

        <div className="about-grid">
          <motion.div
            className="about-intro"
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3>
              Turning curiosity into <span>practical solutions.</span>
            </h3>

            <p>
              I'm Yusair Ahmed, a Data Science undergraduate at SLTC Research
              University with a strong interest in Artificial Intelligence,
              Machine Learning and Software Development.
            </p>

            <p>
              Beyond academics, I'm the Founder & Lead Educator of ITTS
              (IT Teaching & Solutions), where I focus on ICT education,
              mentoring students and making technology easier to understand
              through practical learning.
            </p>

            <p>
              My journey combines technology, education and creativity.
              I enjoy sharing knowledge, exploring emerging technologies,
              solving problems and continuously developing my technical
              and professional skills.
            </p>

            <a href="#contact" className="about-link">
              Let's connect <ArrowUpRight size={17} />
            </a>
          </motion.div>

          <div className="about-highlights">
            {highlights.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  className="highlight-card"
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.12,
                  }}
                  whileHover={{
                    y: -5,
                    transition: { duration: 0.25 },
                  }}
                >
                  <div className="highlight-icon">
                    <Icon size={23} />
                  </div>

                  <div>
                    <h4>{item.title}</h4>
                    <p>{item.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
