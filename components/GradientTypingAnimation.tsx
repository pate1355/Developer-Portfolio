import React, { useState, useEffect } from "react";

export default function GradientTypingAnimation() {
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
    <div>
      {/* Animated background gradient orbs */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div
          className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-gradient-to-tl from-cyan-500/20 to-teal-500/20 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "1s" }}
        ></div>
      </div>

      <div className="text-center relative z-10">
        <div className="text-xl sm:text-2xl md:text-4xl font-semibold text-gray-700 dark:text-gray-300 flex items-center justify-center flex-wrap gap-2">
          <span
          //   className="bg-gradient-to-r from-gray-100 to-gray-300 bg-clip-text text-transparent drop-shadow-lg"
          >
            A Passionate
          </span>
          <span className="relative inline-flex items-center">
            <span
              className="bg-gradient-to-r from-blue-400 via-cyan-500 to-teal-400 bg-clip-text text-transparent font-extrabold animate-gradient bg-[length:200%_auto]"
              style={{
                animation: "gradient 3s linear infinite",
              }}
            >
              {displayText}
            </span>
            <span className="absolute -right-1 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-400 via-cyan-500 to-teal-400 animate-pulse"></span>
          </span>
        </div>

        {/* Subtitle with subtle animation */}
        {/* <div
          className="mt-8 text-gray-400 text-sm sm:text-base md:text-lg opacity-0 animate-fadeIn"
          style={{ animationDelay: "0.5s", animationFillMode: "forwards" }}
        >
          Crafting digital experiences with passion
        </div>
         */}
      </div>

      <style>{`
        @keyframes gradient {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-gradient {
          animation: gradient 3s linear infinite;
        }

        .animate-fadeIn {
          animation: fadeIn 1s ease-out;
        }
      `}</style>
    </div>
  );
}
