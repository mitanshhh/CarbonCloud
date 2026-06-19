"use client";
import React from 'react';
import { MOCK_HISTORY, MOCK_CATEGORIES } from '@/services/mockData';
import { useUserStore } from '@/store/userStore';
import { Card } from '@/components/ui/Card';
import { motion } from 'framer-motion';
import styles from './Insights.module.css';

export default function Insights() {
  const { baselineCarbon } = useUserStore();
  
  const maxCo2 = Math.max(...MOCK_HISTORY.map(h => h.co2), baselineCarbon);

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Insights</h1>
        <p className={styles.subtitle}>Understand your footprint trends.</p>
      </header>

      <div className={styles.grid}>
        <Card glass className={styles.chartCard}>
          <h3 className={styles.cardTitle}>6-Month History</h3>
          <p className={styles.cardDesc}>Your monthly CO₂ emissions (kg)</p>
          <div className={styles.barChart}>
            {MOCK_HISTORY.map((data, i) => {
              const heightPercentage = (data.co2 / maxCo2) * 100;
              return (
                <div key={data.month} className={styles.barWrapper}>
                  <span className={styles.barValue}>{data.co2}</span>
                  <div className={styles.barContainer}>
                    <motion.div 
                      className={styles.bar}
                      initial={{ height: 0 }}
                      animate={{ height: `${heightPercentage}%` }}
                      transition={{ delay: i * 0.1, duration: 0.8, type: 'spring' }}
                    />
                  </div>
                  <span className={styles.barLabel}>{data.month}</span>
                </div>
              );
            })}
          </div>
        </Card>

        <Card glass className={styles.categoryCard}>
          <h3 className={styles.cardTitle}>Emissions by Category</h3>
          <div className={styles.categoryList}>
            {MOCK_CATEGORIES.map((cat, i) => (
              <div key={cat.name} className={styles.categoryRow}>
                <div className={styles.catHeader}>
                  <span className={styles.catName}>{cat.name}</span>
                  <span className={styles.catValue}>{cat.value}%</span>
                </div>
                <div className={styles.progressTrack}>
                  <motion.div 
                    className={styles.progressFill}
                    style={{ backgroundColor: cat.color }}
                    initial={{ width: 0 }}
                    animate={{ width: `${cat.value}%` }}
                    transition={{ delay: 0.4 + i * 0.1, duration: 0.8 }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
