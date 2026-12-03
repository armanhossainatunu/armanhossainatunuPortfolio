
import React from "react";
import { motion, useReducedMotion } from "framer-motion";

const educationData = [
  {
    degree: "Bachelor of Social Science",
    institution: "New Model Degree College",
    affiliation: "Affiliated with National University",
    field: "Social Science",
    passingYear: "2022",
    icon: "fas fa-graduation-cap",
    level: "Bachelor",
    description: "Undergraduate Degree",
  },
  {
    degree: "Higher Secondary Certificate",
    institution: "Wali Newaz Khan College, Kishoreganj",
    group: "Business Studies",
    passingYear: "2016",
    board: "Dhaka",
    icon: "fas fa-school",
    level: "HSC",
    description: "Higher Secondary Education",
  },
  {
    degree: "Secondary School Certificate",
    institution: "Jia Uddin High School, Bhatgaon, Kishoreganj",
    group: "Business Studies",
    passingYear: "2013",
    board: "Dhaka",
    icon: "fas fa-book-open",
    level: "SSC",
    description: "Secondary Education",
  },
];

const Education = () => {
  const shouldReduceMotion = useReducedMotion();

  const sectionVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.18,
      },
    },
  };

  const cardVariants = {
    hidden: {
      opacity: shouldReduceMotion ? 1 : 0,
      y: shouldReduceMotion ? 0 : 40,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.65,
        ease: "easeOut",
      },
    },
  };

  return (
    <motion.section
      id="education"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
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

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        {/* Section Header */}
        <motion.div
          variants={cardVariants}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2">
            <i className="fas fa-graduation-cap text-primary" />
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
              My Background
            </span>
          </div>

          <h2 className="mb-5 bg-gradient-to-r from-primary via-accent-pink to-orange-400 bg-clip-text pb-2 text-3xl font-extrabold tracking-tight text-transparent sm:text-4xl md:text-5xl">
            Education
          </h2>

          <p className="mx-auto max-w-2xl text-sm leading-7 text-gray-600 dark:text-gray-400 sm:text-base sm:leading-8">
            My academic journey, educational background, and the foundation
            that continues to support my personal and professional growth.
          </p>
        </motion.div>

        {/* Education Timeline */}
        <motion.div
          variants={sectionVariants}
          className="relative mx-auto max-w-4xl"
        >
          {/* Timeline Line */}
          <div
            aria-hidden="true"
            className="absolute bottom-10 left-[23px] top-10 w-0.5 bg-gradient-to-b from-primary via-accent-pink to-orange-400 opacity-30 sm:left-[31px]"
          />

          <div className="space-y-7 sm:space-y-9">
            {educationData.map((edu, index) => (
              <motion.article
                key={edu.level}
                variants={cardVariants}
                whileHover={
                  shouldReduceMotion
                    ? {}
                    : {
                        y: -5,
                        transition: { duration: 0.25 },
                      }
                }
                className="group relative flex gap-4 sm:gap-6"
              >
                {/* Timeline Icon */}
                <div className="relative z-10 flex shrink-0 items-start pt-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border-4 border-white bg-gradient-to-br from-primary to-accent-pink text-white shadow-lg shadow-primary/20 transition-transform duration-300 group-hover:scale-110 dark:border-gray-950 sm:h-16 sm:w-16">
                    <i className={`${edu.icon} text-lg sm:text-2xl`} />
                  </div>
                </div>

                {/* Education Card */}
                <div className="relative min-w-0 flex-1 overflow-hidden rounded-2xl border border-gray-200 bg-white/75 p-5 shadow-sm backdrop-blur-md transition-all duration-300 group-hover:border-primary/40 group-hover:shadow-xl group-hover:shadow-primary/10 dark:border-white/10 dark:bg-white/5 sm:p-7">

                  {/* Top Accent */}
                  <div className="absolute left-0 top-0 h-1 w-0 bg-gradient-to-r from-primary to-accent-pink transition-all duration-500 group-hover:w-full" />

                  {/* Card Header */}
                  <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                    <span className="rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary">
                      {edu.level}
                    </span>

                    <span className="inline-flex items-center gap-2 rounded-full bg-gray-100 px-3 py-1.5 text-xs font-bold text-gray-700 dark:bg-white/10 dark:text-gray-300 sm:text-sm">
                      <i className="fas fa-calendar-alt text-primary" />
                      {edu.passingYear}
                    </span>
                  </div>

                  {/* Degree */}
                  <h3 className="mb-3 text-lg font-bold leading-snug text-gray-900 transition-colors duration-300 group-hover:text-primary dark:text-white sm:text-xl md:text-2xl">
                    {edu.degree}
                  </h3>

                  {/* Institution */}
                  <div className="mb-4 flex items-start gap-3">
                    <i className="fas fa-university mt-1 text-primary" />

                    <div>
                      <p className="text-sm font-semibold leading-6 text-gray-700 dark:text-gray-300 sm:text-base">
                        {edu.institution}
                      </p>

                      {edu.affiliation && (
                        <p className="mt-1 text-xs text-gray-500 dark:text-gray-400 sm:text-sm">
                          {edu.affiliation}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Education Details */}
                  <div className="flex flex-wrap gap-2">
                    {edu.field && (
                      <span className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-xs text-gray-600 dark:border-white/10 dark:bg-white/5 dark:text-gray-400">
                        <i className="fas fa-book-open text-primary" />
                        {edu.field}
                      </span>
                    )}

                    {edu.group && (
                      <span className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-xs text-gray-600 dark:border-white/10 dark:bg-white/5 dark:text-gray-400">
                        <i className="fas fa-users text-primary" />
                        {edu.group}
                      </span>
                    )}

                    {edu.board && (
                      <span className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-xs text-gray-600 dark:border-white/10 dark:bg-white/5 dark:text-gray-400">
                        <i className="fas fa-certificate text-primary" />
                        {edu.board} Board
                      </span>
                    )}
                  </div>

                  {/* Bottom Description */}
                  <div className="mt-5 border-t border-gray-200 pt-4 dark:border-white/10">
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      <i className="fas fa-check-circle mr-2 text-green-500" />
                      {edu.description}
                    </p>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </motion.div>

        {/* Bottom Message */}
        <motion.div
          variants={cardVariants}
          className="mt-14 text-center"
        >
          <p className="text-sm text-gray-500 dark:text-gray-400">
            <i className="fas fa-lightbulb mr-2 text-primary" />
            Learning never stops. Every experience is an opportunity to grow.
          </p>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Education;
