import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import FloatingHearts from "./FloatingHearts.jsx";


export default function Home() {
  return (
    <div className="page">
      <FloatingHearts />
      <motion.h1
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5 }}
      >
        Happy Valentine’s Day ❤️
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        This little website is made just for you 💕
      </motion.p>

      <Link to="/story" className="btn">
        Our Story 🌹
      </Link>
    </div>
  );
}
