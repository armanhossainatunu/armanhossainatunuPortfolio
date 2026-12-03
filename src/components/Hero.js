
import React from "react";
import { motion, useReducedMotion } from "framer-motion";

const Hero = () => {
  const shouldReduceMotion = useReducedMotion();

  // const socialLinks = [
  //   {
  //     href: "https://github.com/armanhossainatunu",
  //     icon: "fab fa-github",
  //     label: "GitHub",
  //     hoverColor: "hover:bg-gray-900",
  //   },
  //   {
  //     href: "https://www.linkedin.com/in/armanhossainatunu",
  //     icon: "fab fa-linkedin-in",
  //     label: "LinkedIn",
  //     hoverColor: "hover:bg-blue-600",
  //   },
  //   {
  //     href: "https://www.instagram.com/armanhossainatunu",
  //     icon: "fab fa-instagram",
  //     label: "Instagram",
  //     hoverColor: "hover:bg-pink-500",
  //   },
  //   {
  //     href: "mailto:armanhossainatunu@gmail.com?subject=Hello%20from%20Portfolio",
  //     icon: "fas fa-envelope",
  //     label: "Email",
  //     hoverColor: "hover:bg-primary",
  //   },
  // ];

  const skills = [
    "React.js",
    "Next.js",
    "TypeScript",
    "Node.js",
    "Express.js",
    "PostgreSQL",
  ];

  const floatingIcons = [
    {
      icon: "fab fa-js",
      color: "text-yellow-400",
      position: "top-5 -left-3 sm:-left-8",
      borderColor: "border-yellow-500/30",
      shadowColor: "shadow-yellow-500/20",
    },
    {
      icon: "fab fa-html5",
      color: "text-orange-500",
      position: "top-0 right-5 sm:right-8",
      borderColor: "border-orange-500/30",
      shadowColor: "shadow-orange-500/20",
    },
    {
      icon: "fab fa-node-js",
      color: "text-green-500",
      position: "bottom-16 -left-4 sm:-left-8",
      borderColor: "border-green-500/30",
      shadowColor: "shadow-green-500/20",
    },
    {
      icon: "fab fa-react",
      color: "text-cyan-400",
      position: "bottom-2 right-5 sm:right-8",
      borderColor: "border-cyan-500/30",
      shadowColor: "shadow-cyan-500/20",
    },
  ];

  const animation = (delay = 0, direction = 30) => ({
    initial: {
      opacity: shouldReduceMotion ? 1 : 0,
      y: shouldReduceMotion ? 0 : direction,
    },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: shouldReduceMotion ? 0 : 0.7,
      delay: shouldReduceMotion ? 0 : delay,
      ease: "easeOut",
    },
  });

  return (
    <main
      id="home"
      className="relative z-10 flex h-[100vh] items-center overflow-hidden pt-20 "
    >
      {/* Background Decorations */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -left-32 h-96 w-96 rounded-full bg-primary/10 blur-[120px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-accent-pink/10 blur-[120px]"
      />

      <div className="mx-auto h-full w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid h-full grid-cols-1 items-center gap-4 lg:grid-cols-2 lg:gap-12">

          {/* LEFT: Hero Content */}
          <motion.div
            {...animation(0.1, 25)}
            className="relative order-1 space-y-3 text-left sm:space-y-4 lg:space-y-5"
          >
            {/* Availability Badge */}
            <motion.div
              {...animation(0.2, 15)}
              className="inline-flex items-center gap-2 rounded-full border border-green-500/20 bg-green-500/10 px-4 py-2"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-60" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-500" />
              </span>

              <span className="text-sm font-medium text-green-600 dark:text-green-400">
                Open to Opportunities
              </span>
            </motion.div>

            {/* Introduction */}
            <div className="space-y-3">
              <motion.p
                {...animation(0.3, 20)}
                className="text-sm font-semibold uppercase tracking-[0.2em] text-primary sm:text-base lg:text-lg"
              >
                Hello, I'm
              </motion.p>

              <motion.h1
                {...animation(0.4, 25)}
                className="text-4xl font-extrabold leading-[1.05] tracking-tight text-gray-900 dark:text-white sm:text-5xl lg:text-5xl xl:text-6xl 2xl:text-7xl"
              >
                Arman Hossain Atunu
                {/* <span className="block">Atunu</span> */}
              </motion.h1>

              <motion.h2
                {...animation(0.5, 20)}
                className="bg-gradient-to-r from-primary via-accent-pink to-orange-400 bg-clip-text text-xl font-bold text-transparent sm:text-2xl lg:text-3xl xl:text-4xl 2xl:text-5xl"
              >
                AI Full-Stack Developer
              </motion.h2>
            </div>

            {/* Description */}
            <motion.p
              {...animation(0.6, 20)}
              className="max-w-xl text-sm leading-6 text-gray-600 dark:text-gray-400 sm:text-base sm:leading-7 lg:text-base"
            >
              I build modern, responsive, and scalable web applications
              using modern technologies. Passionate about clean code,
              performance optimization, and creating meaningful digital
              experiences.
            </motion.p>

            {/* Technology Stack */}
            <motion.div
              {...animation(0.7, 15)}
              className="flex max-w-xl flex-wrap gap-2"
            >
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-lg border border-gray-200 bg-white/70 px-3 py-2 text-xs font-semibold text-gray-700 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:text-primary dark:border-white/10 dark:bg-white/5 dark:text-gray-300 dark:hover:text-primary sm:text-sm"
                >
                  {skill}
                </span>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              {...animation(0.8, 20)}
              className="flex flex-col gap-3 pt-0 sm:flex-row sm:items-center"
            >
              {/* Projects */}
              <motion.a
                href="#projects"
                whileHover={shouldReduceMotion ? {} : { scale: 1.04, y: -3 }}
                whileTap={shouldReduceMotion ? {} : { scale: 0.97 }}
                className="group inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-primary to-accent-pink px-8 py-4 text-sm font-bold text-white shadow-lg shadow-primary/20 transition-shadow hover:shadow-xl hover:shadow-primary/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 sm:text-base"
              >
                View My Projects
                <i className="fas fa-arrow-right transition-transform duration-300 group-hover:translate-x-1" />
              </motion.a>

              {/* Resume */}
              <motion.a
                href="https://drive.google.com/file/d/1cO3Xl_FdVBtyLzJPjbAbqBEYTbzuPmS9/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={shouldReduceMotion ? {} : { scale: 1.04, y: -3 }}
                whileTap={shouldReduceMotion ? {} : { scale: 0.97 }}
                className="inline-flex items-center justify-center gap-3 rounded-full border border-gray-300 bg-white/70 px-8 py-4 text-sm font-bold text-gray-800 transition-all duration-300 hover:border-primary hover:text-primary dark:border-white/20 dark:bg-white/5 dark:text-white dark:hover:border-primary sm:text-base"
              >
                Download Resume
                <i className="fas fa-download text-sm" />
              </motion.a>
            </motion.div>

            {/* Social Links */}
            {/* <motion.div
              {...animation(0.9, 15)}
              className="flex items-center gap-3 pt-2"
            >
              <span className="mr-2 text-sm font-medium text-gray-500 dark:text-gray-400">
                Connect:
              </span>

              {socialLinks.map((link) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  aria-label={link.label}
                  title={link.label}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    link.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  whileHover={
                    shouldReduceMotion ? {} : { y: -4, scale: 1.08 }
                  }
                  whileTap={shouldReduceMotion ? {} : { scale: 0.92 }}
                  className={`flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-700 shadow-sm transition-all duration-300 hover:text-white dark:border-white/10 dark:bg-white/5 dark:text-gray-300 ${link.hoverColor} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary`}
                >
                  <i className={`${link.icon} text-lg`} aria-hidden="true" />
                </motion.a>
              ))}
            </motion.div> */}
          </motion.div>

          {/* RIGHT: Profile Image */}
          <motion.div
            {...animation(0.4, 35)}
            className="relative order-2 flex items-center justify-center py-0 sm:py-2 lg:py-0 hidden lg:block"
          >
            <div className="relative h-[220px] w-[220px] sm:h-[320px] sm:w-[320px] lg:h-[380px] lg:w-[380px] xl:h-[440px] xl:w-[440px] 2xl:h-[480px] 2xl:w-[480px]">

              {/* Glow */}
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-full bg-gradient-to-tr from-primary/30 via-accent-pink/20 to-orange-400/20 blur-3xl"
              />

              {/* Decorative Ring */}
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-full border border-primary/20"
              />

              {/* Profile Image */}
              <div className="profile-glow relative z-10 h-full w-full overflow-hidden rounded-full border-4 border-white bg-gray-100 shadow-2xl dark:border-white/10 dark:bg-gray-900">
                <img
                  src="https://i.ibb.co/pjmWR3dT/Arman-Hossain-Atunu.jpg"
                  alt="Arman Hossain Atunu - AI Full-Stack Developer"
                  className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-105"
                  fetchPriority="high"
                  decoding="async"
                />

                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-gray-950/30 to-transparent"
                />
              </div>

              {/* Floating Technology Icons */}
              {!shouldReduceMotion &&
                floatingIcons.map((item, index) => (
                  <motion.div
                    key={item.icon}
                    className={`absolute z-20 ${item.position}`}
                    animate={{ y: [0, -10, 0] }}
                    transition={{
                      duration: 3 + index * 0.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: index * 0.3,
                    }}
                    aria-hidden="true"
                  >
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-full border bg-gray-950 shadow-xl backdrop-blur-md sm:h-16 sm:w-16 ${item.borderColor} ${item.shadowColor}`}
                    >
                      <i className={`${item.icon} ${item.color} text-2xl sm:text-3xl`} />
                    </div>
                  </motion.div>
                ))}

              {/* Bottom Label */}
              <motion.div
                {...animation(1, 10)}
                className="absolute -bottom-5 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full border border-gray-200 bg-white/90 px-5 py-2.5 shadow-lg backdrop-blur-md dark:border-white/10 dark:bg-gray-900/90"
              >
                <span className="flex items-center gap-2 text-xs font-semibold text-gray-700 dark:text-gray-200 sm:text-sm">
                  <i className="fas fa-code text-primary" />
                  Turning Ideas Into Reality
                </span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </main>
  );
};

export default Hero;
