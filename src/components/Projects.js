import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";

const projects = [
  {
    title: "RentNest",
    subtitle: "Modern Rental Property Platform",
    description:
      "A modern rental platform that helps users discover, explore, and find their ideal rental properties with an intuitive interface and seamless property browsing experience.",
    image: "https://i.ibb.co.com/8HDx5Ky/Screenshot-2026-12-03-131809.png",
    liveLink: "https://rentnest-psi.vercel.app",
    gitHubLink: "https://github.com/armanhossainatunu/RentNest_FrontEnd",
    featured: true,
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "PostgreSQL",
      "Prisma",
    ],
  },
  {
    title: "Digital Life Lessons",
    subtitle: "Personal Growth Platform",
    description:
      "A platform sharing meaningful life lessons and handpicked insights to inspire personal growth and help users discover valuable perspectives.",
    image: "https://i.ibb.co.com/pv6PYZVk/digital.png",
    liveLink: "https://digitalll.netlify.app",
    gitHubLink:
      "https://github.com/armanhossainatunu/Digital-Life-Lessons-cline",
    featured: true,
    technologies: [
      "React",
      "Redux",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
    ],
  },
  {
    title: "FinEase",
    subtitle: "Personal Finance Management",
    description:
      "A modern finance management application that helps users track income, expenses, balance, reports, and transaction history in one place.",
    image: "https://i.ibb.co/4ZjDF4Q4/finease.png",
    liveLink: "https://fineaseappbd.netlify.app",
    gitHubLink: "https://github.com/armanhossainatunu/finEase-client-side",
    technologies: [
      "React",
      "Redux",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
    ],
  },
  {
    title: "Warmpaws Pet Care",
    subtitle: "Pet Care Service Platform",
    description:
      "A pet care service platform focused on helping pet owners explore grooming, wellness, and compassionate care services for their pets.",
    image: "https://i.ibb.co/0yy2RnCN/Screenshot-2026-01-05-131152.png",
    liveLink: "https://warmpaws-pet-care-service.netlify.app",
    gitHubLink: "https://github.com/armanhossainatunu/Warmpaws",
    technologies: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "React",
      "Redux",
      "Tailwind CSS",
    ],
  },
];

const Projects = () => {
  const shouldReduceMotion = useReducedMotion();
  const projectsGridRef = useRef(null);
  const projectsPerPage = 3;
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(projects.length / projectsPerPage);
  const startIndex = (currentPage - 1) * projectsPerPage;
  const visibleProjects = projects.slice(
    startIndex,
    startIndex + projectsPerPage,
  );

  const goToPage = (page) => {
    setCurrentPage(page);
    requestAnimationFrame(() => {
      projectsGridRef.current?.scrollIntoView({
        behavior: shouldReduceMotion ? "auto" : "smooth",
        block: "start",
      });
    });
  };

  const sectionVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.15,
      },
    },
  };

  const fadeUp = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 35,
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
    <section
      id="projects"
      className="relative isolate overflow-hidden py-20 sm:py-24 lg:py-28"
    >
      {/* Background Decoration */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-0 top-20 h-72 w-72 rounded-full bg-primary/10 blur-[120px]" />
        <div className="absolute bottom-10 right-0 h-72 w-72 rounded-full bg-accent-pink/10 blur-[120px]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(99,102,241,0.06),transparent_50%)]" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="mx-auto mb-14 max-w-3xl text-center sm:mb-16"
        >
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            {/* <FaCode /> */}
            My Portfolio
          </span>

          <h2 className="mb-5 text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-4xl md:text-5xl">
            Featured{" "}
            <span className="bg-gradient-to-r from-primary via-accent-pink to-orange-400 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>

          <p className="mx-auto max-w-2xl text-sm leading-7 text-gray-600 dark:text-gray-400 sm:text-base">
            Here are some projects that showcase my development skills,
            problem-solving approach, and passion for building modern web
            applications.
          </p>

          <div className="mx-auto mt-7 h-1 w-20 rounded-full bg-gradient-to-r from-primary to-accent-pink" />
        </motion.div>

        {/* Project Cards */}
        <motion.div
          key={currentPage}
          ref={projectsGridRef}
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid scroll-mt-24 grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3 lg:gap-8"
        >
          {visibleProjects.map((project, index) => (
            <motion.article
              key={project.title}
              variants={fadeUp}
              whileHover={
                shouldReduceMotion
                  ? undefined
                  : {
                      y: -9,
                      transition: { duration: 0.3 },
                    }
              }
              className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200/80 bg-white/80 shadow-lg shadow-gray-200/30 backdrop-blur-xl transition-all duration-300 hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/10 dark:border-white/10 dark:bg-gray-900/70 dark:shadow-black/20"
            >
              {/* Project Image */}
              <div className="relative aspect-[16/10] overflow-hidden bg-gray-100 dark:bg-gray-800">
                <img
                  src={project.image}
                  alt={`${project.title} project preview`}
                  loading="lazy"
                  className="h-full w-full  transition-transform duration-300 group-hover:scale-105"
                />

                {/* Image Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-gray-950/80 via-gray-950/10 to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-90" />

                {/* Project Number */}
                <span className="absolute left-4 top-4 rounded-lg border border-white/20 bg-black/40 px-3 py-1.5 text-xs font-bold tracking-wider text-white backdrop-blur-md">
                  PROJECT 0{startIndex + index + 1}
                </span>

                {/* Hover Actions */}
                <div className="absolute inset-0 flex items-center justify-center gap-3 opacity-0 transition-all duration-300 group-hover:opacity-100">
                  <motion.a
                    href={project.gitHubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${project.title} source code on GitHub`}
                    whileHover={
                      shouldReduceMotion ? undefined : { scale: 1.08 }
                    }
                    whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
                    className="flex h-12 w-12 items-center justify-center rounded-full border border-white/30 bg-white/95 text-gray-900 shadow-xl transition-colors hover:bg-primary hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <FaGithub className="text-xl" />
                  </motion.a>

                  <motion.a
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${project.title} live demo`}
                    whileHover={
                      shouldReduceMotion ? undefined : { scale: 1.08 }
                    }
                    whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
                    className="flex h-12 w-12 items-center justify-center rounded-full border border-white/30 bg-white/95 text-gray-900 shadow-xl transition-colors hover:bg-primary hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <FaExternalLinkAlt className="text-lg" />
                  </motion.a>
                </div>

                {/* Featured Label */}
                {project.featured && (
                  <span className="absolute bottom-4 left-4 rounded-full bg-gradient-to-r from-primary to-accent-pink px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white shadow-lg">
                    Featured Project
                  </span>
                )}
              </div>

              {/* Project Content */}
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <div className="mb-3">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-primary">
                    {project.subtitle}
                  </p>

                  <h3 className="text-xl font-bold text-gray-900 transition-colors duration-300 group-hover:text-primary dark:text-white">
                    {project.title}
                  </h3>
                </div>

                <p className="mb-6 text-sm leading-7 text-gray-600 dark:text-gray-400">
                  {project.description}
                </p>

                {/* Technology Tags */}
                <div className="mb-6 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-gray-200 bg-gray-50 px-2.5 py-1.5 text-[11px] font-medium text-gray-600 transition-colors duration-300 hover:border-primary/30 hover:text-primary dark:border-white/10 dark:bg-white/[0.04] dark:text-gray-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Project Links */}
                <div className="mt-auto flex items-center gap-3 border-t border-gray-200 pt-5 dark:border-white/10">
                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary to-accent-pink px-4 py-3 text-xs font-semibold text-white shadow-md shadow-primary/20 transition-all duration-300 hover:shadow-lg hover:shadow-primary/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                  >
                    Live Preview
                    <FaArrowUpRightFromSquare />
                  </a>

                  <a
                    href={project.gitHubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${project.title} GitHub repository`}
                    className="inline-flex h-11 w-12 items-center justify-center rounded-xl border border-gray-200 text-gray-700 transition-all duration-300 hover:border-primary hover:bg-primary/10 hover:text-primary dark:border-white/10 dark:text-gray-300 dark:hover:border-primary"
                  >
                    <FaGithub className="text-lg" />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>

        {totalPages > 1 && (
          <nav
            aria-label="Projects pagination"
            className="mt-10 flex items-center justify-center gap-2"
          >
            <button
              type="button"
              onClick={() => goToPage(currentPage - 1)}
              disabled={currentPage === 1}
              className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 transition-colors hover:border-primary hover:text-primary disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/15 dark:text-gray-300"
            >
              Previous
            </button>

            {Array.from({ length: totalPages }, (_, index) => index + 1).map(
              (page) => (
                <button
                  key={page}
                  type="button"
                  onClick={() => goToPage(page)}
                  aria-label={`Go to project page ${page}`}
                  aria-current={currentPage === page ? "page" : undefined}
                  className={`h-10 w-10 rounded-lg border text-sm font-semibold transition-colors ${
                    currentPage === page
                      ? "border-primary bg-primary text-white"
                      : "border-gray-300 text-gray-700 hover:border-primary hover:text-primary dark:border-white/15 dark:text-gray-300"
                  }`}
                >
                  {page}
                </button>
              ),
            )}

            <button
              type="button"
              onClick={() => goToPage(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 transition-colors hover:border-primary hover:text-primary disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/15 dark:text-gray-300"
            >
              Next
            </button>
          </nav>
        )}

        {/* More Projects CTA */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="mt-14 text-center"
        >
          <p className="mb-5 text-sm text-gray-500 dark:text-gray-400">
            Want to explore more of my work?
          </p>

          <a
            href="https://github.com/armanhossainatunu"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 rounded-xl border border-gray-300 bg-white/70 px-6 py-3.5 text-sm font-semibold text-gray-800 transition-all duration-300 hover:border-primary hover:bg-primary/5 hover:text-primary dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:border-primary"
          >
            Explore All Projects
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
