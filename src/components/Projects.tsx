
import { motion } from "motion/react";
import {
  ArrowUpRight,
  ExternalLink,
  FolderCode,
  Lightbulb,
  GitBranch,
} from "lucide-react";

const projects = [
  {
    number: "01",
    category: "EDUCATION · WEB DEVELOPMENT",
    title: "ITTS",
    description:
      "A digital learning platform for IT Teaching & Solutions, supporting student registration, course information and access to learning materials.",
    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "Vercel",
    ],
    link: "https://itts-website.vercel.app/",
    linkLabel: "Visit Website",
  },
  {
    number: "02",
    category: "EDUCATION · LMS",
    status: "Currently in Development",
    title: "CSC LMS",
    description:
      "An ongoing Learning Management System project focused on creating a structured digital learning environment with dedicated portals and learning resources.",
    technologies: [
      "React",
      "TypeScript",
      "Web Development",
    ],
    link: "",
    linkLabel: "",
  },
  {
    number: "03",
    category: "UNIVERSITY ASSESSMENT · COMPUTER SCIENCE",
    status: "Academic DSA Project",
    title: "Postal Service Management System",
    description:
  "A Java-based academic project exploring Data Structures and Algorithms through a real-world postal management scenario.",

highlights: [
  "Linked List, Stack & Queue",
  "BST, AVL Tree & Hash Table",
  "Graphs, BFS, DFS & Sorting",
],
    technologies: [
      "Java",
      "Data Structures",
      "Algorithms",
      "OOP",
      "BFS / DFS",
    ],
    link: "https://github.com/yusairmuzni/Postal-Service-managment-System",
    linkLabel: "View Source Code",
    isFeatured: true,
  },
  {
    number: "04",
    category: "PERSONAL · WEB DEVELOPMENT",
    title: "Personal Portfolio",
    description:
      "A personal portfolio website designed to showcase my academic background, technical skills, professional experience and development projects.",
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "CSS",
      "Motion",
    ],
    link: "",
    linkLabel: "",
  },
  {
    number: "05",
    category: "LET'S COLLABORATE",
    title: "Have a Project in Mind?",
    description:
      "Have an idea you'd like to bring to life? Let's collaborate and turn your vision into a practical digital solution through creativity and technology.",
    technologies: [
      "Web Development",
      "Digital Solutions",
      "Creative Collaboration",
    ],
    link: "#contact",
    linkLabel: "Let's Build Together",
    isCollaboration: true,
  },
];

export default function Projects() {
  return (
    <section className="section projects-section" id="projects">
      <div className="section-container">
        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-eyebrow">MY RECENT WORK</span>

          <h2>
            Featured <span>Projects</span>
          </h2>

          <p>
            A selection of projects, ongoing work and opportunities
            to create something meaningful.
          </p>
        </motion.div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.article
              className={`project-card ${
                project.isCollaboration ? "project-cta-card" : ""
              } ${
                project.isFeatured ? "project-featured-card" : ""
              }`}
              key={project.number}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.12,
              }}
              whileHover={{
                y: -8,
                scale: 1.015,
                transition: {
                  type: "spring",
                  stiffness: 250,
                  damping: 18,
                },
              }}
            >
              <div className="project-top">
                <div className="project-icon">
                  {project.isCollaboration ? (
                    <Lightbulb size={25} />
                  ) : project.isFeatured ? (
                    <GitBranch size={25} />
                  ) : (
                    <FolderCode size={25} />
                  )}
                </div>

                <span className="project-number">
                  {project.number}
                </span>
              </div>

              <span className="project-category">
                {project.category}
              </span>

              <h3>{project.title}</h3>

              {project.status && (
                <span className="project-status">
                  {project.status}
                </span>
              )}

              <p className="project-description">
                {project.description}
              </p>
{project.highlights && (
  <div className="project-highlights">
    {project.highlights.map((highlight) => (
      <span key={highlight}>{highlight}</span>
    ))}
  </div>
)}
              <div className="project-technologies">
                {project.technologies.map((technology) => (
                  <span key={technology}>
                    {technology}
                  </span>
                ))}
              </div>

              {project.link && (
                <a
                  className="project-link"
                  href={project.link}
                  target={
                    project.link.startsWith("http")
                      ? "_blank"
                      : undefined
                  }
                  rel={
                    project.link.startsWith("http")
                      ? "noreferrer"
                      : undefined
                  }
                >
                  {project.linkLabel}

                  {project.link.startsWith("http") ? (
                    <ExternalLink size={16} />
                  ) : (
                    <ArrowUpRight size={16} />
                  )}
                </a>
              )}

              {!project.link && (
                <span className="project-private-note">
                  Project showcase
                  <ArrowUpRight size={16} />
                </span>
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
