import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const FOOD_ITEMS = ["🥑", "🥗", "🧪", "🍎", "🧀", "🧈", "🍅", "🥦", "🍣", "🍛"];

export default function FoodBackground() {
  const [items, setItems] = useState([]);
  const [nodes, setNodes] = useState([]);

  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleSync = (e) => setMousePos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", handleSync);
    
    // Generate Food Nodes
    const newItems = Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      icon: FOOD_ITEMS[i % FOOD_ITEMS.length],
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: 30 + Math.random() * 20,
      duration: 25 + Math.random() * 20,
      delay: Math.random() * -20,
      factor: 15 + Math.random() * 25, // parallax factor
    }));
    
    const newNodes = Array.from({ length: 30 }).map((_, i) => ({
      id: `node-${i}`,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: 2 + Math.random() * 4,
      duration: 10 + Math.random() * 15,
      factor: 40 + Math.random() * 40,
    }));

    setItems(newItems);
    setNodes(newNodes);
    return () => window.removeEventListener("mousemove", handleSync);
  }, []);

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: -1,
        overflow: "hidden",
        pointerEvents: "none",
        background: "radial-gradient(circle at 50% 50%, #2b1d0e 0%, #0a0a0a 100%)",
      }}
    >
      {/* Moving Molecular Nodes (Parallax) */}
      {nodes.map((node) => (
        <motion.div
          key={node.id}
          animate={{
            x: (mousePos.x - window.innerWidth / 2) / node.factor,
            y: (mousePos.y - window.innerHeight / 2) / node.factor,
            opacity: [0.1, 0.4, 0.1],
          }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          style={{
            position: "absolute",
            left: `${node.x}vw`,
            top: `${node.y}vh`,
            width: `${node.size}px`,
            height: `${node.size}px`,
            borderRadius: "50%",
            background: "var(--amber-400)",
            boxShadow: "0 0 10px var(--amber-500)",
          }}
        />
      ))}

      {/* Moving Food Entities (Parallax + Float) */}
      {items.map((item) => (
        <motion.div
          key={item.id}
          animate={{
            x: (mousePos.x - window.innerWidth / 2) / item.factor,
            y: (mousePos.y - window.innerHeight / 2) / item.factor,
            opacity: [0, 0.6, 0.6, 0],
            rotate: [0, 360],
          }}
          transition={{
            x: { duration: 0.5, ease: "easeOut" },
            y: { duration: 0.5, ease: "easeOut" },
            rotate: { duration: item.duration, repeat: Infinity, ease: "linear" },
            opacity: { duration: 5, repeat: Infinity, ease: "easeInOut", delay: Math.abs(item.delay) }
          }}
          style={{
            position: "absolute",
            left: `${item.x}vw`,
            top: `${item.y}vh`,
            fontSize: `${item.size}px`,
            filter: "drop-shadow(0 0 12px rgba(251,191,36,0.25))",
            zIndex: 0,
          }}
        >
          <div style={{ position: "relative" }}>
            {item.icon}
            <div style={{
              position: "absolute",
              inset: "-12px",
              border: "1px dashed rgba(251,191,36,0.25)",
              borderRadius: "50%",
              animation: "spin-slow 15s linear infinite"
            }} />
          </div>
        </motion.div>
      ))}

      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(to bottom, transparent 0%, rgba(10,10,10,0.4) 100%)",
          zIndex: 1,
        }}
      />
    </div>
  );
}
