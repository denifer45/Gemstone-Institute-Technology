import React from "react";
import { motion } from "framer-motion";
import {
  FaUserGraduate,
  FaLaptopCode,
  FaBookOpen,
  FaChalkboardTeacher,
  FaProjectDiagram,
  FaCertificate,
  FaCode,
  FaBullseye,
  FaPython,
  FaJsSquare,
  FaReact,
  FaDatabase,
  FaServer,
  FaHtml5,
  FaCss3Alt,
} from "react-icons/fa";

const itemVariant = {
  hidden: { opacity: 0, y: 20 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12 },
  }),
};

const bgColors = ["#FBB6CE", "#F687B3", "#D8B4FE", "#FDE68A", "#A7F3D0"];

export default function WhoShouldJoin() {
  const joinItems = [
    { icon: <FaUserGraduate />, text: "Freshers seeking real IT skills" },
    { icon: <FaLaptopCode />, text: "Career switchers" },
    { icon: <FaBookOpen />, text: "Candidates preparing for interviews" },
    { icon: <FaChalkboardTeacher />, text: "People without industry exposure" },
    { icon: <FaProjectDiagram />, text: "Students who want real project experience" },
    { icon: <FaCertificate />, text: "Anyone serious about building an IT career" },
  ];

  const achieveItems = [
    { icon: <FaBullseye />, text: "Strong foundation in IT" },
    { icon: <FaLaptopCode />, text: "Real-time project experience" },
    { icon: <FaChalkboardTeacher />, text: "Improved confidence & communication" },
    { icon: <FaProjectDiagram />, text: "Office-style work culture understanding" },
    { icon: <FaCertificate />, text: "Internship / experience letter" },
    { icon: <FaCode />, text: "Better chances for placements" },
  ];

  const bgIcons = [
    <FaBookOpen />,
    <FaLaptopCode />,
    <FaChalkboardTeacher />,
    <FaProjectDiagram />,
    <FaPython />,
    <FaJsSquare />,
    <FaReact />,
    <FaDatabase />,
    <FaServer />,
    <FaHtml5 />,
    <FaCss3Alt />,
  ];

  return (
    <div
  className="
    relative w-full
    h-auto
    flex flex-col items-center
    justify-start
    bg-gradient-to-b from-pink-100 via-pink-50 to-pink-100
    p-4 md:p-6
    overflow-hidden
  "
>

      {/* Background floating icons (hidden on very small screens) */}
      {bgIcons.map((icon, idx) => (
        <motion.div
          key={idx}
          className="absolute pointer-events-none hidden sm:block"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            color: bgColors[Math.floor(Math.random() * bgColors.length)],
            fontSize: `${16 + Math.random() * 24}px`,
            opacity: 0.6,
            zIndex: 0,
          }}
          animate={{
            y: [0, -10 + Math.random() * 20, 0],
            rotate: [0, 15, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 5 + Math.random() * 5,
          }}
        >
          {icon}
        </motion.div>
      ))}

      {/* Cards */}
      <div className="flex flex-col md:flex-row gap-4 md:gap-6 w-full max-w-6xl justify-center z-10">
        {/* Who Should Join */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45 }}
          className="flex-1 bg-white/90 p-4 md:p-6 rounded-2xl shadow-lg border border-pink-100"
        >
          <h2 className="text-pink-600 text-2xl font-bold text-center mb-5">
            Who Should Join?
          </h2>

          <div className="space-y-3">
            {joinItems.map((item, index) => (
              <motion.div
                key={index}
                custom={index}
                variants={itemVariant}
                initial="hidden"
                animate="visible"
                whileHover={{ scale: 1.02 }}
                className="flex items-center gap-4 bg-white p-3 rounded-lg shadow-sm"
              >
                <motion.div
                  whileHover={{ rotate: 15 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="text-pink-500 text-2xl"
                >
                  {item.icon}
                </motion.div>
                <p className="text-black-700 text-md font-medium">
                  {item.text}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* What You Will Achieve */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45, delay: 0.2 }}
          className="flex-1 bg-white/90 p-4 md:p-6 rounded-2xl shadow-lg border border-pink-100"
        >
          <h2 className="text-pink-600 text-2xl font-bold text-center mb-5">
            What You Will Achieve
          </h2>

          <div className="space-y-3">
            {achieveItems.map((item, index) => (
              <motion.div
                key={index}
                custom={index}
                variants={itemVariant}
                initial="hidden"
                animate="visible"
                whileHover={{ scale: 1.02 }}
                className="flex items-center gap-4 bg-white p-3 rounded-lg shadow-sm"
              >
                <motion.div
                  whileHover={{ rotate: 15 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="text-pink-500 text-2xl"
                >
                  {item.icon}
                </motion.div>
                <p className="text-black-700 text-md font-medium">
                  {item.text}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
