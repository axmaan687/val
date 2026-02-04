import { motion } from "framer-motion";
import { useState } from "react";

export default function Surprise() {
  const [accepted, setAccepted] = useState(false);
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });

  const moveNoButton = () => {
    setNoPos({
      x: Math.random() * 250 - 125,
      y: Math.random() * 200 - 100,
    });
  };

  return (
    <div className="page">
      {!accepted ? (
        <>
          <motion.h1
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1 }}
          >
            Will You Be My Valentine? 💍❤️
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            You are my today, my tomorrow, and my forever.
          </motion.p>

          <div className="proposal-buttons">
            {/* YES BUTTON */}
            <motion.button
              className="btn yes"
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setAccepted(true)}
            >
              Yes 💖
            </motion.button>

            {/* NO BUTTON */}
            <motion.button
              className="btn no"
              animate={noPos}
              transition={{ type: "spring", stiffness: 300 }}
              onMouseEnter={moveNoButton}
            >
              No 🙈
            </motion.button>
          </div>
        </>
      ) : (
        <>
          <motion.h1
            initial={{ scale: 0 }}
            animate={{ scale: 1.2 }}
            transition={{ duration: 0.8 }}
          >
            Yayyyy!!! 🎉❤️
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            You just made me the happiest person alive 💕  
            <br />
            I love you endlessly 😘
          </motion.p>

          <motion.div
            className="celebration"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            💖 💕 💗 💓 💞 💘
          </motion.div>
        </>
      )}
    </div>
  );
}
