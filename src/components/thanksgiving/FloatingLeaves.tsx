import { motion } from "framer-motion";
import { Leaf } from "lucide-react";

interface LeafProps {
  delay: number;
  duration: number;
  x: string;
}

function FloatingLeaf({ delay, duration, x }: LeafProps) {
  return (
    <motion.div
      initial={{ y: -100, x: x, opacity: 0, rotate: 0 }}
      animate={{
        y: "100vh",
        opacity: [0, 1, 1, 0],
        rotate: 360,
      }}
      transition={{
        delay,
        duration,
        repeat: Infinity,
        ease: "linear",
        opacity: {
          times: [0, 0.1, 0.9, 1],
        },
      }}
      className="absolute pointer-events-none"
      style={{ left: x }}
    >
      <Leaf className="text-orange-400" size={24} fill="currentColor" />
    </motion.div>
  );
}

export default function FloatingLeaves() {
  const leaves = [
    { delay: 0, duration: 15, x: "10%" },
    { delay: 2, duration: 18, x: "25%" },
    { delay: 4, duration: 16, x: "45%" },
    { delay: 1, duration: 20, x: "60%" },
    { delay: 3, duration: 17, x: "75%" },
    { delay: 5, duration: 19, x: "90%" },
    { delay: 6, duration: 21, x: "15%" },
    { delay: 7, duration: 16, x: "35%" },
    { delay: 8, duration: 18, x: "55%" },
    { delay: 9, duration: 20, x: "80%" },
  ];

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {leaves.map((leaf, index) => (
        <FloatingLeaf key={index} {...leaf} />
      ))}
    </div>
  );
}
