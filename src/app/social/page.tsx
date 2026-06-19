"use client";
import React from 'react';
import { MOCK_CHALLENGES } from '@/services/mockData';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Users, Target, Clock } from 'lucide-react';
import { motion } from 'framer-motion';
import styles from './Social.module.css';

export default function Social() {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Social Contracts</h1>
        <p className={styles.subtitle}>Team up and reduce emissions together.</p>
      </header>

      <div className={styles.grid}>
        {MOCK_CHALLENGES.map((challenge, i) => {
          const progressPercent = (challenge.current / challenge.target) * 100;
          return (
            <motion.div 
              key={challenge.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <Card glass interactive className={styles.challengeCard}>
                <div className={styles.cardHeader}>
                  <h3 className={styles.challengeTitle}>{challenge.title}</h3>
                  <span className={styles.badge}>
                    <Users size={14} /> {challenge.participants}
                  </span>
                </div>
                
                <div className={styles.stats}>
                  <div className={styles.stat}>
                    <Target size={16} className={styles.icon} />
                    <span>{challenge.current} / {challenge.target} kg</span>
                  </div>
                  <div className={styles.stat}>
                    <Clock size={16} className={styles.icon} />
                    <span>{challenge.daysLeft} days left</span>
                  </div>
                </div>

                <div className={styles.progressBar}>
                  <motion.div 
                    className={styles.progressFill} 
                    initial={{ width: 0 }}
                    animate={{ width: `${progressPercent}%` }}
                    transition={{ duration: 1, delay: 0.2 }}
                  />
                </div>

                <Button fullWidth variant="secondary" className={styles.actionBtn}>
                  Join Challenge
                </Button>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
