"use client";
import React from 'react';
import { useActivityStore } from '@/store/activityStore';
import { Card } from '@/components/ui/Card';
import { CheckCircle2, Award } from 'lucide-react';
import { motion } from 'framer-motion';
import styles from './ActionFeed.module.css';

export default function ActionFeed() {
  const { completedActivities } = useActivityStore();

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Your Impact Journey</h1>
        <p className={styles.subtitle}>Review the positive changes you've made.</p>
      </header>
      
      {completedActivities.length === 0 ? (
        <Card className={styles.emptyState}>
          <Award size={48} className={styles.emptyIcon} />
          <h2>No actions completed yet</h2>
          <p>Check your dashboard for new recommendations and start your journey today!</p>
        </Card>
      ) : (
        <div className={styles.timeline}>
          {completedActivities.map((activity, index) => (
            <motion.div 
              key={`${activity.id}-${index}`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card glass className={styles.actionCard}>
                <div className={styles.iconWrapper}>
                  <CheckCircle2 color="var(--primary)" size={28} />
                </div>
                <div className={styles.actionDetails}>
                  <h3>{activity.title}</h3>
                  <div className={styles.impact}>
                    <span className={styles.co2Text}>Saved {activity.co2Saved}kg CO₂</span>
                    <span className={styles.dot}>•</span>
                    <span className={styles.ptsText}>Earned {activity.points} pts</span>
                  </div>
                  <div className={styles.dateText}>
                    {new Date(activity.completedAt!).toLocaleDateString(undefined, {
                      weekday: 'long', year: 'numeric', month: 'short', day: 'numeric'
                    })}
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
