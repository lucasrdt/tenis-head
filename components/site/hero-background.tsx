"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";

export function HeroBackground({
  imageUrl,
  accentColor,
}: {
  imageUrl: string | null;
  accentColor: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "24%"]);

  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden">
      {imageUrl ? (
        <>
          <motion.div style={{ y }} className="absolute inset-0 h-[130%]">
            <Image
              src={imageUrl}
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover opacity-60"
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/20" />
        </>
      ) : (
        <motion.div style={{ y }} className="absolute inset-0 h-[130%] opacity-30">
          <div
            className="absolute inset-0"
            style={{
              background: `radial-gradient(circle at 30% 40%, ${accentColor}, transparent 60%)`,
            }}
          />
        </motion.div>
      )}
    </div>
  );
}
