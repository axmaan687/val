import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const reasons = [
  "Your smile makes my worst days better 😊",
  "You understand me like no one else 💕",
  "You are my safe place 🫶",
  "Life feels beautiful with you 🌸"
];

export default function Reasons() {
  return (
    <div className="page">
      <h2>Reasons I Love You ❤️</h2>

      <div className="cards">
        {reasons.map((reason, i) => (
          <motion.div
            key={i}
            className="card"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: i * 0.3 }}
          >
            {reason}
          </motion.div>
        ))}
      </div>

      <Link to="/surprise" className="btn">
        Final Surprise 🎁
      </Link>
    </div>
  );
}
