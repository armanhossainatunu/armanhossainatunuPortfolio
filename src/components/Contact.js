
import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { FaXTwitter } from "react-icons/fa6";
import {
  FaCheckCircle,
  FaExclamationCircle,
  FaGithub,
  FaLinkedinIn,
  FaInstagram,
  FaEnvelope,
  FaMapMarkerAlt,
  FaPhone,
  FaPaperPlane,
  FaArrowRight,
} from "react-icons/fa";
import { toast } from "react-toastify";

const Contact = () => {
  const shouldReduceMotion = useReducedMotion();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [isLoading, setIsLoading] = useState(false);

  const animation = {
    hidden: {
      opacity: shouldReduceMotion ? 1 : 0,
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

  const containerAnimation = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.15,
      },
    },
  };

  const socialLinks = [
    {
      href: "https://github.com/armanhossainatunu",
      icon: FaGithub,
      label: "GitHub",
      hoverColor: "hover:bg-gray-900",
    },
    {
      href: "https://www.linkedin.com/in/armanhossainatunu",
      icon: FaLinkedinIn,
      label: "LinkedIn",
      hoverColor: "hover:bg-[#0077b5]",
    },
    {
      href: "https://www.instagram.com/armanhossainatunu",
      icon: FaInstagram,
      label: "Instagram",
      hoverColor: "hover:bg-[#E1306C]",
    },
    {
      href: "https://x.com/arman_atunu",
      icon: FaXTwitter,
      label: "X",
      hoverColor: "hover:bg-black",
    },
  ];

  const contactInfo = [
    {
      icon: FaEnvelope,
      title: "Email Me",
      value: "armanhossainatunu@gmail.com",
      href: "mailto:armanhossainatunu@gmail.com",
    },
    {
      icon: FaMapMarkerAlt,
      title: "Location",
      value: "Dhaka, Bangladesh",
      href: null,
    },
    {
      icon: FaPhone,
      title: "Phone",
      value: "+880 1820 086865",
      href: "tel:+8801820086865",
    },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isLoading) return;

    const name = formData.name.trim();
    const email = formData.email.trim();
    const subject = formData.subject.trim();
    const message = formData.message.trim();

    if (!name || !email || !message) {
      toast.error("Please fill in all required fields.", {
        icon: <FaExclamationCircle />,
      });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      toast.error("Please enter a valid email address.", {
        icon: <FaExclamationCircle />,
      });
      return;
    }

    setIsLoading(true);

    const emailSubject = encodeURIComponent(
      subject || "New message from portfolio"
    );

    const emailBody = encodeURIComponent(
      `Hello Arman,\n\n` +
      `Name: ${name}\n` +
      `Email: ${email}\n` +
      `Subject: ${subject || "Not provided"}\n\n` +
      `Message:\n${message}`
    );

    const mailtoLink =
      `mailto:armanhossainatunu@gmail.com?subject=${emailSubject}&body=${emailBody}`;

    try {
      window.location.href = mailtoLink;

      toast.info("Your email application is opening. Please send your message there.", {
        autoClose: 5000,
        icon: <FaCheckCircle />,
      });

      // Keep form data until the user successfully sends the email.
    } catch (error) {
      console.error("Email opening error:", error);

      toast.error(
        "Unable to open your email application. Please contact me directly."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <motion.section
      id="contact"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      className="relative z-10 overflow-hidden border-t border-gray-200 bg-white/40 py-20 backdrop-blur-sm dark:border-white/5 dark:bg-white/5 sm:py-24"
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
          variants={animation}
          className="mx-auto mb-14 max-w-3xl text-center sm:mb-16"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2">
            <span className="h-2 w-2 animate-pulse rounded-full bg-primary" />

            <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
              Get In Touch
            </span>
          </div>

          <h2 className="mb-5 bg-gradient-to-r from-primary via-accent-pink to-orange-400 bg-clip-text pb-2 text-3xl font-extrabold tracking-tight text-transparent sm:text-4xl md:text-5xl">
            Let's Work Together
          </h2>

          <p className="mx-auto max-w-2xl text-sm leading-7 text-gray-600 dark:text-gray-400 sm:text-base sm:leading-8">
            Have a project in mind, a job opportunity, or just want to say
            hello? I'd love to hear from you. Let's create something amazing
            together.
          </p>
        </motion.div>

        {/* Main Content */}
        <motion.div
          variants={containerAnimation}
          className="grid grid-cols-1 items-start gap-8 lg:grid-cols-2 lg:gap-12"
        >

          {/* LEFT: Contact Information */}
          <motion.div
            variants={animation}
            className="space-y-6"
          >
            <div className="rounded-3xl border border-gray-200 bg-white/70 p-6 shadow-sm backdrop-blur-md transition-all duration-300 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5 dark:border-white/10 dark:bg-white/5 sm:p-8">

              <div className="mb-8">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Contact Information
                </h3>

                <p className="mt-2 text-sm leading-6 text-gray-500 dark:text-gray-400">
                  Feel free to reach out. I'm always open to discussing
                  new opportunities and interesting projects.
                </p>
              </div>

              {/* Contact Details */}
              <div className="space-y-6">
                {contactInfo.map((item) => {
                  const Icon = item.icon;

                  const content = (
                    <div className="group flex items-center gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-all duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-white">
                        <Icon className="text-xl" />
                      </div>

                      <div className="min-w-0">
                        <h4 className="text-sm font-bold text-gray-900 dark:text-white">
                          {item.title}
                        </h4>

                        <p className="mt-1 break-all text-sm text-gray-600 transition-colors group-hover:text-primary dark:text-gray-400">
                          {item.value}
                        </p>
                      </div>

                      {item.href && (
                        <FaArrowRight className="ml-auto shrink-0 text-sm text-gray-400 opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100" />
                      )}
                    </div>
                  );

                  return item.href ? (
                    <a
                      key={item.title}
                      href={item.href}
                      className="block rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      {content}
                    </a>
                  ) : (
                    <div key={item.title}>{content}</div>
                  );
                })}
              </div>

              {/* Social Links */}
              <div className="mt-9 border-t border-gray-200 pt-7 dark:border-white/10">
                <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-gray-900 dark:text-white">
                  Connect With Me
                </h4>

                <div className="flex flex-wrap gap-3">
                  {socialLinks.map((link) => {
                    const Icon = link.icon;

                    return (
                      <motion.a
                        key={link.label}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={link.label}
                        title={link.label}
                        whileHover={
                          shouldReduceMotion
                            ? {}
                            : { y: -5, scale: 1.08 }
                        }
                        whileTap={
                          shouldReduceMotion ? {} : { scale: 0.92 }
                        }
                        className={`flex h-11 w-11 items-center justify-center rounded-xl border border-gray-200 bg-gray-100 text-gray-700 transition-colors duration-300 hover:text-white dark:border-white/10 dark:bg-white/5 dark:text-gray-300 ${link.hoverColor} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary`}
                      >
                        <Icon className="text-lg" />
                      </motion.a>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Availability Card */}
            <div className="rounded-2xl border border-green-500/20 bg-green-500/5 p-5">
              <div className="flex items-center gap-3">
                <span className="relative flex h-3 w-3">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-60" />
                  <span className="relative inline-flex h-3 w-3 rounded-full bg-green-500" />
                </span>

                <div>
                  <h4 className="text-sm font-bold text-gray-900 dark:text-white">
                    Open to Opportunities
                  </h4>

                  <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                    Available for suitable projects and developer roles.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT: Contact Form */}
          <motion.div
            variants={animation}
            className="rounded-3xl border border-gray-200 bg-white/70 p-6 shadow-sm backdrop-blur-md transition-all duration-300 hover:shadow-xl hover:shadow-primary/5 dark:border-white/10 dark:bg-white/5 sm:p-8"
          >
            <div className="mb-7">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                Send Me a Message
              </h3>

              <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                Fill out the form and let's start a conversation.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">

              {/* Name & Email */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300"
                  >
                    Your Name <span className="text-red-500">*</span>
                  </label>

                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    autoComplete="name"
                    required
                    maxLength={100}
                    className="w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 text-sm text-gray-900 outline-none transition-all duration-300 placeholder:text-gray-400 focus:border-primary focus:ring-2 focus:ring-primary/20 dark:border-white/10 dark:bg-black/20 dark:text-white"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300"
                  >
                    Your Email <span className="text-red-500">*</span>
                  </label>

                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    autoComplete="email"
                    required
                    maxLength={254}
                    className="w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 text-sm text-gray-900 outline-none transition-all duration-300 placeholder:text-gray-400 focus:border-primary focus:ring-2 focus:ring-primary/20 dark:border-white/10 dark:bg-black/20 dark:text-white"
                  />
                </div>
              </div>

              {/* Subject */}
              <div>
                <label
                  htmlFor="subject"
                  className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300"
                >
                  Subject
                </label>

                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Project Inquiry"
                  maxLength={150}
                  className="w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 text-sm text-gray-900 outline-none transition-all duration-300 placeholder:text-gray-400 focus:border-primary focus:ring-2 focus:ring-primary/20 dark:border-white/10 dark:bg-black/20 dark:text-white"
                />
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300"
                >
                  Your Message <span className="text-red-500">*</span>
                </label>

                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  placeholder="Tell me about your project or opportunity..."
                  required
                  maxLength={5000}
                  className="w-full resize-y rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 text-sm leading-6 text-gray-900 outline-none transition-all duration-300 placeholder:text-gray-400 focus:border-primary focus:ring-2 focus:ring-primary/20 dark:border-white/10 dark:bg-black/20 dark:text-white"
                />

                <p className="mt-2 text-right text-xs text-gray-400">
                  {formData.message.length}/5000
                </p>
              </div>

              {/* Submit Button */}
              <motion.button
                type="submit"
                disabled={isLoading}
                whileHover={
                  shouldReduceMotion ? {} : { y: -3, scale: 1.01 }
                }
                whileTap={
                  shouldReduceMotion ? {} : { scale: 0.98 }
                }
                className="group flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-primary to-accent-pink px-6 py-4 text-sm font-bold text-white shadow-lg shadow-primary/20 transition-all duration-300 hover:shadow-xl hover:shadow-primary/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isLoading ? (
                  <>
                    <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    Opening Email...
                  </>
                ) : (
                  <>
                    Send Message
                    <FaPaperPlane className="transition-transform duration-300 group-hover:translate-x-1" />
                  </>
                )}
              </motion.button>

              <p className="text-center text-xs leading-5 text-gray-500 dark:text-gray-400">
                Your default email application will open to send this message.
              </p>
            </form>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Contact;
