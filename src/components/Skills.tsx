
import {
  siPython,
  siOpenjdk,
  siJavascript,
  siTypescript,
  siReact,
  siHtml5,
  siCss,
  siMysql,
  siPostgresql,
  siSupabase,
  siGit,
  siGithub,
  siIntellijidea,
  siFigma,
} from "simple-icons";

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


const technologies = [
  { name: "Python", icon: siPython },
  { name: "Java", icon: siOpenjdk },
  { name: "JavaScript", icon: siJavascript },
  { name: "TypeScript", icon: siTypescript },
  { name: "React", icon: siReact },
  { name: "HTML5", icon: siHtml5 },
  { name: "CSS", icon: siCss },
  { name: "MySQL", icon: siMysql },
  { name: "PostgreSQL", icon: siPostgresql },
  { name: "Supabase", icon: siSupabase },
  { name: "Git", icon: siGit },
  { name: "GitHub", icon: siGithub },
  { name: "IntelliJ IDEA", icon: siIntellijidea },
  { name: "Figma", icon: siFigma },
];

function TechnologyMarquee() {
  const rows = [
    { items: technologies, reverse: false },
    {
      items: [...technologies].reverse(),
      reverse: true,
    },
  ];

  return (
    <div className="technology-marquee-section">
      <div className="technology-marquee-heading">
        <span>TOOLS & TECHNOLOGIES</span>
        <p>Technologies I work with and continue to explore.</p>
      </div>

      {rows.map((row, rowIndex) => (
        <div
          className="technology-marquee"
          key={rowIndex}
          aria-label="Technology logos"
        >
          <div
            className={`technology-marquee-track ${
              row.reverse ? "reverse" : ""
            }`}
          >
            {[0, 1].map((copy) => (
              <div
                className="technology-marquee-group"
                key={copy}
                aria-hidden={copy === 1}
              >
                {row.items.map((tech) => (
                  <div
                    className="technology-marquee-item"
                    key={tech.name}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      role="img"
                      aria-label={copy === 0 ? tech.name : undefined}
                      style={{ color: `#${tech.icon.hex}` }}
                    >
                      <path d={tech.icon.path} fill="currentColor" />
                    </svg>

                    <span>{tech.name}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 35,
    scale: 0.97,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: "easeOut" as const,
    },
  },
};

const tagContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.065,
      delayChildren: 0.15,
    },
  },
};

const tagVariants = {
  hidden: {
    opacity: 0,
    y: 12,
    scale: 0.92,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.35,
      ease: "easeOut" as const,
    },
  },
};

export default function Skills() {
  return (
    <section className="section skills-section" id="skills">
      <div className="section-container">
        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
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
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: index * 0.12 }}
                whileHover={{
                  y: -7,
                  transition: { duration: 0.3 },
                }}
              >
                <div className="skill-card-heading">
                  <motion.div
                    className="highlight-icon"
                    whileHover={{
                      rotate: 8,
                      scale: 1.12,
                    }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <Icon size={23} />
                  </motion.div>

                  <h3>{group.title}</h3>
                </div>

                <motion.div
                  className="skill-tags"
                  variants={tagContainerVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                >
                  {group.skills.map((skill) => (
                    <motion.span
                      className="skill-tag"
                      key={skill}
                      variants={tagVariants}
                      whileHover={{
                        y: -4,
                        scale: 1.06,
                        transition: { duration: 0.2 },
                      }}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </motion.div>
              </motion.div>
            );
          })}
        </div>
        <TechnologyMarquee />
      </div>
    </section>
  );
}
