import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  FaBookOpen,
  FaClock,
  FaGlobe,
  FaStar,
  FaArrowRight,
  FaCheckCircle,
  FaLaptopCode,
  FaBook,
  FaCloud,
  FaCode,
} from "react-icons/fa";

const programs = [
  {
    id: 1,
    title: "Free IT Foundation Sessions (Weekends)",
    highlights: [
      "IT basics",
      "Career pathways",
      "Programming fundamentals",
      "Real-time project demo",
      "How to start your IT journey",
    ],
    duration: "2 Days",
    mode: "Online / Offline",
    button: "Register for Free",
  },
  {
    id: 2,
    title: "Advanced Technical Program (Paid)",
    highlights: [
      "Full Stack Web Development (React / Node / APIs)",
      "Cloud Basics (AWS/GCP)",
      "DevOps Essentials",
      "Agile, Jira, Documentation",
      "Project execution with team leads",
      "Version control & code reviews",
    ],
    benefits: [
      "Real-time project portfolio",
      "Experience certificate",
      "Internal project opportunities",
      "Placement support",
      "Eligibility for membership track",
    ],
    button: "Join Advanced Program",
  },
  {
    id: 3,
    title: "Membership Program (For Serious Aspirants)",
    highlights: [
      "Continuous upskilling sessions",
      "Work like a real employee",
      "Mentoring by technical architects",
      "Attend team meetings",
      "Hands-on live project experience",
      "Monthly performance reviews",
      "Resource augmentation consideration",
      "Support for external job opportunities",
    ],
    button: "Apply for Membership",
  },
];

const ProgramsOffer = () => {
  const [expanded, setExpanded] = useState({});
  const maxItems = 3;

  const toggleExpand = (id) => {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // List of IT/Educational icons for background
  const backgroundIcons = [
    { Icon: FaLaptopCode, color: "text-purple-400" },
    { Icon: FaBook, color: "text-yellow-400" },
    { Icon: FaCloud, color: "text-blue-300" },
    { Icon: FaCode, color: "text-green-300" },
  ];

  // Generate random floating icons
  const floatingIcons = Array.from({ length: 40 }).map((_, i) => {
    const randomIcon = backgroundIcons[Math.floor(Math.random() * backgroundIcons.length)];
    const top = Math.random() * 100 + "%";
    const left = Math.random() * 100 + "%";
    const size = Math.floor(Math.random() * 25) + 15;
    const duration = Math.random() * 5 + 3;
    const delay = Math.random() * 5;
    return { ...randomIcon, top, left, size, duration, delay, key: i };
  });

  return (
    <div className="relative px-6 py-16 bg-pink-50 overflow-hidden">

      {/* 🎓 Floating educational/IT icons */}
      {floatingIcons.map((item) => (
        <motion.div
          key={item.key}
          className={`absolute ${item.color}`}
          style={{ top: item.top, left: item.left, fontSize: item.size + "px" }}
          animate={{ y: [0, -20, 0], x: [0, 15, 0], rotate: [0, 360, 0], opacity: [0.3, 0.7, 0.3] }}
          transition={{ duration: item.duration, repeat: Infinity, repeatType: "mirror", delay: item.delay }}
        >
          <item.Icon />
        </motion.div>
      ))}

      {/* Heading */}
      <div className="flex justify-center mb-12 relative z-10">
        <h2 className="text-3xl md:text-4xl font-bold text-pink-600 text-center 
          bg-pink-100 py-3 px-6 rounded-full shadow-md border border-pink-200">
          Programs We Offer
        </h2>
      </div>

      {/* Cards */}
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 relative z-10">
        {programs.map((program) => {
          const isExpanded = expanded[program.id];

          return (
            <motion.div
              key={program.id}
              className="bg-white border border-pink-200 rounded-3xl p-6 shadow-md 
              flex flex-col justify-between h-full hover:shadow-pink-300 hover:-translate-y-2 transition-all duration-300"
              whileHover={{ scale: 1.03 }}
            >
              {/* Title */}
              <h3 className="text-2xl font-semibold mb-4 text-pink-600">
                {program.title}
              </h3>

              {/* Highlights */}
              {program.highlights && (
                <>
                  <div className="flex items-center gap-2 mb-2 text-pink-600 font-semibold">
                    <FaBookOpen /> Highlights
                  </div>

                  <ul className="space-y-2 text-gray-700 mb-2">
                    {(isExpanded ? program.highlights : program.highlights.slice(0, maxItems)).map(
                      (item, index) => (
                        <li key={index} className="flex items-center gap-2">
                          <FaCheckCircle className="text-pink-600" />
                          {item}
                        </li>
                      )
                    )}
                  </ul>

                  {program.highlights.length > maxItems && (
                    <button
                      onClick={() => toggleExpand(program.id)}
                      className="text-pink-500 text-sm font-semibold hover:underline"
                    >
                      {isExpanded ? "See Less" : "See More"}
                    </button>
                  )}
                </>
              )}

              {/* Duration */}
              {program.duration && (
                <p className="text-gray-700 text-sm mb-1 flex items-center gap-2">
                  <FaClock className="text-pink-500" />
                  <strong className="text-pink-600">Duration:</strong> {program.duration}
                </p>
              )}

              {/* Mode */}
              {program.mode && (
                <p className="text-gray-700 text-sm mb-4 flex items-center gap-2">
                  <FaGlobe className="text-pink-500" />
                  <strong className="text-pink-600">Mode:</strong> {program.mode}
                </p>
              )}

              {/* Benefits */}
              {program.benefits && (
                <>
                  <div className="flex items-center gap-2 mt-4 mb-2 text-pink-600 font-semibold">
                    <FaStar /> Program Benefits
                  </div>

                  <ul className="space-y-2 text-gray-700 mb-2">
                    {(isExpanded ? program.benefits : program.benefits.slice(0, maxItems)).map(
                      (item, index) => (
                        <li key={index} className="flex items-center gap-2">
                          <FaStar className="text-pink-500" />
                          {item}
                        </li>
                      )
                    )}
                  </ul>

                  {program.benefits.length > maxItems && (
                    <button
                      onClick={() => toggleExpand(program.id)}
                      className="text-pink-500 text-sm font-semibold hover:underline"
                    >
                      {isExpanded ? "See Less" : "See More"}
                    </button>
                  )}
                </>
              )}

              {/* Button */}
              <button className="w-full bg-pink-600 text-white py-2 rounded-full shadow-md 
                hover:bg-pink-700 transition flex items-center justify-center gap-2 mt-auto">
                {program.button} <FaArrowRight />
              </button>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default ProgramsOffer;
