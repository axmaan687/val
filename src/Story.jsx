import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function Story() {
  return (
    <div className="page">
      <motion.h2
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
      >
        Our Story 💞
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        From the moment you entered my life, everything changed.
        You brought love, laughter, and meaning into my world.
      </motion.p>

      <Link to="/reasons" className="btn">
        Why I Love You 💖
      </Link>
    </div>
  );
}
