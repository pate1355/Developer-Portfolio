import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RESUME_DATA, PERSONAL_INFO } from '../constants';
import type { ResumeItem } from '../types';
import { SparklesIcon } from './Icons';
import { GoogleGenAI } from '@google/genai';

const SectionTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-light-text dark:text-dark-text">
        {children}
    </h2>
);

const TimelineItem: React.FC<{ item: ResumeItem; index: number }> = ({ item, index }) => {
    const isOdd = index % 2 !== 0;

    const variants = {
        hidden: { opacity: 0, x: isOdd ? 50 : -50 },
        visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: 'easeOut' } },
    };

    return (
        <motion.div 
            className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            variants={variants}
        >
            <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-light-primary dark:bg-dark-primary text-white group-hover:bg-light-secondary dark:group-hover:bg-dark-secondary transition-colors text-lg font-semibold shadow-md md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                {new Date(item.date.split(' ')[0]).getFullYear().toString().slice(-2)}
            </div>

            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
                <div className="flex items-center justify-between space-x-2 mb-1">
                    <h3 className="font-bold text-light-text dark:text-dark-text text-lg">{item.title}</h3>
                    <time className="font-caveat font-medium text-light-secondary dark:text-dark-secondary text-sm">{item.date}</time>
                </div>
                <p className="text-sm font-semibold text-light-primary dark:text-dark-primary mb-2">{item.company}</p>
                <p className="text-gray-600 dark:text-gray-400">{item.description}</p>
            </div>
        </motion.div>
    );
};

const Resume: React.FC = () => {
    const [summary, setSummary] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const handleGenerateSummary = async () => {
        setIsLoading(true);
        setError('');
        try {
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
            const resumeContext = RESUME_DATA.map(item => `${item.date}: ${item.title} at ${item.company} - ${item.description}`).join('\n');
            const prompt = `Summarize the following career journey for a tech recruiter. Emphasize the candidate's drive, self-taught skills, and the successful transition from a customer service role to software development. Output a single, impactful paragraph (3-4 sentences). Journey:\n${resumeContext}`;

            const response = await ai.models.generateContent({
                model: 'gemini-2.5-pro',
                contents: prompt,
            });
            setSummary(response.text);
        } catch (err) {
            console.error(err);
            setError('Failed to generate summary. Please try again.');
        }
        setIsLoading(false);
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
    };

    return (
        <section id="resume" className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-800">
            <div className="container mx-auto">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.5 }}
                    variants={itemVariants}
                >
                    <SectionTitle>My Journey</SectionTitle>
                </motion.div>

                <motion.div
                    className="max-w-3xl mx-auto text-center mb-12"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.5 }}
                    variants={itemVariants}
                >
                    <button
                        onClick={handleGenerateSummary}
                        disabled={isLoading}
                        className="inline-flex items-center gap-2 px-6 py-3 bg-light-accent dark:bg-dark-accent text-white font-semibold rounded-lg shadow-lg hover:opacity-90 transform hover:-translate-y-0.5 transition-all duration-300 disabled:opacity-50"
                    >
                        {isLoading ? (
                            'Thinking...'
                        ) : (
                            <>
                                <SparklesIcon className="w-5 h-5" />
                                {summary ? 'Regenerate Summary' : 'Summarize My Journey'}
                            </>
                        )}
                    </button>
                    <AnimatePresence>
                        {summary && (
                            <motion.div
                                initial={{ opacity: 0, y: -10, scale: 0.95 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: -10, scale: 0.95 }}
                                className="mt-6 p-4 bg-light-bg dark:bg-dark-bg border-l-4 border-light-accent dark:border-dark-accent rounded-r-lg text-left"
                            >
                                <p className="text-gray-700 dark:text-gray-300">{summary}</p>
                            </motion.div>
                        )}
                    </AnimatePresence>
                    {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
                </motion.div>

                <div className="w-full max-w-3xl mx-auto">
                    <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-gray-300 before:to-transparent">
                        {RESUME_DATA.map((item, index) => (
                            <TimelineItem key={index} item={item} index={index} />
                        ))}
                    </div>
                </div>
                <motion.div 
                    className="text-center mt-16"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.5 }}
                    variants={itemVariants}
                >
                    <a
                        href={PERSONAL_INFO.resumeUrl}
                        download
                        className="px-8 py-3 bg-light-primary dark:bg-dark-primary text-white font-semibold rounded-lg shadow-lg hover:bg-light-secondary dark:hover:bg-dark-secondary transform hover:-translate-y-1 transition-all duration-300"
                    >
                        Download My CV
                    </a>
                </motion.div>
            </div>
        </section>
    );
};

export default Resume;