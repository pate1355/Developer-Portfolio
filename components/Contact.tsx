import React from "react";
import { motion } from "framer-motion";
import { PERSONAL_INFO } from "../constants";
import { GitHubIcon, LinkedInIcon, TwitterIcon } from "./Icons";

const SectionTitle: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => (
  <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-light-text dark:text-dark-text">
    {children}
  </h2>
);

const Contact: React.FC = () => {
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [submitStatus, setSubmitStatus] = React.useState<
    "idle" | "success" | "error"
  >("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");

    // Store form reference before async operations
    const form = e.currentTarget;
    const formData = new FormData(form);
    const data = {
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      message: formData.get("message") as string,
    };

    try {
      // Validate input on frontend
      if (!data.name || !data.email || !data.message) {
        alert("Please fill in all fields");
        setSubmitStatus("error");
        setIsSubmitting(false);
        return;
      }

      // Validate email format
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(data.email)) {
        alert("Please enter a valid email address");
        setSubmitStatus("error");
        setIsSubmitting(false);
        return;
      }

      // Validate message length
      if (data.message.length < 10 || data.message.length > 1000) {
        alert("Message must be between 10 and 1000 characters");
        setSubmitStatus("error");
        setIsSubmitting(false);
        return;
      }

      // Submit to serverless function (API key stays on server)
      const response = await fetch("/.netlify/functions/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Failed to submit form");
      }

      // Form submitted successfully
      setSubmitStatus("success");
      form.reset();
      setTimeout(() => setSubmitStatus("idle"), 5000);
    } catch (error: any) {
      console.error("Error submitting form:", error);
      alert(
        error.message ||
          "Failed to submit form. Please try again or email me directly."
      );
      setSubmitStatus("error");
      setTimeout(() => setSubmitStatus("idle"), 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.3 } },
  };

  const slideInLeft = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const slideInRight = {
    hidden: { opacity: 0, x: 50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <motion.section
      id="contact"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-800"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={containerVariants}
    >
      <div className="container mx-auto max-w-4xl">
        <motion.div variants={fadeInUp}>
          <SectionTitle>Get In Touch</SectionTitle>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <motion.div
            className="text-center md:text-left"
            variants={slideInLeft}
          >
            <h3 className="text-2xl font-bold mb-4">Let's Connect!</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              I'm currently seeking new opportunities and am open to
              collaborations. Feel free to reach out if you have a project in
              mind or just want to say hi!
            </p>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Email me at:{" "}
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="text-light-primary dark:text-dark-primary font-semibold hover:underline"
              >
                {PERSONAL_INFO.email}
              </a>
            </p>
            <div className="flex justify-center md:justify-start space-x-6">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-500 dark:text-gray-400 hover:text-light-primary dark:hover:text-dark-primary transition-transform hover:scale-110"
              >
                <GitHubIcon className="w-8 h-8" />
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-500 dark:text-gray-400 hover:text-light-primary dark:hover:text-dark-primary transition-transform hover:scale-110"
              >
                <LinkedInIcon className="w-8 h-8" />
              </a>
              <a
                href={PERSONAL_INFO.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-500 dark:text-gray-400 hover:text-light-primary dark:hover:text-dark-primary transition-transform hover:scale-110"
              >
                <TwitterIcon className="w-8 h-8" />
              </a>
            </div>
          </motion.div>
          <motion.form
            onSubmit={handleSubmit}
            className="space-y-6"
            variants={slideInRight}
          >
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300"
              >
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                className="mt-1 block w-full px-4 py-2 bg-light-bg dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-light-primary focus:border-light-primary dark:focus:ring-dark-primary dark:focus:border-dark-primary"
              />
            </div>
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                className="mt-1 block w-full px-4 py-2 bg-light-bg dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-light-primary focus:border-light-primary dark:focus:ring-dark-primary dark:focus:border-dark-primary"
              />
            </div>
            <div>
              <label
                htmlFor="message"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                required
                className="mt-1 block w-full px-4 py-2 bg-light-bg dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-light-primary focus:border-light-primary dark:focus:ring-dark-primary dark:focus:border-dark-primary"
              ></textarea>
            </div>
            <div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full px-6 py-3 bg-light-primary dark:bg-dark-primary text-white font-semibold rounded-lg shadow-md hover:bg-light-secondary dark:hover:bg-dark-secondary disabled:bg-gray-400 disabled:cursor-not-allowed transform hover:-translate-y-0.5 transition-all duration-300"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
              </button>
            </div>

            {/* Status Messages */}
            {submitStatus === "success" && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-green-600 dark:text-green-400 text-sm text-center font-medium"
              >
                ✓ Message sent successfully! I'll get back to you soon.
              </motion.div>
            )}
            {submitStatus === "error" && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-red-600 dark:text-red-400 text-sm text-center font-medium"
              >
                ✗ Failed to send message. Please try again or email me directly.
              </motion.div>
            )}
          </motion.form>
        </div>
      </div>
    </motion.section>
  );
};

export default Contact;
