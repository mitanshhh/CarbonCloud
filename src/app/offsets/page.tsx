"use client";
import React from 'react';
import { MOCK_OFFSETS } from '@/services/mockData';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { MapPin, Info } from 'lucide-react';
import { motion } from 'framer-motion';
import styles from './Offsets.module.css';

export default function Offsets() {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Offset Marketplace</h1>
        <p className={styles.subtitle}>Fund verified environmental projects globally.</p>
      </header>

      <div className={styles.grid}>
        {MOCK_OFFSETS.map((offset, i) => (
          <motion.div 
            key={offset.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card glass interactive className={styles.offsetCard}>
              <div 
                className={styles.imageHeader}
                style={{ backgroundImage: `url(${offset.image})` }}
              />
              <div className={styles.content}>
                <h3 className={styles.projectTitle}>{offset.title}</h3>
                
                <div className={styles.location}>
                  <MapPin size={14} />
                  <span>{offset.location}</span>
                </div>

                <div className={styles.impact}>
                  <Info size={14} className={styles.infoIcon} />
                  <span>{offset.impact}</span>
                </div>

                <div className={styles.funding}>
                  <div className={styles.fundingHeader}>
                    <span>Funding Progress</span>
                    <span>{offset.progress}%</span>
                  </div>
                  <div className={styles.progressBar}>
                    <motion.div 
                      className={styles.progressFill}
                      initial={{ width: 0 }}
                      animate={{ width: `${offset.progress}%` }}
                      transition={{ duration: 1, delay: 0.3 }}
                    />
                  </div>
                </div>

                <div className={styles.footer}>
                  <div className={styles.price}>
                    <span className={styles.currency}>₹</span>
                    <span className={styles.amount}>{offset.price}</span>
                  </div>
                  <Button variant="primary">Fund Project</Button>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
