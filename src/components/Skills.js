
import React from "react";
import { motion } from "framer-motion";
import {
  fadeInUp,
  staggerContainer,
  cardVariants,
} from "../utils/animations";

const Skills = () => {
  const skillCategories = [
    {
      title: "Frontend Development",
      icon: "fab fa-html5",
      iconColor: "text-orange-500",
      bgColor: "bg-orange-500/10",
      skills: ["HTML5", "CSS3", "JavaScript (ES6+)", "TypeScript"],
    },
    {
      title: "Frontend Frameworks",
      icon: "fab fa-react",
      iconColor: "text-cyan-500",
      bgColor: "bg-cyan-500/10",
      skills: ["React.js", "Next.js", "React Router"],
    },
    {
      title: "Backend Development",
      icon: "fab fa-node-js",
      iconColor: "text-green-500",
      bgColor: "bg-green-500/10",
      skills: ["Node.js", "Express.js", "Prisma", "Zod"],
    },
    {
      title: "Styling & UI",
      icon: "fab fa-css3-alt",
      iconColor: "text-blue-500",
      bgColor: "bg-blue-500/10",
      skills: ["Tailwind CSS", "DaisyUI", "shadcn/ui"],
    },
    {
      title: "Databases & Storage",
      icon: "fas fa-database",
      iconColor: "text-emerald-500",
      bgColor: "bg-emerald-500/10",
      skills: ["MongoDB", "PostgreSQL", "Redis"],
    },
    {
      title: "Authentication & Security",
      icon: "fas fa-shield-alt",
      iconColor: "text-yellow-500",
      bgColor: "bg-yellow-500/10",
      skills: ["JWT", "Firebase Auth", "bcrypt.js", "CORS"],
    },
    {
      title: "API Development",
      icon: "fas fa-network-wired",
      iconColor: "text-indigo-500",
      bgColor: "bg-indigo-500/10",
      skills: ["RESTful APIs", "Middleware", "Axios"],
    },
    {
      title: "UI & Animations",
      icon: "fas fa-wand-magic-sparkles",
      iconColor: "text-purple-500",
      bgColor: "bg-purple-500/10",
      skills: [
        "Framer Motion",
        "AOS",
        "React Icons",
        "React Hook Form",
        "Toastify",
        "SweetAlert2",
      ],
    },
    {
      title: "Development Tools",
      icon: "fas fa-laptop-code",
      iconColor: "text-gray-600 dark:text-gray-300",
      bgColor: "bg-gray-500/10",
      skills: [
        "Git & GitHub",
        "VS Code",
        "Postman",
        "Chrome DevTools",
        "ESLint",
        "Prettier",
        "npm",
      ],
    },
    {
      title: "Deployment & Hosting",
      icon: "fas fa-cloud-upload-alt",
      iconColor: "text-pink-500",
      bgColor: "bg-pink-500/10",
      skills: ["Vercel", "Netlify"],
    },
    {
      title: "Server & Configuration",
      icon: "fas fa-server",
      iconColor: "text-slate-500",
      bgColor: "bg-slate-500/10",
      skills: ["dotenv", "Environment Variables"],
    },
    {
      title: "AI & Integrations",
      icon: "fas fa-brain",
      iconColor: "text-violet-500",
      bgColor: "bg-violet-500/10",
      skills: ["OpenRouter", "LLM API Integration"],
    },
  ];

  return (
    <motion.section
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, amount: 0.15 }}
      className="relative overflow-hidden py-20 sm:py-24"
      id="skills"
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
          variants={fadeInUp}
          className="mx-auto mb-14 max-w-3xl text-center sm:mb-16"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2">
            <i className="fas fa-code text-primary" />
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
              My Expertise
            </span>
          </div>

          <h2 className="mb-5 bg-gradient-to-r from-primary via-accent-pink to-orange-400 bg-clip-text pb-2 text-3xl font-extrabold tracking-tight text-transparent sm:text-4xl md:text-5xl">
            Technical Skills
          </h2>

          <p className="mx-auto max-w-2xl text-sm leading-7 text-gray-600 dark:text-gray-400 sm:text-base sm:leading-8">
            Technologies, frameworks, and tools I use to build modern,
            responsive, scalable, and performance-focused web applications.
          </p>
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          variants={staggerContainer}
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          {skillCategories.map((category) => (
            <motion.article
              key={category.title}
              variants={cardVariants}
              whileHover={{
                y: -7,
                transition: { duration: 0.25 },
              }}
              className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white/70 p-6 shadow-sm backdrop-blur-md transition-all duration-300 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/10 dark:border-white/10 dark:bg-white/5"
            >
              {/* Card Glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-primary/5 blur-3xl transition-all duration-500 group-hover:bg-primary/15"
              />

              {/* Category Header */}
              <div className="relative mb-5 flex items-center gap-4">
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${category.bgColor} transition-transform duration-300 group-hover:scale-110`}
                >
                  <i
                    className={`${category.icon} ${category.iconColor} text-2xl`}
                    aria-hidden="true"
                  />
                </div>

                <div>
                  <h3 className="text-base font-bold text-gray-900 dark:text-white">
                    {category.title}
                  </h3>

                  <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                    {category.skills.length} Technologies
                  </p>
                </div>
              </div>

              {/* Skill Tags */}
              <div className="relative flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-gray-200 bg-gray-100/80 px-3 py-2 text-xs font-medium text-gray-700 transition-all duration-300 hover:border-primary/40 hover:bg-primary/10 hover:text-primary dark:border-white/10 dark:bg-white/5 dark:text-gray-300 dark:hover:text-primary"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              {/* Bottom Accent */}
              <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-gradient-to-r from-primary to-accent-pink transition-all duration-500 group-hover:w-full" />
            </motion.article>
          ))}
        </motion.div>

        {/* Bottom Note */}
        <motion.div
          variants={fadeInUp}
          className="mt-12 text-center"
        >
          <p className="text-sm text-gray-500 dark:text-gray-400">
            <i className="fas fa-lightbulb mr-2 text-primary" />
            Always learning, improving, and exploring new technologies.
          </p>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Skills;
