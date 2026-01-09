import React from 'react';
import { motion } from 'framer-motion';
interface AdPlacementProps {
  format?: 'banner' | 'rectangle' | 'sidebar';
  className?: string;
}
export function AdPlacement({
  format = 'banner',
  className = ''
}: AdPlacementProps) {
  const dimensions = {
    banner: 'h-[90px] w-full max-w-[728px]',
    rectangle: 'h-[250px] w-[300px]',
    sidebar: 'h-[600px] w-[300px]'
  };
  return <motion.div initial={{
    opacity: 0
  }} animate={{
    opacity: 1
  }} transition={{
    duration: 0.5
  }} className={`flex items-center justify-center bg-[#1a1a1a] border border-dashed border-[#333] rounded-lg mx-auto overflow-hidden ${dimensions[format]} ${className}`} role="complementary" aria-label="Advertisement">
      <div className="text-center">
        <span className="block text-xs font-medium text-[#444] uppercase tracking-widest mb-1">
          Advertisement
        </span>
        <span className="text-[#333] text-sm">Ad Space ({format})</span>
      </div>
    </motion.div>;
}