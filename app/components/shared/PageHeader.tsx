"use client";

import { motion } from "motion/react";

interface Props {
  title: string;
  bgImage: string;
}

export default function PageHeader({ title, bgImage }: Props) {
  return (
    <div
      className="page-header-inner"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <div className="overlay" />
      <div className="ws-container w-full">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          {title}
        </motion.h1>
      </div>
    </div>
  );
}
