'use client';

import styles from '@/app/header.module.scss';
import { CalendarFold } from 'lucide-react';
import { motion } from 'motion/react';

export default function TitleHeader() {
  return (
    <motion.div
      className={`is-flex-grow-1 ${styles.title}`}
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
    >
      <CalendarFold />
      <strong className="ml-2">Picktime</strong>
    </motion.div>
  );
}
