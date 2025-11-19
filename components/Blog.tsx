import React from "react";
import { motion } from "framer-motion";
import { BLOG_ARTICLES } from "../constants";
import { ExternalLinkIcon } from "./Icons";

const SectionTitle: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => (
  <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-light-text dark:text-dark-text">
    {children}
  </h2>
);

const MediumIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z" />
  </svg>
);

const Blog: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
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
      id="blog"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-light-bg dark:bg-dark-bg"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={containerVariants}
    >
      <div className="container mx-auto">
        <motion.div variants={itemVariants}>
          <SectionTitle>Insights & Articles</SectionTitle>
        </motion.div>
        <motion.div
          className="max-w-5xl mx-auto grid gap-8 md:grid-cols-1"
          variants={containerVariants}
        >
          {BLOG_ARTICLES.map((article) => (
            <motion.article
              key={article.title}
              className="bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 overflow-hidden group cursor-pointer"
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
              onClick={() => window.open(article.link, "_blank")}
            >
              <div className="md:flex">
                {article.coverImage && (
                  <div className="md:w-2/5 md:flex-shrink-0 overflow-hidden">
                    <img
                      src={article.coverImage}
                      alt={article.title}
                      className="w-full h-48 md:h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                )}
                <div
                  className={`p-6 ${
                    article.coverImage ? "md:w-3/5" : "w-full"
                  } flex flex-col`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3 text-sm text-gray-500 dark:text-gray-400">
                      <span>{article.date}</span>
                      {article.readingTime && (
                        <>
                          <span>•</span>
                          <span>{article.readingTime}</span>
                        </>
                      )}
                    </div>
                    <a
                      href={article.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="flex items-center gap-2 px-3 py-1 text-xs font-medium bg-black dark:bg-white text-white dark:text-black rounded-full hover:bg-gray-800 dark:hover:bg-gray-200 hover:scale-105 transition-all"
                    >
                      <MediumIcon className="w-3 h-3" />
                      Read on Medium
                    </a>
                  </div>
                  <h3 className="text-2xl font-bold text-light-primary dark:text-dark-primary mb-3 group-hover:text-light-secondary dark:group-hover:text-dark-secondary transition-colors duration-300">
                    <a
                      href={article.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {article.title}
                    </a>
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-4 flex-grow">
                    {article.summary}
                  </p>
                  {article.tags && article.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-auto">
                      {article.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs font-semibold bg-light-secondary/20 text-light-primary dark:bg-dark-secondary/20 dark:text-dark-secondary px-3 py-1 rounded-full group-hover:bg-light-primary/20 dark:group-hover:bg-dark-primary/20 transition-colors duration-300"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Blog;
