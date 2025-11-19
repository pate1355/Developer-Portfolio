import React from "react";
import { motion } from "framer-motion";
import { SKILLS, PERSONAL_INFO } from "../constants";
import { SkillCategory } from "../types";

const SectionTitle: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => (
  <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-light-text dark:text-dark-text">
    {children}
  </h2>
);

const About: React.FC = () => {
  const skillCategories = Object.values(SkillCategory);
  const [expandedCategories, setExpandedCategories] = React.useState<
    Set<string>
  >(new Set());
  const INITIAL_SKILLS_SHOW = 6;

  const toggleCategory = (category: string) => {
    setExpandedCategories((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(category)) {
        newSet.delete(category);
      } else {
        newSet.add(category);
      }
      return newSet;
    });
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <motion.section
      id="about"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-800"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      <div className="container mx-auto">
        <motion.div variants={itemVariants}>
          <SectionTitle>About Me</SectionTitle>
        </motion.div>
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <motion.div
            className="lg:w-1/3 flex justify-center"
            variants={itemVariants}
          >
            <img
              src={PERSONAL_INFO.avatar}
              alt="Alex Doe"
              className="w-64 h-64 rounded-full object-cover shadow-2xl border-4 border-light-secondary dark:border-dark-secondary"
            />
          </motion.div>
          <motion.div
            className="lg:w-2/3 text-lg text-gray-700 dark:text-gray-300 space-y-4 text-center lg:text-left"
            variants={itemVariants}
          >
            <p>{PERSONAL_INFO.bio}</p>
            <p className="font-semibold">
              Beyond coding, I'm passionate about AI integration, exploring the
              nuances of the French language, and strategic investment planning.
              These interests fuel my curiosity and drive for continuous
              learning.
            </p>
          </motion.div>
        </div>

        <div className="mt-20">
          <motion.h3
            className="text-2xl md:text-3xl font-bold text-center mb-12 text-light-text dark:text-dark-text"
            variants={itemVariants}
          >
            Technical Skills
          </motion.h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
            {skillCategories.map((category) => {
              const categorySkills = SKILLS.filter(
                (skill) => skill.category === category
              );
              const isExpanded = expandedCategories.has(category);
              const displayedSkills = isExpanded
                ? categorySkills
                : categorySkills.slice(0, INITIAL_SKILLS_SHOW);
              const hasMore = categorySkills.length > INITIAL_SKILLS_SHOW;

              return (
                <motion.div
                  key={category}
                  className="bg-gradient-to-br from-light-bg to-white dark:from-gray-900 dark:to-gray-800 p-8 rounded-2xl shadow-lg hover:shadow-2xl border border-gray-200 dark:border-gray-700 flex flex-col self-start"
                  variants={itemVariants}
                  whileHover={{ y: -5, scale: 1.02 }}
                  layout
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                >
                  <div className="flex items-center mb-6">
                    <div className="w-10 h-10 rounded-lg bg-light-primary dark:bg-dark-primary flex items-center justify-center mr-3">
                      <span className="text-white font-bold text-lg">
                        {categorySkills.length}
                      </span>
                    </div>
                    <h4 className="text-xl font-bold text-light-primary dark:text-dark-primary">
                      {category}
                    </h4>
                  </div>
                  <motion.div
                    className="grid grid-cols-2 gap-4 mb-4 auto-rows-fr"
                    layout
                    transition={{ duration: 0.3 }}
                  >
                    {displayedSkills.map((skill, index) => (
                      <motion.div
                        key={skill.name}
                        className="flex flex-col items-center justify-start p-3 rounded-xl bg-white dark:bg-gray-800 hover:bg-light-primary/5 dark:hover:bg-dark-primary/10 transition-all duration-200 group cursor-pointer border border-transparent hover:border-light-primary/20 dark:hover:border-dark-primary/20 h-full"
                        whileHover={{ scale: 1.05, rotate: 2 }}
                        whileTap={{ scale: 0.95 }}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{
                          duration: 0.3,
                          delay: isExpanded ? index * 0.05 : 0,
                        }}
                        layout
                      >
                        <div className="w-12 h-12 mb-2 flex items-center justify-center flex-shrink-0">
                          <skill.icon className="w-10 h-10 object-contain group-hover:scale-110 group-hover:rotate-6 transition-all duration-200" />
                        </div>
                        <span className="text-xs font-semibold text-center text-gray-700 dark:text-gray-300 group-hover:text-light-primary dark:group-hover:text-dark-primary transition-colors leading-tight">
                          {skill.name}
                        </span>
                      </motion.div>
                    ))}
                  </motion.div>
                  {hasMore && (
                    <motion.button
                      onClick={() => toggleCategory(category)}
                      className="w-full py-2 px-4 rounded-lg bg-light-primary/10 dark:bg-dark-primary/10 hover:bg-light-primary/20 dark:hover:bg-dark-primary/20 text-light-primary dark:text-dark-primary font-semibold text-sm transition-all duration-200 flex items-center justify-center gap-2 mt-auto"
                      whileHover={{ scale: 1.02, x: 2 }}
                      whileTap={{ scale: 0.98 }}
                      layout
                    >
                      {isExpanded ? (
                        <>
                          Show Less
                          <motion.svg
                            className="w-4 h-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            animate={{ rotate: 0 }}
                            transition={{ duration: 0.3 }}
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M5 15l7-7 7 7"
                            />
                          </motion.svg>
                        </>
                      ) : (
                        <>
                          Load More (
                          {categorySkills.length - INITIAL_SKILLS_SHOW})
                          <motion.svg
                            className="w-4 h-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            animate={{ y: [0, 3, 0] }}
                            transition={{
                              duration: 1.5,
                              repeat: Infinity,
                              ease: "easeInOut",
                            }}
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M19 9l-7 7-7-7"
                            />
                          </motion.svg>
                        </>
                      )}
                    </motion.button>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default About;
