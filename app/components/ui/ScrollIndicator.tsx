"use client";

import React from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

const ScrollIndicator: React.FC = () => {
  return (
    <motion.div
      animate={{ y: [0, 10, 0] }}
      transition={{ duration: 2, repeat: Infinity }}
      className="flex flex-col items-center justify-center"
    >
      <p className="text-body-sm text-soft-gray mb-2">Scroll</p>
      <ChevronDown size={20} className="text-charcoal" />
    </motion.div>
  );
};

export default ScrollIndicator;
