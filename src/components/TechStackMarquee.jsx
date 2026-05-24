import React from "react";

const TechStackMarquee = () => {
  // Row 1: Frontend & Core Languages (Scrolls Left)
  const topRow = [
    {
      name: "React.js",
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="w-4 h-4"
        >
          <circle cx="12" cy="12" r="3" />
          <ellipse
            cx="12"
            cy="12"
            rx="10"
            ry="4"
            transform="rotate(30 12 12)"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="10"
            ry="4"
            transform="rotate(150 12 12)"
          />
        </svg>
      ),
    },
    {
      name: "TypeScript",
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
          <path d="M21.5 22H2.5V2h19v20zM11.23 16.27c0-2.31-1.74-3.32-3.87-3.92-1.57-.45-2.09-.9-2.09-1.63 0-.74.69-1.37 1.81-1.37 1.34 0 2.05.69 2.19 1.83h1.74c-.16-1.79-1.39-3.21-3.9-3.21-2.28 0-3.66 1.3-3.66 2.99 0 2.15 1.62 3.16 3.73 3.79 1.69.49 2.22.99 2.22 1.76 0 .86-.81 1.51-2.03 1.51-1.56 0-2.43-.88-2.61-2.14H3.01c.21 2.1 1.69 3.55 4.38 3.55 2.64 0 3.84-1.38 3.84-3.16zM17.5 8.01h-2.11v11.16h-1.84V8.01h-2.11V6.52h6.06v1.49z" />
        </svg>
      ),
    },
    {
      name: "Python",
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
          <path d="M12.01 2.02c-4.99 0-4.8 2.14-4.8 2.14l.01 2.28h4.8v.67H7.3c-2.45 0-2.58 1.6-2.58 2.44 0 2.6.28 3.63 1.48 4.07.69.25 1.54.2 1.54.2l.02-2.11s-.04-1.44 1.41-1.44h4.48s1.6.03 1.6-1.66V4.4c0-2.2-2.26-2.38-3.24-2.38zm-1.8 1.46c.39 0 .7.31.7.7 0 .39-.31.7-.7.7a.7.7 0 0 1-.7-.7c0-.39.31-.7.7-.7zm6.75 6.01c-1.45 0-1.45 1.45-1.45 1.45v2.11h-4.48s-1.6-.03-1.6 1.65v4.25c0 2.2 2.26 2.37 3.24 2.37 4.99 0 4.8-2.13 4.8-2.13l-.01-2.28h-4.8v-.67h4.72c2.45 0 2.58-1.59 2.58-2.43 0-2.6-.28-3.64-1.48-4.08-.69-.25-1.54-.21-1.54-.21l-.02 2.12s.04 1.44-1.41 1.44h.05z" />
        </svg>
      ),
    },
    {
      name: "C",
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="w-4 h-4"
        >
          <path d="M15 6.5A6.5 6.5 0 1 0 15 17.5" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      name: "Redux Toolkit",
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="w-4 h-4"
        >
          <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
        </svg>
      ),
    },
    {
      name: "Tailwind CSS",
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="w-4 h-4"
        >
          <path d="M12 11.08c-1.5 2.15-2.88 4-4.83 4-2 0-3.5-1.5-3.5-3.5 0-2.2 1.94-3.7 4-5l.83-1.5A5.62 5.62 0 0 0 6 4c-3.1 0-5 2.5-5 5.5 0 3.3 2.7 6 6 6 2.5 0 4.38-1.9 6-4.08 1.5-2.15 2.88-4 4.83-4 2 0 3.5 1.5 3.5 3.5 0 2.2-1.94 3.7-4 5l-.83 1.5A5.62 5.62 0 0 0 18 20c3.1 0 5-2.5 5-5.5 0-3.3-2.7-6-6-6-2.5 0-4.38 1.9-6 4.08z" />
        </svg>
      ),
    },
  ];

  // Row 2: Backend & Tools (Scrolls Right)
  const bottomRow = [
    {
      name: "Node.js",
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="w-4 h-4"
        >
          <path d="M12 2L2 7.7v8.6L12 22l10-5.7V7.7L12 2zm0 18.9l-8.3-4.8V8.5L12 3.7l8.3 4.8v7.6L12 20.9z" />
          <path d="M12 15.5L7 12.6V7l5-2.9L17 7v5.6l-5 2.9z" />
        </svg>
      ),
    },
    {
      name: "Express.js",
      icon: <span className="font-bold font-mono text-[11px]">ex</span>,
    },
    {
      name: "MongoDB",
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
          <path d="M12.44 2.19c-.3.2-.55.62-.64 1.15-.35 1.91-1.35 4.31-2.9 6.83-1.8 2.9-2.96 5.57-2.96 7.42 0 1.98 1.16 3.65 3.03 4.41.9.37 2.05.37 2.95 0 1.87-.76 3.03-2.43 3.03-4.41 0-1.85-1.16-4.52-2.96-7.42-1.55-2.52-2.55-4.92-2.9-6.83-.09-.53-.34-.95-.64-1.15zM12 22.5v-10l-1.5-1.5v10.5c.5.3 1 .3 1.5 0z" />
        </svg>
      ),
    },
    {
      name: "SQL",
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="w-4 h-4"
        >
          <ellipse cx="12" cy="5" rx="9" ry="3" />
          <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
          <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
        </svg>
      ),
    },
    {
      name: "Linux",
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="w-4 h-4"
        >
          <path d="M12 2a5 5 0 0 0-5 5v3c0 2-2 3-2 3v3h14v-3s-2-1-2-3V7a5 5 0 0 0-5-5z" />
          <path d="M8 20v1a4 4 0 0 0 8 0v-1" />
        </svg>
      ),
    },
    {
      name: "Git",
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="w-4 h-4"
        >
          <circle cx="18" cy="18" r="3" />
          <circle cx="6" cy="6" r="3" />
          <circle cx="6" cy="18" r="3" />
          <path d="M18 15v-2a3 3 0 0 0-3-3H9M6 9v6" />
        </svg>
      ),
    },
  ];

  // Helper component to render a single pill
  const TechPill = ({ name, icon }) => (
    <div className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-full text-gray-500 hover:text-gray-900 transition-colors cursor-default whitespace-nowrap">
      {icon}
      <span className="text-sm font-medium">{name}</span>
    </div>
  );

  return (
    <div className="w-full py-6 mt-8">
      {/* 1. We inject custom CSS here so you don't have to edit tailwind.config.js */}
      <style>
        {`
          .mask-fade {
            mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
            -webkit-mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
          }
          .animate-scroll-left {
            animation: scroll-left 30s linear infinite;
          }
          .animate-scroll-right {
            animation: scroll-right 30s linear infinite;
          }
          @keyframes scroll-left {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          @keyframes scroll-right {
            0% { transform: translateX(-50%); }
            100% { transform: translateX(0); }
          }
        `}
      </style>

      {/* The main container with the fade mask */}
      <div className="w-full overflow-hidden mask-fade flex flex-col gap-4">
        {/* Row 1: Scrolling Left */}
        {/* hover:[animation-play-state:paused] makes it stop on mouse hover */}
        <div className="flex w-max animate-scroll-left hover:[animation-play-state:paused]">
          {/* We render the list TWICE. When it scrolls by exactly 50%, the second list perfectly replaces the first, creating an infinite loop. */}
          <div className="flex gap-4 px-2">
            {topRow.map((tech, i) => (
              <TechPill key={`top1-${i}`} {...tech} />
            ))}
          </div>
          <div className="flex gap-4 px-2">
            {topRow.map((tech, i) => (
              <TechPill key={`top2-${i}`} {...tech} />
            ))}
          </div>
        </div>

        {/* Row 2: Scrolling Right */}
        <div className="flex w-max animate-scroll-right hover:[animation-play-state:paused]">
          <div className="flex gap-4 px-2">
            {bottomRow.map((tech, i) => (
              <TechPill key={`bot1-${i}`} {...tech} />
            ))}
          </div>
          <div className="flex gap-4 px-2">
            {bottomRow.map((tech, i) => (
              <TechPill key={`bot2-${i}`} {...tech} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TechStackMarquee;
