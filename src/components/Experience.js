
import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  FaBriefcase,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaLaptopCode,
  FaCheckCircle,
  FaExternalLinkAlt,
  FaCode,
  FaBuilding,
} from "react-icons/fa";

const Experience = () => {
  const shouldReduceMotion = useReducedMotion();

  const responsibilities = [
    "Develop responsive and user-friendly web interfaces using React.js, JavaScript/TypeScript, HTML5, and CSS3.",
    "Build reusable and maintainable React components for scalable applications.",
    "Integrate frontend applications with RESTful APIs.",
    "Collaborate with product managers, UI/UX designers, and backend developers.",
    "Optimize application performance and cross-browser compatibility.",
    "Maintain clean, readable, and reusable code following best practices.",
    "Debug and resolve frontend issues to improve user experience.",
    "Participate in Git-based development workflows and code reviews.",
    "Create responsive layouts for desktop, tablet, and mobile devices.",
  ];

  const technologies = [
    "React.js",
    "JavaScript",
    "TypeScript",
    "HTML5",
    "CSS3",
    "REST API",
    "Git",
    "GitHub",
    "Responsive Design",
  ];

  const details = [
    {
      icon: FaCalendarAlt,
      label: "Duration",
      value: "April 2026 – Present",
    },
    {
      icon: FaMapMarkerAlt,
      label: "Work Location",
      value: "Remote",
    },
    {
      icon: FaLaptopCode,
      label: "Work Schedule",
      value: "20 Hours / Week",
    },
    {
      icon: FaBuilding,
      label: "Employment",
      value: "Internship",
    },
  ];

  const fadeUp = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.6,
        ease: "easeOut",
      },
    },
  };

  return (
    <section
      id="experience"
      className="relative z-10 overflow-hidden border-y border-gray-200 bg-white/40 py-20 backdrop-blur-sm dark:border-white/5 dark:bg-white/5 sm:py-24"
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

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">

        {/* Section Heading */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
          className="mb-14 text-center"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2">
            <FaBriefcase className="text-primary" />
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
              My Journey
            </span>
          </div>

          <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-4xl md:text-5xl">
            Work{" "}
            <span className="bg-gradient-to-r from-primary via-accent-pink to-orange-400 bg-clip-text text-transparent">
              Experience
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-gray-600 dark:text-gray-400 sm:text-base">
            My professional journey, practical experience, and continuous
            growth as a software developer.
          </p>
        </motion.div>

        {/* Experience Card */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={fadeUp}
          className="group relative rounded-3xl border border-gray-200 bg-white/80 p-5 shadow-xl shadow-gray-200/30 transition-all duration-500 hover:border-primary/30 hover:shadow-primary/10 dark:border-white/10 dark:bg-gray-900/70 dark:shadow-black/10 sm:p-8 md:p-10"
        >
          {/* Top Gradient Line */}
          <div className="absolute left-0 top-0 h-1 w-full rounded-t-3xl bg-gradient-to-r from-primary via-accent-pink to-orange-400" />

          {/* Experience Header */}
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start">

         {/* Company Logo */}
<a
  href="https://www.evu.com/"
  target="_blank"
  rel="noopener noreferrer"
  aria-label="Visit EVU Inc. website"
  className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-gray-200 bg-white p-2 shadow-lg transition-transform duration-300 hover:scale-105 dark:border-white/10"
>
  <img
    src="https://i.ibb.co.com/G3dw0Qbx/evuresidential-logo.jpg"
    alt="EVU Inc. Company Logo"
    className="h-full w-full object-contain"
    loading="lazy"
  />
</a>

            {/* Job Information */}
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-3">
                <h3 className="text-xl font-extrabold text-gray-900 dark:text-white sm:text-2xl">
                  Frontend Engineer Intern
                </h3>

                <span className="inline-flex items-center gap-2 rounded-full border border-green-500/20 bg-green-500/10 px-3 py-1 text-xs font-semibold text-green-600 dark:text-green-400">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
                  Currently Working
                </span>
              </div>

              <a
                href="https://www.evu.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-2 text-lg font-bold text-primary transition-colors hover:text-accent-pink"
              >
                EVU Inc.
                <FaExternalLinkAlt className="text-xs" />
              </a>

              <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                Frontend Engineering Internship
              </p>
            </div>
          </div>

          {/* Job Details */}
          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {details.map((detail) => {
              const Icon = detail.icon;

              return (
                <div
                  key={detail.label}
                  className="flex items-start gap-3 rounded-xl border border-gray-200 bg-gray-50/80 p-4 dark:border-white/10 dark:bg-white/5"
                >
                  <Icon className="mt-1 shrink-0 text-primary" />

                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {detail.label}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-gray-800 dark:text-gray-200">
                      {detail.value}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Responsibilities */}
          <div className="mt-10">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <FaCode />
              </div>

              <div>
                <h4 className="text-lg font-bold text-gray-900 dark:text-white">
                  Key Responsibilities
                </h4>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Areas of work and contribution
                </p>
              </div>
            </div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
              variants={{
                hidden: {},
                visible: {
                  transition: {
                    staggerChildren: shouldReduceMotion ? 0 : 0.08,
                  },
                },
              }}
              className="grid grid-cols-1 gap-4 md:grid-cols-2"
            >
              {responsibilities.map((item, index) => (
                <motion.div
                  key={index}
                  variants={{
                    hidden: {
                      opacity: 0,
                      x: shouldReduceMotion ? 0 : -15,
                    },
                    visible: {
                      opacity: 1,
                      x: 0,
                      transition: { duration: shouldReduceMotion ? 0 : 0.4 },
                    },
                  }}
                  className="flex items-start gap-3"
                >
                  <FaCheckCircle className="mt-1 shrink-0 text-green-500" />

                  <p className="text-sm leading-6 text-gray-600 dark:text-gray-400">
                    {item}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Technologies */}
          <div className="mt-10 border-t border-gray-200 pt-8 dark:border-white/10">
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <FaLaptopCode />
              </div>

              <div>
                <h4 className="text-lg font-bold text-gray-900 dark:text-white">
                  Technologies & Tools
                </h4>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Tech stack used in development
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-gray-200 bg-gray-50 px-4 py-2 text-xs font-semibold text-gray-700 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:bg-primary/10 hover:text-primary dark:border-white/10 dark:bg-white/5 dark:text-gray-300 dark:hover:text-primary sm:text-sm"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
