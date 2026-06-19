"use client";

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useUserStore } from '@/store/userStore';
import { useActivityStore } from '@/store/activityStore';
import { Card } from '@/components/ui/Card';
import { ProgressRing } from '@/components/ui/ProgressRing';
import { Button } from '@/components/ui/Button';
import { TrendingUp, TrendingDown, ArrowRight, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './Dashboard.module.css';

export default function Dashboard() {
  const router = useRouter();
  const { isOnboarded, name, ecoScore, archetype, updateScore } = useUserStore();
  const { availableInterventions, dismissIntervention, completeActivity } = useActivityStore();

  useEffect(() => {
    // Basic redirect if not onboarded
    if (!isOnboarded) {
      router.push('/onboarding');
    }
  }, [isOnboarded, router]);

  if (!isOnboarded) return null;

  // Calculate score progress based on max 850
  const scoreProgress = (ecoScore / 850) * 100;

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.greeting}>Hello, {name}</h1>
          <p className={styles.archetypeBadge}>{archetype}</p>
        </div>
      </header>

      <section className={styles.heroSection}>
        <Card glass className={styles.scoreCard}>
          <div className={styles.scoreHeader}>
            <h2>Eco Score</h2>
            <div className={styles.trendIndicator}>
              <TrendingUp size={16} color="var(--primary)" />
              <span className={styles.trendText}>+15 this week</span>
            </div>
          </div>
          
          <div className={styles.scoreVisual}>
            <ProgressRing progress={scoreProgress} size={180} strokeWidth={12}>
              <div className={styles.scoreValue}>
                <motion.span
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  key={ecoScore}
                >
                  {ecoScore}
                </motion.span>
                <span className={styles.scoreMax}>/ 850</span>
              </div>
            </ProgressRing>
          </div>
        </Card>
      </section>

      <section className={styles.interventionsSection}>
        <div className={styles.sectionHeader}>
          <h3>For You Right Now</h3>
        </div>
        
        <div className={styles.interventionsList}>
          <AnimatePresence>
            {availableInterventions.slice(0, 2).map((intervention) => (
              <motion.div
                key={intervention.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
              >
                <Card interactive className={styles.interventionCard}>
                  <button 
                    className={styles.dismissBtn}
                    onClick={(e) => {
                      e.stopPropagation();
                      dismissIntervention(intervention.id);
                    }}
                  >
                    <X size={16} />
                  </button>
                  <div className={styles.intContent}>
                    <h4>{intervention.title}</h4>
                    <p>{intervention.description}</p>
                    
                    <div className={styles.intImpact}>
                      <span className={styles.impactPill}>
                        -{intervention.co2Saved}kg CO₂
                      </span>
                      <span className={styles.impactPillMoney}>
                        Save ₹{intervention.moneySaved}
                      </span>
                    </div>
                  </div>
                  
                  <Button 
                    fullWidth 
                    className={styles.intActionBtn}
                    onClick={() => {
                      completeActivity(intervention);
                      updateScore(intervention.points);
                    }}
                  >
                    Accept Challenge <ArrowRight size={16} />
                  </Button>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
          {availableInterventions.length === 0 && (
            <Card className={styles.emptyState}>
              <p>You're all caught up! Keep up the green habits.</p>
            </Card>
          )}
        </div>
      </section>
    </div>
  );
}
