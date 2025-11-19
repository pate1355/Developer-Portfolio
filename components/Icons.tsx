import React from "react";

type IconProps = {
  className?: string;
};

export const SunIcon: React.FC<IconProps> = ({ className }) => (
  <svg
    className={className}
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
    />
  </svg>
);

export const MoonIcon: React.FC<IconProps> = ({ className }) => (
  <svg
    className={className}
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
    />
  </svg>
);

export const GitHubIcon: React.FC<IconProps> = ({ className }) => (
  <svg
    className={className}
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
  >
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
  </svg>
);

export const LinkedInIcon: React.FC<IconProps> = ({ className }) => (
  <svg
    className={className}
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
  >
    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
  </svg>
);

export const TwitterIcon: React.FC<IconProps> = ({ className }) => (
  <svg
    className={className}
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
  >
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

export const TypeScriptIcon: React.FC<IconProps> = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 128 128"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect width="128" height="128" rx="32" fill="#3178C6" />
    <path
      d="M93.3337 44V34.6667H40.0003V93.3333H93.3337V84H62.667V78.6667H88V69.3333H62.667V64H93.3337V54.6667H62.667V49.3333H93.3337V44Z"
      fill="white"
    />
    <path d="M40.0003 44H51.3337V34.6667H40.0003V44Z" fill="#3178C6" />
    <path
      d="M40.0003 44H51.3337V34.6667H40.0003V44Z"
      fill="url(#paint0_linear_90_1215)"
    />
    <path d="M40 44H51.3333L40 34.6667V44Z" fill="#3178C6" />
    <path
      d="M40 44H51.3333L40 34.6667V44Z"
      fill="url(#paint1_linear_90_1215)"
    />
    <defs>
      <linearGradient
        id="paint0_linear_90_1215"
        x1="40"
        y1="39.3333"
        x2="51.3333"
        y2="39.3333"
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="white" stopOpacity="0.2" />
        <stop offset="1" stopColor="white" stopOpacity="0" />
      </linearGradient>
      <linearGradient
        id="paint1_linear_90_1215"
        x1="40"
        y1="39.3333"
        x2="51.3333"
        y2="39.3333"
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="white" stopOpacity="0.2" />
        <stop offset="1" stopColor="white" stopOpacity="0" />
      </linearGradient>
    </defs>
  </svg>
);
export const ReactIcon: React.FC<IconProps> = ({ className }) => (
  <svg
    className={className}
    viewBox="-11.5 -10.23174 23 20.46348"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle cx="0" cy="0" r="2.05" fill="#61DAFB" />
    <g stroke="#61DAFB" strokeWidth="1" fill="none">
      <ellipse rx="11" ry="4.2" />
      <ellipse rx="11" ry="4.2" transform="rotate(60)" />
      <ellipse rx="11" ry="4.2" transform="rotate(120)" />
    </g>
  </svg>
);
export const NodeIcon: React.FC<IconProps> = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M11.668 5.178C11.764 5.053 11.92 5 12.092 5h7.242c.38 0 .62.433.43.743l-8.086 13.47c-.097.126-.252.187-.424.187H4.012c-.38 0-.62-.433-.43-.743l8.086-13.47z"
      fill="#8CC84B"
    />
  </svg>
);
export const PythonIcon: React.FC<IconProps> = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4 13.5c0 .83-.67 1.5-1.5 1.5h-5c-.83 0-1.5-.67-1.5-1.5v-3h2.5c.83 0 1.5-.67 1.5-1.5s-.67-1.5-1.5-1.5h-5v-1h7.5c.83 0 1.5.67 1.5 1.5v3h-2.5c-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5h5v1z"
      fill="#FFD43B"
    />
  </svg>
);
export const TailwindIcon: React.FC<IconProps> = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 512 512"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M256 256c0-141.385 114.615-256 256-256v256H256zM256 256c0 141.385-114.615 256-256 256V256h256z"
      fill="#38BDF8"
    />
  </svg>
);
export const GitIcon: React.FC<IconProps> = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M22.5 10.29v3.42c0 2.22-1.21 4.25-3.03 5.34l-6.44 3.73c-1.85 1.07-4.1.1-4.1-2.02v-2.1l-2.6-1.5c-1.82-1.09-2.33-3.46-1.24-5.28l1.43-2.38.01-.01c.01 0 .01-.02.02-.03l3.6-5.99c1.09-1.82 3.46-2.33 5.28-1.24l2.55 1.53c1.82 1.09 2.33 3.46 1.24 5.28l-.53.88c.39-.08.79-.12 1.2-.12h1.53c2.49 0 4.5 2.01 4.5 4.5zm-11.41-5.2c-.36-.21-.8-.06-1.01.3l-3.6 5.99c-.21.36-.06.8.3 1.01.36.21.8.06 1.01-.3l3.6-5.99c.21-.36.06-.8-.3-1.01zm4.82 12.33l6.44-3.73c.91-.53 1.48-1.52 1.48-2.58v-3.42c0-1.65-1.35-3-3-3h-1.53c-1.32 0-2.5.86-2.9 2.1l-1.39 4.28c-.12.37.1.76.49.88.39.12.79-.08.91-.45l.65-2.01c.23-.71.93-1.2 1.7-1.2h.5c.34 0 .65.17.83.45.18.28.18.65 0 .93l-3.32 5.54c-.21.36-.06.8.3 1.01.12.07.25.1.38.1.25 0 .5-.13.64-.37z"
      fill="#F05033"
    />
  </svg>
);
export const DockerIcon: React.FC<IconProps> = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M21.92.51a2.3 2.3 0 00-2.22 1.77l-1.9 8.2-.18.78-.18.77-3.23.11-.1 0h-7.3c-2.82 0-4.8 1.63-4.8 4.23 0 2.2 1.57 3.76 4.2 3.76h1.22v-3.13H7.23c-.9 0-1.26-.35-1.26-1.1s.3-1.07 1.12-1.07h11.1v-3.07H8.8c-1.28 0-1.82-.4-1.82-1.32 0-.9.6-1.33 1.83-1.33h5.2l.33-1.42.34-1.42.33-1.42.34-1.42.33-1.42.59-2.53a.35.35 0 01.34-.27h3.8a.34.34 0 01.34.28l.18.75v.02zM7.1 20.3c-1.4 0-2.2-.6-2.2-1.56 0-1.08.8-1.6 2.3-1.6h.9v3.15h-1z"
      fill="#2496ED"
    />
  </svg>
);
export const AWSIcon: React.FC<IconProps> = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm3.31 15.25c-1.38.52-2.83.75-4.31.75s-2.93-.23-4.31-.75c-.32-.12-.49-.48-.37-.8.12-.32.48-.49.8-.37 1.2.45 2.47.67 3.88.67s2.68-.22 3.88-.67c.32-.12.68.05.8.37.12.32-.05.68-.37.8zm1.19-2.96c-.32.12-.68-.05-.8-.37-1.19-3.32-4.59-3.32-5.78 0-.12.32-.48.49-.8.37-.32-.12-.49-.48-.37-.8C11.33 8.1 14.77 8.56 16.5 12.29c.12.32-.05.68-.37.8z"
      fill="#FF9900"
    />
  </svg>
);
export const FigmaIcon: React.FC<IconProps> = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M12 2a10 10 0 100 20 10 10 0 000-20zM7.5 12a2.5 2.5 0 010-5h2.5v5h-2.5zm0 2.5a2.5 2.5 0 002.5 2.5v-2.5h-2.5zm4.5 2.5a2.5 2.5 0 002.5-2.5h-2.5v2.5zm2.5-5a2.5 2.5 0 000-5h-2.5v5h2.5z"
      fill="#F24E1E"
    />
    <path d="M14.5 7.5a2.5 2.5 0 012.5 2.5h-2.5V7.5z" fill="#FF7262" />
  </svg>
);

export const JavascriptIcon: React.FC<IconProps> = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 128 128"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect width="128" height="128" rx="32" fill="#F7DF1E" />
    <path
      d="M60.334 94.6663H72.0007L78.6673 83.6663H90.6673L74.834 108.833L59.0007 83.6663H70.834L74.6673 90.333H64.5007L60.334 94.6663ZM94.5007 90.333C97.1673 90.333 99.1673 88.6663 99.1673 86.1663C99.1673 83.6663 97.1673 82 94.5007 82C91.834 82 89.834 83.6663 89.834 86.1663C89.834 88.6663 91.834 90.333 94.5007 90.333Z"
      fill="#292927"
    />
  </svg>
);

export const ChevronDownIcon: React.FC<IconProps> = ({ className }) => (
  <svg
    className={className}
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M19 9l-7 7-7-7"
    />
  </svg>
);

export const ExternalLinkIcon: React.FC<IconProps> = ({ className }) => (
  <svg
    className={className}
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
    />
  </svg>
);

export const GuideBotIcon: React.FC<IconProps> = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M16 14.5C16 15.3284 15.3284 16 14.5 16H9.5C8.67157 16 8 15.3284 8 14.5C8 13.6716 8.67157 13 9.5 13H14.5C15.3284 13 16 13.6716 16 14.5Z"
      fill="white"
    />
    <circle cx="15" cy="10" r="1.5" fill="white" />
    <circle cx="9" cy="10" r="1.5" fill="white" />
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 2C6.47715 2 2 6.47715 2 12V17C2 19.2091 3.79086 21 6 21H18C20.2091 21 22 19.2091 22 17V12C22 6.47715 17.5228 2 12 2ZM6 23C2.68629 23 0 20.3137 0 17V12C0 5.37258 5.37258 0 12 0C18.6274 0 24 5.37258 24 12V17C24 20.3137 21.3137 23 18 23H6Z"
    />
  </svg>
);

export const CloseIcon: React.FC<IconProps> = ({ className }) => (
  <svg
    className={className}
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M6 18L18 6M6 6l12 12"
    />
  </svg>
);

export const MenuIcon: React.FC<IconProps> = ({ className }) => (
  <svg
    className={className}
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M4 6h16M4 12h16M4 18h16"
    />
  </svg>
);

export const SparklesIcon: React.FC<IconProps> = ({ className }) => (
  <svg
    className={className}
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M5 3v4M3 5h4M19 3v4M17 5h4M12 5v2.5M12 16.5V19M8.5 8.5L6 6M15.5 8.5L18 6M8.5 15.5L6 18M15.5 15.5L18 18"
    />
  </svg>
);

export const SendIcon: React.FC<IconProps> = ({ className }) => (
  <svg
    className={className}
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
  >
    <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
  </svg>
);

export const ChatIcon: React.FC<IconProps> = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22C13.8561 22 15.6053 21.5315 17.0962 20.7268L17.2693 20.6218L21.3536 22.4766L20.6218 18.2693L20.5315 18.0962C21.5315 16.6053 22 14.8561 22 13C22 7.47715 17.5228 2 12 2ZM11 8C11 7.44772 11.4477 7 12 7C12.5523 7 13 7.44772 13 8V12C13 12.5523 12.5523 13 12 13C11.4477 13 11 12.5523 11 12V8ZM12 17C12.5523 17 13 16.5523 13 16C13 15.4477 12.5523 15 12 15C11.4477 15 11 15.4477 11 16C11 16.5523 11.4477 17 12 17Z"
    />
  </svg>
);

export const ExpressIcon: React.FC<IconProps> = ({ className }) => (
  <svg
    className={className}
    viewBox="-.9 2.3 623.3 616.8"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      fill="currentColor"
      d="m293.5 3.1c-51 2.5-97.7 16.6-140.4 42.3-23.9 14.4-52.3 38.1-71.2 59.1-56.9 63.6-82.8 136.8-78.8 223 2.4 51.9 16.3 98.1 42.4 141.5 30.8 51.1 82.6 98.2 134.7 122.4 41 19.1 81.8 27.7 130.8 27.7 64.5 0 118.6-15.8 168.5-49.2 30.7-20.5 57.1-45.7 80.1-76.2 43.1-57.4 62.8-123.5 59.3-199.2-2-42.7-10.9-78.9-28.4-115.2-22.3-46.3-54.9-85.6-97.7-117.5-46.4-34.8-102.5-55.4-158.3-58.3-22.6-1.1-26.3-1.2-41-.4zm-73.8 190.8c16.5 4.1 30.9 12.7 43.5 25.9 18.6 19.5 28.9 44.4 32.7 78.4.6 5.4 1.1 12.4 1.1 15.8v6h-172.3l.6 11.2c1.8 33.1 18.7 55.5 48.4 64 10.3 3 32.3 3.2 42.3.5 19.3-5.2 35.8-20.3 38.6-35.3l.6-3.4h38l-.8 3.2c-5.7 26.4-22.4 47.7-47.1 60.2-17.3 8.7-44.4 12.5-68 9.6-24-3-42.6-11.6-58.4-27-16.3-16-25.4-34.2-31.2-62.5-2.9-14.6-3.2-46.5-.5-59.1 6.7-30.9 23.2-57.1 45.6-72.3 12.2-8.3 29-15 42.7-17.1 10-1.5 34.8-.5 44.2 1.9zm171.2 38.6c15.6 22.8 28.7 41.5 29.2 41.5.4 0 13.9-18.5 30-41.1s29.7-41.3 30.3-41.5 11.4-.3 23.9-.2l22.8.3-39.7 53c-21.8 29.1-40.3 54-41.1 55.2-1.4 2.1.7 5.2 43.9 65.5 25 34.8 45.8 63.9 46.2 64.5.6 1-4.6 1.3-24.6 1.3l-25.3-.1-32.9-48.9c-18-27-33.1-49-33.5-49s-15.6 22-33.7 49l-32.9 48.9-23.7.1c-13.1 0-23.8-.2-23.8-.4 0-.3 20-28.5 44.5-62.8s44.3-62.8 44.1-63.4c-.3-.7-18.7-26-41-56.4s-40.6-55.6-40.6-56.1 10.9-.9 24.8-.9h24.7z"
    />
    <path
      fill="currentColor"
      d="m181 225c-14.6 1.9-25.4 7.3-36.1 18-6.3 6.1-8.4 9.2-12.2 17-4.3 8.9-7.7 20.7-7.7 26.4v2.6h131v-3.3c0-5.9-3.8-18.5-8-26.6-9.7-18.7-27.3-31.1-48.4-34-8.4-1.2-10.4-1.2-18.6-.1z"
    />
  </svg>
);

// Generic code icon for languages
export const CodeIcon: React.FC<IconProps> = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M8.5 16.5L3 12L8.5 7.5L9.91 8.91L6.82 12L9.91 15.09L8.5 16.5ZM15.5 16.5L14.09 15.09L17.18 12L14.09 8.91L15.5 7.5L21 12L15.5 16.5Z" />
  </svg>
);

// Database icon
export const DatabaseIcon: React.FC<IconProps> = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M12 3C7.03 3 3 4.12 3 5.5V18.5C3 19.88 7.03 21 12 21C16.97 21 21 19.88 21 18.5V5.5C21 4.12 16.97 3 12 3ZM12 5C15.87 5 19 5.89 19 6.5C19 7.11 15.87 8 12 8C8.13 8 5 7.11 5 6.5C5 5.89 8.13 5 12 5ZM19 18.5C19 19.11 15.87 20 12 20C8.13 20 5 19.11 5 18.5V16.03C7.13 17.24 9.63 17.5 12 17.5C14.37 17.5 16.87 17.24 19 16.03V18.5ZM19 13.47C16.87 14.68 14.37 14.94 12 14.94C9.63 14.94 7.13 14.68 5 13.47V11C7.13 12.21 9.63 12.47 12 12.47C14.37 12.47 16.87 12.21 19 11V13.47Z" />
  </svg>
);

// Cloud/Server icon
export const CloudIcon: React.FC<IconProps> = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M19.35 10.04C18.67 6.59 15.64 4 12 4C9.11 4 6.6 5.64 5.35 8.04C2.34 8.36 0 10.91 0 14C0 17.31 2.69 20 6 20H19C21.76 20 24 17.76 24 15C24 12.36 21.95 10.22 19.35 10.04ZM19 18H6C3.79 18 2 16.21 2 14C2 11.95 3.53 10.24 5.56 10.03L6.63 9.92L7.13 8.97C8.08 7.14 9.94 6 12 6C14.62 6 16.88 7.86 17.39 10.43L17.69 11.93L19.22 12.04C20.78 12.14 22 13.45 22 15C22 16.65 20.65 18 19 18Z" />
  </svg>
);

// Mobile/Phone icon
export const MobileIcon: React.FC<IconProps> = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M17 1H7C5.9 1 5 1.9 5 3V21C5 22.1 5.9 23 7 23H17C18.1 23 19 22.1 19 21V3C19 1.9 18.1 1 17 1ZM17 19H7V5H17V19ZM12 21C11.45 21 11 20.55 11 20C11 19.45 11.45 19 12 19C12.55 19 13 19.45 13 20C13 20.55 12.55 21 12 21Z" />
  </svg>
);

// Tools/Settings icon
export const ToolsIcon: React.FC<IconProps> = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M22.7 19L13.6 9.9C14.5 7.6 14 4.9 12.1 3C10.1 1 7.1 0.6 4.7 1.7L9 6L6 9L1.6 4.7C0.4 7.1 0.9 10.1 2.9 12.1C4.8 14 7.5 14.5 9.8 13.6L18.9 22.7C19.3 23.1 19.9 23.1 20.3 22.7L22.6 20.4C23.1 20 23.1 19.3 22.7 19Z" />
  </svg>
);
