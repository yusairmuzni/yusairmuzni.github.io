
import { motion } from "motion/react";
import {
  Code2,
  BrainCircuit,
  Palette,
  Monitor,
  Database,
} from "lucide-react";

const skillGroups = [
  {
    icon: Code2,
    title: "Programming & Development",
    skills: [
      "Python",
      "Java",
      "JavaScript",
      "TypeScript",
      "React",
      "HTML",
      "CSS",
      "Object-Oriented Programming",
    ],
  },
  {
    icon: Database,
    title: "Database & Backend Technologies",
    skills: [
      "Database Management",
      "MySQL",
      "PostgreSQL",
      "Supabase",
    ],
  },
  {
    icon: BrainCircuit,
    title: "Areas of Interest & Exploration",
    skills: [
      "Data Science",
      "Artificial Intelligence",
      "Machine Learning",
      "Big Data Analysis",
    ],
  },
  {
    icon: Palette,
    title: "Design & Creative Tools",
    skills: [
      "Adobe Illustrator",
      "Adobe Photoshop",
      "Canva",
      "Figma",
    ],
  },
  {
    icon: Monitor,
    title: "Tools & Technologies",
    skills: [
      "Microsoft Office 365",
      "Git",
      "GitHub",
      "Visual Studio Code",
      "IntelliJ IDEA",
    ],
  },
];

export default function Skills() {
  return (
    <section className="section skills-section" id="skills">
      <div className="section-container">
        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-eyebrow">MY TECHNICAL PROFILE</span>

          <h2>
            Skills & <span>Interests</span>
          </h2>

          <p>
            My technical skills, creative tools and areas of interest
            that I'm passionate about exploring.
          </p>
        </motion.div>

        <div className="skills-grid">
          {skillGroups.map((group, index) => {
            const Icon = group.icon;

            return (
              <motion.div
                className="skill-card"
                key={group.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                whileHover={{
                  y: -5,
                  transition: { duration: 0.25 },
                }}
              >
                <div className="skill-card-heading">
                  <div className="highlight-icon">
                    <Icon size={23} />
                  </div>

                  <h3>{group.title}</h3>
                </div>

                <div className="skill-tags">
                  {group.skills.map((skill) => (
                    <span className="skill-tag" key={skill}>
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
