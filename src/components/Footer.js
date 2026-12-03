
import { motion, useReducedMotion } from "framer-motion";
import {
  FaGithub,
  FaLinkedinIn,
  FaInstagram,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaArrowRight,
  FaHeart,
  FaCode,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const shouldReduceMotion = useReducedMotion();

  const socialLinks = [
    {
      href: "https://github.com/armanhossainatunu",
      icon: FaGithub,
      label: "GitHub",
      color: "hover:text-white hover:bg-white/10",
    },
    {
      href: "https://www.linkedin.com/in/armanhossainatunu",
      icon: FaLinkedinIn,
      label: "LinkedIn",
      color: "hover:text-blue-400 hover:bg-blue-400/10",
    },
    {
      href: "https://www.instagram.com/armanhossainatunu",
      icon: FaInstagram,
      label: "Instagram",
      color: "hover:text-pink-400 hover:bg-pink-400/10",
    },
    {
      href: "https://x.com/arman_atunu",
      icon: FaXTwitter,
      label: "X (Twitter)",
      color: "hover:text-white hover:bg-white/10",
    },
  ];

  const quickLinks = [
    { href: "#home", label: "Home" },
    { href: "#about", label: "About Me" },
    { href: "#education", label: "Education" },
    { href: "#skills", label: "Skills" },
    { href: "#projects", label: "Projects" },
    { href: "#contact", label: "Contact" },
  ];

  const contactInfo = [
    {
      icon: FaEnvelope,
      text: "armanhossainatunu@gmail.com",
      href: "mailto:armanhossainatunu@gmail.com",
    },
    {
      icon: FaPhone,
      text: "+880 1820 086865",
      href: "tel:+8801820086865",
    },
    {
      icon: FaMapMarkerAlt,
      text: "Dhaka, Bangladesh",
      href: null,
    },
  ];

  const fadeUp = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 25,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.6,
        ease: "easeOut",
      },
    },
  };

  const stagger = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.12,
      },
    },
  };

  return (
    <footer className="relative isolate overflow-hidden bg-gray-950 text-white">
      {/* Background Effects */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(99,102,241,0.12),transparent_35%),radial-gradient(circle_at_85%_80%,rgba(236,72,153,0.10),transparent_35%)]" />

        <div className="absolute left-1/2 top-0 h-px w-3/4 -translate-x-1/2 bg-gradient-to-r from-transparent via-primary/70 to-transparent" />

        <div className="absolute -left-32 top-20 h-72 w-72 rounded-full bg-primary/10 blur-[100px]" />
        <div className="absolute -right-32 bottom-0 h-72 w-72 rounded-full bg-accent-pink/10 blur-[100px]" />
      </div>

      {/* Main Footer */}
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10"
        >
          {/* Brand */}
          <motion.div variants={fadeUp} className="lg:col-span-1">
            <a
              href="#home"
              aria-label="Back to homepage"
              className="inline-flex items-center gap-2 text-2xl font-extrabold tracking-tight"
            >
              <span className="bg-gradient-to-r from-primary to-accent-pink bg-clip-text text-transparent">
                &lt;/AHA&gt;
              </span>
              <span className="text-white">Atunu</span>
            </a>

            <p className="mt-5 max-w-xs text-sm leading-7 text-gray-400">
              Building modern, scalable and user-friendly web applications
              with clean code, creative thinking and a passion for technology.
            </p>

            <div className="mt-7 flex items-center gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    whileHover={
                      shouldReduceMotion
                        ? undefined
                        : { y: -5, scale: 1.08 }
                    }
                    whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
                    className={`flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-gray-400 transition-colors duration-300 ${social.color} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary`}
                  >
                    <Icon className="text-lg" />
                  </motion.a>
                );
              })}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={fadeUp}>
            <h3 className="mb-6 text-base font-bold text-white">
              Quick Links
            </h3>

            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-sm text-gray-400 transition-colors duration-300 hover:text-primary focus-visible:outline-none focus-visible:text-primary"
                  >
                    <FaArrowRight className="text-[10px] opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100" />
                    <span className="transition-transform duration-300 group-hover:translate-x-1">
                      {link.label}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div variants={fadeUp}>
            <h3 className="mb-6 text-base font-bold text-white">
              Contact Information
            </h3>

            <ul className="space-y-5">
              {contactInfo.map((contact) => {
                const Icon = contact.icon;

                return (
                  <li key={contact.text} className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-primary">
                      <Icon className="text-sm" />
                    </span>

                    {contact.href ? (
                      <a
                        href={contact.href}
                        className="break-all pt-1.5 text-sm leading-6 text-gray-400 transition-colors hover:text-primary"
                      >
                        {contact.text}
                      </a>
                    ) : (
                      <span className="pt-1.5 text-sm leading-6 text-gray-400">
                        {contact.text}
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
          </motion.div>

          {/* CTA */}
          <motion.div variants={fadeUp}>
            <h3 className="mb-6 text-base font-bold text-white">
              Let's Work Together
            </h3>

            <p className="text-sm leading-7 text-gray-400">
              Have a project in mind or looking for a developer? Let's connect
              and build something meaningful together.
            </p>

            <motion.a
              href="#contact"
              whileHover={shouldReduceMotion ? undefined : { scale: 1.03 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
              className="group mt-7 inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-primary to-accent-pink px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-primary/20 transition-shadow duration-300 hover:shadow-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-gray-950"
            >
              Get In Touch
              <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
            </motion.a>

            <p className="mt-5 flex items-center gap-2 text-xs text-emerald-400">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Open to opportunities
            </p>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-4 py-6 text-center sm:px-6 md:flex-row md:text-left lg:px-8">
          <p className="text-xs leading-6 text-gray-500 sm:text-sm">
            © {currentYear}{" "}
            <span className="font-semibold text-gray-300">
              Arman Hossain Atunu
            </span>
            . All rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2 text-xs text-gray-500 sm:text-sm">
            <span>Designed & Built with</span>
            <FaHeart className="animate-pulse text-red-500" />
            <span>in Bangladesh</span>
          </div>

          <a
            href="https://github.com/armanhossainatunu"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs text-gray-500 transition-colors hover:text-primary sm:text-sm"
          >
            <FaCode />
            View Source
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
