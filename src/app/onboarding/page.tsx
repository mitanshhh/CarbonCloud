"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useUserStore, Archetype } from '@/store/userStore';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import styles from './Onboarding.module.css';

const questions = [
  {
    id: 'name',
    title: "Welcome to CarbonOS. What's your name?",
    type: 'input'
  },
  {
    id: 'transport',
    title: "How do you usually get around?",
    options: ["I drive a car", "Public transit", "I walk or bike", "I work remotely"]
  },
  {
    id: 'flights',
    title: "How often do you fly?",
    options: ["Frequently (5+ times/yr)", "Occasionally (1-4 times/yr)", "Rarely or never"]
  },
  {
    id: 'diet',
    title: "What best describes your diet?",
    options: ["Meat heavy", "Balanced (Meat & Veg)", "Vegetarian", "Vegan"]
  },
  {
    id: 'shopping',
    title: "How do you approach shopping?",
    options: ["I love buying new things", "I buy what I need", "I thrift and buy sustainable"]
  }
];

export default function Onboarding() {
  const router = useRouter();
  const { setName, setArchetype } = useUserStore();
  const [currentStep, setCurrentStep] = useState(0);
  const [nameInput, setNameInput] = useState('');
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const handleNext = () => {
    if (currentStep === 0 && nameInput.trim()) {
      setName(nameInput);
    }
    
    if (currentStep < questions.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      finishOnboarding();
    }
  };

  const handleOptionSelect = (option: string) => {
    const qId = questions[currentStep].id;
    setAnswers(prev => ({ ...prev, [qId]: option }));
    
    // Auto advance
    setTimeout(() => {
      handleNext();
    }, 400);
  };

  const finishOnboarding = () => {
    // Determine archetype based on answers
    let archetype: Archetype = 'Urban Commuter';
    
    if (answers['flights']?.includes('Frequently')) {
      archetype = 'Frequent Flyer';
    } else if (answers['diet']?.includes('Vegetarian') || answers['diet']?.includes('Vegan')) {
      archetype = 'Home Chef';
    } else if (answers['shopping']?.includes('thrift')) {
      archetype = 'Conscious Shopper';
    } else if (answers['transport']?.includes('transit') || answers['transport']?.includes('walk')) {
      archetype = 'Student Saver';
    }

    setArchetype(archetype);
    router.push('/');
  };

  const q = questions[currentStep];

  return (
    <div className={styles.container}>
      <div className={styles.progressBar}>
        <motion.div 
          className={styles.progressFill}
          initial={{ width: 0 }}
          animate={{ width: `${((currentStep + 1) / questions.length) * 100}%` }}
        />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
          className={styles.questionWrapper}
        >
          <h1 className={styles.title}>{q.title}</h1>
          
          <div className={styles.content}>
            {q.type === 'input' ? (
              <div className={styles.inputGroup}>
                <input 
                  type="text"
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  placeholder="Your name"
                  className={styles.input}
                  onKeyDown={(e) => e.key === 'Enter' && handleNext()}
                  autoFocus
                />
                <Button size="lg" onClick={handleNext} disabled={!nameInput.trim()}>
                  Continue
                </Button>
              </div>
            ) : (
              <div className={styles.optionsGrid}>
                {q.options?.map((opt) => (
                  <Card 
                    key={opt}
                    interactive
                    onClick={() => handleOptionSelect(opt)}
                    className={`${styles.optionCard} ${answers[q.id] === opt ? styles.selected : ''}`}
                  >
                    {opt}
                  </Card>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
