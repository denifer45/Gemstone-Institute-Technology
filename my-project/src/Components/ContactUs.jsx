import { motion } from "framer-motion";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
  FaPhone,
  FaEnvelope,
  FaWhatsapp,
  FaGlobe,
  FaMapMarkerAlt,
  FaPaperPlane,
} from "react-icons/fa";

export default function ContactUs() {
  return (
    <div
      className="
        w-full
        bg-gradient-to-br from-pink-100 via-purple-100 to-pink-50
        flex flex-col items-center
        p-4 md:p-6
        h-auto
      "
    >
      {/* ================= CONTACT CARD ================= */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="
          w-full max-w-7xl
          bg-white shadow-2xl rounded-3xl
          p-4 md:p-6
          flex flex-col md:flex-row
          gap-6 md:gap-10
          border border-pink-200/60
        "
      >
        {/* Left Section */}
        <div className="w-full md:w-1/2 p-4 md:p-6 md:border-r border-pink-200/50 flex flex-col gap-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-pink-600 mb-3">
              Send Us a Message
            </h2>
            <p className="text-gray-600">
              We would love to hear from you.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <motion.input
              whileFocus={{ scale: 1.02 }}
              type="text"
              placeholder="Your Name"
              className="border p-3 rounded-xl focus:ring-2 focus:ring-pink-400 outline-none"
            />
            <motion.input
              whileFocus={{ scale: 1.02 }}
              type="email"
              placeholder="Your Email"
              className="border p-3 rounded-xl focus:ring-2 focus:ring-pink-400 outline-none"
            />
            <motion.textarea
              whileFocus={{ scale: 1.02 }}
              rows="4"
              placeholder="Your Message"
              className="border p-3 rounded-xl focus:ring-2 focus:ring-pink-400 outline-none"
            />
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="
              w-full flex items-center justify-center gap-2
              bg-pink-600 text-white
              py-3 rounded-xl text-lg font-semibold
              shadow hover:bg-pink-700 transition
            "
          >
            <FaPaperPlane /> Send Message
          </motion.button>
        </div>

        {/* Right Section */}
        <div className="w-full md:w-1/2 p-4 md:p-6 flex flex-col gap-6">
          <h2 className="text-2xl md:text-3xl font-extrabold text-pink-600">
            Contact Details
          </h2>

          <div className="flex flex-col gap-4 text-base md:text-lg">
            <div className="flex items-center gap-3">
              <FaPhone className="text-green-600 text-2xl" />
              +91 93630 23561 / +91 93630 23562
            </div>

            <div className="flex items-center gap-3">
              <FaEnvelope className="text-red-600 text-2xl" />
              info@gemvarna.com
            </div>

            <a
              href="https://wa.me/919363023562"
              className="flex items-center gap-3 hover:text-green-600 transition"
              target="_blank"
              rel="noreferrer"
            >
              <FaWhatsapp className="text-green-600 text-2xl" />
              Chat on WhatsApp
            </a>

            <a
              href="https://www.gemvarna.com"
              className="flex items-center gap-3 hover:text-pink-600 transition"
              target="_blank"
              rel="noreferrer"
            >
              <FaGlobe className="text-blue-600 text-2xl" />
              www.gemvarna.com
            </a>

            <div className="flex items-center gap-3">
              <FaMapMarkerAlt className="text-purple-600 text-2xl" />
              Chennai – Tiruvottiyur
            </div>
          </div>

          {/* Social Icons */}
          <div className="flex gap-4 mt-2">
            <a
              href="https://www.facebook.com/profile.php?id=61583833986439"
              target="_blank"
              rel="noreferrer"
              className="bg-blue-600 p-3 rounded-full text-white"
            >
              <FaFacebookF />
            </a>
            <a
              href="http://instagram.com/gemvarna"
              target="_blank"
              rel="noreferrer"
              className="bg-gradient-to-tr from-pink-500 to-purple-600 p-3 rounded-full text-white"
            >
              <FaInstagram />
            </a>
            <a
              href="https://www.linkedin.com/company/gemvarna-tech-pvt-limited/"
              target="_blank"
              rel="noreferrer"
              className="bg-blue-700 p-3 rounded-full text-white"
            >
              <FaLinkedinIn />
            </a>
            <a
              href="https://youtube.com/@gemvarnatech"
              target="_blank"
              rel="noreferrer"
              className="bg-red-600 p-3 rounded-full text-white"
            >
              <FaYoutube />
            </a>
          </div>
        </div>
      </motion.div>

      {/* ================= MAP SECTION ================= */}
      <div className="w-full max-w-7xl mt-6 md:mt-10 bg-white rounded-3xl shadow-2xl border border-pink-200/60 overflow-hidden">
        <div className="w-full h-[280px] md:h-[450px]">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d7038.722597849554!2d80.226407!3d12.906382!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x426fa7464b5a8535%3A0x74fb9d1467efce76!2sGemstone%20Communications!5e1!3m2!1sen!2sin!4v1765794236007!5m2!1sen!2sin"
            className="w-full h-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </div>
  );
}
