
import React from "react";
import { motion } from "framer-motion";
import {
  fadeInLeft,
  fadeInRight,
  staggerContainer,
  staggerItem,
} from "../utils/animations";

const About = () => {
  const technologies = [
    "JavaScript (ES6+)",
    "React.js",
    "Next.js",
    "TypeScript",
    "Node.js",
    "Express.js",
    "Tailwind CSS",
    "MongoDB",
    "PostgreSQL",
    "Prisma",
  ];

  const highlights = [
    {
      icon: "fas fa-code",
      title: "Clean Code",
      description: "Writing maintainable and reusable code.",
    },
    {
      icon: "fas fa-laptop-code",
      title: "Responsive Design",
      description: "Building seamless experiences across devices.",
    },
    {
      icon: "fas fa-rocket",
      title: "Performance",
      description: "Creating fast and optimized applications.",
    },
  ];

  return (
    <motion.section
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, amount: 0.2 }}
      className="relative z-10 overflow-hidden border-y border-gray-200 bg-white/40 py-20 backdrop-blur-sm dark:border-white/5 dark:bg-white/5 sm:py-24"
      id="about"
    >
      {/* Background Decorations */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-primary/10 blur-[120px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 bottom-10 h-80 w-80 rounded-full bg-accent-pink/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-20">

          {/* LEFT: Profile Image */}
          <motion.div
            variants={fadeInLeft}
            className="group relative mx-auto w-full max-w-md"
          >
            {/* Image Glow */}
            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-r from-primary to-accent-pink opacity-20 blur-2xl transition-opacity duration-500 group-hover:opacity-40" />

            {/* Image Container */}
            <div className="relative overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-2xl transition-all duration-500 group-hover:-translate-y-2 dark:border-white/10 dark:bg-gray-900">
              <img
                src="https://i.ibb.co.com/Z6sMKPJp/armanhossainatunu.jpg"
                alt="Arman Hossain Atunu"
                loading="lazy"
                decoding="async"
                className="aspect-[4/5] w-full object-cover object-top grayscale transition-all duration-700 group-hover:grayscale-0"
              />

              {/* Image Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-gray-950/80 via-transparent to-transparent" />

              {/* Image Bottom Content */}
              {/* <div className="absolute bottom-0 left-0 w-full p-6 sm:p-8">
                <p className="text-sm font-medium text-white/70">
                  Hello, I'm
                </p>

                <h3 className="mt-1 text-2xl font-bold text-white sm:text-3xl">
                  Arman Hossain Atunu
                </h3>

                <p className="mt-2 text-sm font-medium text-primary">
                  AI Full-Stack Developer
                </p>
              </div> */}
            </div>

            {/* Floating Experience Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="absolute -bottom-6 -right-3 rounded-2xl border border-gray-200 bg-white/95 p-4 shadow-xl backdrop-blur-md dark:border-white/10 dark:bg-gray-900/95 sm:-right-6 sm:p-5"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <i className="fas fa-laptop-code text-xl" />
                </div>

                <div>
                  <p className="text-sm font-bold text-gray-900 dark:text-white">
                    Full-Stack
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Web Development
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* RIGHT: About Content */}
          <motion.div
            variants={fadeInRight}
            className="relative"
          >
            {/* Section Label */}
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-primary" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
                About Me
              </span>
            </div>

            {/* Heading */}
            <h2 className="mb-6 text-3xl font-extrabold leading-tight tracking-tight text-gray-900 dark:text-white sm:text-4xl md:text-5xl">
              A Passionate{" "}
              <span className="bg-gradient-to-r from-primary via-accent-pink to-orange-400 bg-clip-text text-transparent">
                Problem Solver
              </span>{" "}
              & Creator.
            </h2>

            {/* Description */}
            <div className="space-y-5 text-sm leading-7 text-gray-600 dark:text-gray-400 sm:text-base sm:leading-8">
              <p>
                Hi! I'm Arman Hossain Atunu, an AI Full-Stack Developer
                with a background in Front-End Development. My programming
                journey started with curiosity when I began customizing a
                Tumblr theme. Experimenting with HTML and CSS inspired me
                to explore the world of web development.
              </p>

              <p>
                Since then, I've been continuously learning and building
                projects using JavaScript, React.js, Next.js, Node.js,
                Express.js, and modern database technologies. I enjoy
                transforming ideas into responsive, scalable, and
                user-friendly web applications.
              </p>

              <p>
                I believe in clean code, continuous learning, and
                performance-focused development. My goal is to grow as a
                software engineer while building meaningful digital
                experiences.
              </p>
            </div>

            {/* Highlights */}
            <motion.div
              variants={staggerContainer}
              className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3"
            >
              {highlights.map((item) => (
                <motion.div
                  key={item.title}
                  variants={staggerItem}
                  whileHover={{ y: -5 }}
                  className="rounded-xl border border-gray-200 bg-white/70 p-4 transition-colors hover:border-primary/40 dark:border-white/10 dark:bg-white/5"
                >
                  <i className={`${item.icon} mb-3 text-xl text-primary`} />

                  <h4 className="mb-1 text-sm font-bold text-gray-900 dark:text-white">
                    {item.title}
                  </h4>

                  <p className="text-xs leading-5 text-gray-500 dark:text-gray-400">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </motion.div>

            {/* Technologies */}
            <div className="mt-9">
              <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-gray-900 dark:text-white">
                Technologies I Work With
              </h3>

              <motion.ul
                variants={staggerContainer}
                className="grid grid-cols-2 gap-3 sm:grid-cols-2"
              >
                {technologies.map((tech) => (
                  <motion.li
                    key={tech}
                    variants={staggerItem}
                    whileHover={{ x: 5 }}
                    className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400"
                  >
                    <i className="fas fa-chevron-right text-xs text-primary" />
                    <span>{tech}</span>
                  </motion.li>
                ))}
              </motion.ul>
            </div>

            {/* Contact CTA */}
            <motion.div
              variants={staggerItem}
              className="mt-9"
            >
              <a
                href="#contact"
                className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-primary to-accent-pink px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-primary/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                Let's Work Together
                <i className="fas fa-arrow-right transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default About;
