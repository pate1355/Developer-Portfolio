import React from "react";
import { motion } from "framer-motion";
import { PERSONAL_INFO } from "../constants";
import TypingAnimation from "./TypingAnimation";
import GradientTypingAnimation from "./GradientTypingAnimation";

const Hero: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center text-center overflow-hidden"
    >
      <div
        className="absolute inset-0 bg-gradient-to-br from-light-bg via-blue-100 to-green-100 dark:from-dark-bg dark:via-gray-900 dark:to-blue-900/50 bg-cover bg-no-repeat animate-gradient-bg"
        style={{ backgroundSize: "200% 200%" }}
      ></div>
      <div className="absolute inset-0 opacity-10 dark:opacity-5">
        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-light-primary/20 dark:bg-dark-primary/20 rounded-full mix-blend-multiply filter blur-xl animate-blob"></div>
        <div className="absolute top-1/2 left-3/4 w-48 h-48 bg-light-accent/20 dark:bg-dark-accent/20 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-1/4 left-1/2 w-24 h-24 bg-light-secondary/20 dark:bg-dark-secondary/20 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-4000"></div>
      </div>
      <motion.div
        className="z-10 p-6"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h1
          variants={itemVariants}
          className="text-3xl sm:text-4xl md:text-6xl font-extrabold mb-4"
        >
          Hi, I'm{" "}
          <span className="text-light-primary dark:text-dark-primary">
            {PERSONAL_INFO.name}
          </span>
          .
        </motion.h1>

        {/* <motion.div
          variants={itemVariants}
          className="text-xl sm:text-2xl md:text-4xl font-semibold text-gray-700 dark:text-gray-300"
        >
          <span className="overflow-hidden whitespace-nowrap border-r-4 border-r-light-text dark:border-r-dark-text pr-2 animate-typing">
            A work-in-progress Software Developer
          </span>
        </motion.div> */}

        {/* <motion.div
          variants={itemVariants}
          className="text-xl sm:text-2xl md:text-4xl font-semibold text-gray-700 dark:text-gray-300 min-h-[3rem] flex items-center justify-center"
        >
          <TypingAnimation />
        </motion.div> */}

        <motion.div
          variants={itemVariants}
          className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold flex items-center justify-center flex-wrap gap-3 sm:gap-4"
        >
          <GradientTypingAnimation />
        </motion.div>

        <motion.p
          variants={itemVariants}
          className="max-w-2xl mx-auto mt-6 text-base sm:text-lg text-gray-600 dark:text-gray-400"
        >
          Crafting digital experiences, one line of code at a time.
        </motion.p>
        <motion.div
          variants={itemVariants}
          className="mt-8 flex flex-col sm:flex-row items-center justify-center sm:space-x-4 space-y-4 sm:space-y-0"
        >
          <a
            href="#projects"
            className="w-full sm:w-auto px-6 py-3 sm:px-8 sm:py-3 text-sm sm:text-base bg-light-primary dark:bg-dark-primary text-white font-semibold rounded-lg shadow-lg hover:bg-light-secondary dark:hover:bg-dark-secondary transform hover:-translate-y-1 transition-all duration-300"
          >
            View My Work
          </a>
          <a
            href="#contact"
            className="w-full sm:w-auto px-6 py-3 sm:px-8 sm:py-3 text-sm sm:text-base bg-gray-200 dark:bg-gray-700 text-light-text dark:text-dark-text font-semibold rounded-lg shadow-lg hover:bg-gray-300 dark:hover:bg-gray-600 transform hover:-translate-y-1 transition-all duration-300"
          >
            Get In Touch
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
