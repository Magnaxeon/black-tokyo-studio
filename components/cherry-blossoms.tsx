"use client";

import { useEffect, useState, useRef } from "react";

interface Petal {
  id: number;
  x: number;
  y: number;
  rotation: number;
  speed: number;
  size: number;
}

export function CherryBlossoms() {
  const [petals, setPetals] = useState<Petal[]>([]);
  const requestRef = useRef<number | null>(null);
  const petalRefs = useRef<(HTMLDivElement | null)[]>([]);
  const petalsData = useRef<Petal[]>([]);

  useEffect(() => {
    const initialPetals: Petal[] = [];
    for (let i = 0; i < 15; i++) {
      initialPetals.push({
        id: i,
        x: Math.random() * window.innerWidth,
        y: Math.random() * -500,
        rotation: Math.random() * 360,
        speed: Math.random() * 2 + 1,
        size: Math.random() * 20 + 10,
      });
    }
    setPetals(initialPetals);
    petalsData.current = initialPetals;

    const animate = () => {
      petalsData.current.forEach((petal, index) => {
        // Update logic optimized for ~60fps (vs original 20fps)
        // Original speed factor was 1 per 50ms. Now we run ~16ms.
        // So we divide changes by 3 to maintain approximate speed.
        const speedFactor = 0.33;

        petal.y =
          petal.y > window.innerHeight
            ? -50
            : petal.y + petal.speed * speedFactor;
        petal.x = petal.x + Math.sin(petal.y * 0.01) * 0.5 * speedFactor;
        petal.rotation = petal.rotation + 1 * speedFactor;

        const el = petalRefs.current[index];
        if (el) {
          el.style.transform = `translate(${petal.x}px, ${petal.y}px) rotate(${petal.rotation}deg)`;
        }
      });
      requestRef.current = requestAnimationFrame(animate);
    };

    requestRef.current = requestAnimationFrame(animate);

    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      {petals.map((petal, index) => (
        <div
          key={petal.id}
          ref={(el) => {
            petalRefs.current[index] = el;
          }}
          className="absolute text-pink-300 opacity-70"
          style={{
            // Initial render position, subsequent updates happen via ref
            transform: `translate(${petal.x}px, ${petal.y}px) rotate(${petal.rotation}deg)`,
            fontSize: `${petal.size}px`,
            willChange: "transform",
          }}
        >
          🌸
        </div>
      ))}
    </div>
  );
}
