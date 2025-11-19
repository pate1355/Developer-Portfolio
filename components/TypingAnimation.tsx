import React, { useState, useEffect } from "react";

export default function TypingAnimation() {
  const titles = [
    "Software Developer",
    "Mobile Developer",
    "Web Developer",
    "Full Stack Developer",
  ];

  const [titleIndex, setTitleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const currentTitle = titles[titleIndex];

    if (isPaused) {
      const pauseTimer = setTimeout(() => {
        setIsPaused(false);
        setIsDeleting(true);
      }, 2000);

      return () => clearTimeout(pauseTimer);
    }

    const typingSpeed = isDeleting ? 50 : 100;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        if (displayText.length < currentTitle.length) {
          setDisplayText(currentTitle.slice(0, displayText.length + 1));
        } else {
          setIsPaused(true);
        }
      } else {
        if (displayText.length > 0) {
          setDisplayText(displayText.slice(0, -1));
        } else {
          setIsDeleting(false);
          setTitleIndex((prev) => (prev + 1) % titles.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, isPaused, titleIndex, titles]);

  return (
    <div className="text-center">
      <div className="text-xl sm:text-2xl md:text-4xl font-semibold text-gray-700 dark:text-gray-300 flex items-center justify-center flex-wrap gap-2">
        <span>A work-in-progress</span>
        <span className="border-r-4 text-light-primary dark:text-dark-primary  border-light-primary dark:border-dark-primary pr-2 animate-pulse">
          {displayText}
        </span>
      </div>
    </div>
  );
}
