
import { motion, useReducedMotion } from "motion/react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import profileImage from "../images/profile.webp";

const textVariants = {
  hidden: {
    opacity: 0,
    y: 25,
  },
  visible: {
    opacity: 1,
    y: 0,
  },
};

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="hero-section" id="home">
      <div className="hero-container">

        {/* HERO TEXT */}
        <motion.div
          className="hero-content"
          initial={shouldReduceMotion ? false : "hidden"}
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.13,
                delayChildren: 0.15,
              },
            },
          }}
        >
          <motion.div
            className="availability"
            variants={textVariants}
            transition={{ duration: 0.6 }}
          >
            <span className="availability-dot" />
            DATA SCIENCE UNDERGRADUATE
          </motion.div>

          <motion.p
            className="hero-greeting"
            variants={textVariants}
            transition={{ duration: 0.6 }}
          >
            Hello, I'm
          </motion.p>

          <motion.h1
            variants={textVariants}
            transition={{ duration: 0.7 }}
          >
            Yusair <span>Ahmed.</span>
          </motion.h1>

          <motion.h2
            variants={textVariants}
            transition={{ duration: 0.7 }}
          >
            Data Science Undergraduate
            <span> • </span>
            AI Enthusiast
            <span> • </span>
            Software Developer
          </motion.h2>

          <motion.p
            className="hero-description"
            variants={textVariants}
            transition={{ duration: 0.7 }}
          >
            Exploring the intersection of Artificial Intelligence, Data
            Science and Software Development. Building practical digital
            solutions and continuously learning new technologies.
          </motion.p>

          {/* BUTTONS */}
          <motion.div
            className="hero-actions"
            variants={textVariants}
            transition={{ duration: 0.7 }}
          >
            <motion.a
              href="#projects"
              className="button-primary"
              whileHover={shouldReduceMotion ? {} : {
                y: -4,
                scale: 1.03,
              }}
              whileTap={{ scale: 0.97 }}
            >
              Explore My Work <ArrowUpRight size={18} />
            </motion.a>

            <motion.a
              href="#contact"
              className="button-secondary"
              whileHover={shouldReduceMotion ? {} : {
                y: -4,
                scale: 1.03,
              }}
              whileTap={{ scale: 0.97 }}
            >
              Get In Touch
            </motion.a>
          </motion.div>

          <motion.div
            className="hero-socials"
            variants={textVariants}
            transition={{ duration: 0.7 }}
          >
            <span>Based in Sri Lanka</span>
            <span className="social-divider" />
            <span>Open to opportunities</span>
          </motion.div>
        </motion.div>

        {/* PROFILE IMAGE */}
        <motion.div
          className="hero-visual"
          initial={shouldReduceMotion ? false : {
            opacity: 0,
            scale: 0.9,
            x: 35,
          }}
          animate={{
            opacity: 1,
            scale: 1,
            x: 0,
          }}
          transition={{
            duration: 0.9,
            delay: 0.3,
            ease: "easeOut",
          }}
        >
          <motion.div
            className="hero-image-frame"
            animate={shouldReduceMotion ? {} : {
              y: [0, -9, 0],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            whileHover={shouldReduceMotion ? {} : {
              scale: 1.025,
            }}
          >
            <img
              src={profileImage}
              alt="Yusair Ahmed"
              className="hero-profile-image"
            />
          </motion.div>

          <motion.div
            className="floating-label"
            animate={shouldReduceMotion ? {} : {
              y: [0, -6, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.5,
            }}
          >
            <span className="floating-label-dot" />
            Learning · Building · Growing
          </motion.div>
        </motion.div>
      </div>

      {/* SCROLL INDICATOR */}
      <motion.a
        className="scroll-indicator"
        href="#about"
        initial={shouldReduceMotion ? false : {
          opacity: 0,
        }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
      >
        <ArrowDown size={16} />
        <span>SCROLL TO EXPLORE</span>
      </motion.a>
    </section>
  );
}
