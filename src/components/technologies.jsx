import { SiSpringboot } from "react-icons/si";
import { FaHtml5, FaCss3, FaJava, FaReact } from "react-icons/fa";
import { motion } from "framer-motion";
import { TECHNOLOGIES } from "../constants";

const ICON_MAP = {
  html: FaHtml5,
  css: FaCss3,
  java: FaJava,
  react: FaReact,
  springboot: SiSpringboot,
};

const iconVariants = (duration) => ({
  initial: { y: -10 },
  animate: {
    y: [10, -10],
    transition: {
      duration: duration,
      ease: "linear",
      repeat: Infinity,
      repeatType: "reverse",
    },
  },
});

const Technologies = () => {
  return (
    <div className="pb-24">
      <motion.h2
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: -100 }}
        transition={{ duration: 1.5 }}
        className="my-20 text-center text-4xl"
      >
        Technologies
      </motion.h2>
      <motion.div
        whileInView={{ opacity: 1, x: 0 }}
        initial={{ opacity: 0, x: -100 }}
        transition={{ duration: 1.5 }}
        className="flex flex-wrap items-center justify-center gap-4"
      >
        {TECHNOLOGIES.map((tech) => {
          const IconComponent = ICON_MAP[tech.icon];
          if (!IconComponent) return null;
          return (
            <motion.div
              key={tech.name}
              initial="initial"
              animate="animate"
              variants={iconVariants(tech.duration)}
              className="p-4"
              title={tech.name}
            >
              <IconComponent className={`text-7xl ${tech.colorClass}`} />
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
};

export default Technologies;
