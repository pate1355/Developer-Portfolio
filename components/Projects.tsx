import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PROJECTS } from "../constants";
import { ProjectCategory } from "../types";
import type { Project } from "../types";
import { GitHubIcon, ExternalLinkIcon, SparklesIcon } from "./Icons";
import { GoogleGenAI } from "@google/genai";

const SectionTitle: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => (
  <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-light-text dark:text-dark-text">
    {children}
  </h2>
);

const ProjectCard: React.FC<{ project: Project }> = ({ project }) => {
  const [aiSummary, setAiSummary] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleAiSummary = async () => {
    if (aiSummary) {
      setAiSummary("");
      return;
    }

    setIsLoading(true);
    setError("");
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
      const prompt = `Based on the following project description: "${
        project.longDescription
      }" and technologies used: "${project.tags.join(
        ", "
      )}", generate a short, insightful paragraph (2-3 sentences) explaining a potential key technical challenge and how it might have been solved. Focus on the architecture or a specific feature.`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
      });

      setAiSummary(response.text);
    } catch (err) {
      console.error(err);
      setError("Failed to generate summary. Please try again later.");
    }
    setIsLoading(false);
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 flex flex-col h-full">
      <img
        src={project.image}
        alt={project.title}
        className="w-full h-48 object-cover"
      />
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold mb-2 text-light-primary dark:text-dark-primary">
          {project.title}
        </h3>
        <p className="text-gray-600 dark:text-gray-400 mb-4 flex-grow">
          {project.description}
        </p>
        <div className="mb-4">
          <p className="font-semibold text-sm mb-2">Case Study:</p>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {project.longDescription}
          </p>
        </div>
        <AnimatePresence>
          {aiSummary && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-4 text-sm bg-light-bg dark:bg-dark-bg p-3 rounded-md border border-light-secondary/50 dark:border-dark-secondary/50"
            >
              <p className="font-semibold mb-1 text-light-primary dark:text-dark-primary">
                AI Breakdown:
              </p>
              <p className="text-gray-600 dark:text-gray-300">{aiSummary}</p>
            </motion.div>
          )}
        </AnimatePresence>
        {error && <p className="text-red-500 text-xs mb-2">{error}</p>}
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs font-semibold bg-light-secondary/20 text-light-primary dark:bg-dark-secondary/20 dark:text-dark-secondary px-2 py-1 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
        <div className="mt-auto flex items-center justify-between">
          <button
            onClick={handleAiSummary}
            disabled={isLoading}
            className="flex items-center gap-2 px-3 py-1.5 text-xs font-semibold text-light-primary dark:text-dark-primary bg-light-primary/10 dark:bg-dark-primary/10 rounded-full hover:bg-light-primary/20 dark:hover:bg-dark-primary/20 transition-colors disabled:opacity-50"
          >
            {isLoading ? (
              "Generating..."
            ) : (
              <>
                <SparklesIcon className="w-4 h-4" />
                {aiSummary ? "Hide" : "AI Breakdown"}
              </>
            )}
          </button>
          <div className="flex items-center space-x-4">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-500 dark:text-gray-400 hover:text-light-primary dark:hover:text-dark-primary transition-colors"
              >
                <ExternalLinkIcon className="w-6 h-6" />
              </a>
            )}
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-500 dark:text-gray-400 hover:text-light-primary dark:hover:text-dark-primary transition-colors"
            >
              <GitHubIcon className="w-6 h-6" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

const Projects: React.FC = () => {
  const [filter, setFilter] = useState<ProjectCategory | "All">("All");

  const projectCategories: Array<ProjectCategory | "All"> = [
    "All",
    ProjectCategory.WEB,
    ProjectCategory.AI,
    ProjectCategory.FINANCE,
  ];

  const filteredProjects = useMemo(() => {
    if (filter === "All") {
      return PROJECTS;
    }
    return PROJECTS.filter((p) => p.category === filter);
  }, [filter]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <motion.section
      id="projects"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-light-bg dark:bg-dark-bg"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      variants={containerVariants}
    >
      <div className="container mx-auto">
        <motion.div variants={itemVariants}>
          <SectionTitle>My Work</SectionTitle>
        </motion.div>
        <motion.div
          className="flex justify-center flex-wrap gap-4 mb-12"
          variants={containerVariants}
        >
          {projectCategories.map((category) => (
            <motion.button
              key={category}
              onClick={() => setFilter(category as ProjectCategory | "All")}
              className={`px-4 py-2 text-sm font-semibold rounded-full transition-colors ${
                filter === category
                  ? "bg-light-primary dark:bg-dark-primary text-white"
                  : "bg-white dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600"
              }`}
              variants={itemVariants}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          key={filter}
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          {filteredProjects.map((project) => (
            <motion.div
              key={project.title}
              variants={itemVariants}
              className="flex"
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Projects;
