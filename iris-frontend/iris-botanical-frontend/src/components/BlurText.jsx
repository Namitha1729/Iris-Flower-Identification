import { motion } from "framer-motion";

export default function BlurText({
  text,
  delay = 100,
  animateBy = "words",
  direction = "top",
}) {
  const items = animateBy === "words" ? text.split(" ") : Array.from(text);

  return (
    <motion.span
      style={{
        display: "inline-flex",
        flexWrap: "wrap",
        gap: animateBy === "words" ? "5px" : "0",
      }}
      initial="hidden"
      animate="visible"
      variants={{
        visible: {
          transition: {
            staggerChildren: delay / 1000,
          },
        },
      }}
    >
      {items.map((item, index) => (
        <motion.span
          key={index}
          style={{ display: "inline-block" }}
          variants={{
            hidden: {
              opacity: 0,
              filter: "blur(10px)",
              y: direction === "top" ? -20 : 20,
            },
            visible: {
              opacity: 1,
              filter: "blur(0px)",
              y: 0,
              transition: {
                duration: 0.7,
                ease: "easeOut",
              },
            },
          }}
        >
          {item}
        </motion.span>
      ))}
    </motion.span>
  );
}
