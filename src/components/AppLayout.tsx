"use client";
import React from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { Home, Zap, BarChart2, Users, Leaf } from 'lucide-react';
import styles from './AppLayout.module.css';
import { motion } from 'framer-motion';

const NAV_ITEMS = [
  { path: '/', icon: Home, label: 'Dashboard' },
  { path: '/action-feed', icon: Zap, label: 'Actions' },
  { path: '/insights', icon: BarChart2, label: 'Insights' },
  { path: '/social', icon: Users, label: 'Social' },
  { path: '/offsets', icon: Leaf, label: 'Offsets' },
];

export const AppLayout = ({ children }: { children: React.ReactNode }) => {
  const pathname = usePathname();
  const router = useRouter();

  if (pathname === '/onboarding') {
    return <>{children}</>;
  }

  return (
    <div className={styles.layout}>
      <nav className={styles.sidebar}>
        <div className={styles.logo}>
          <Leaf className={styles.logoIcon} />
          <span>CarbonOS</span>
        </div>
        <div className={styles.navLinks}>
          {NAV_ITEMS.map(({ path, icon: Icon, label }) => {
            const isActive = pathname === path;
            return (
              <button 
                key={path} 
                onClick={() => router.push(path)}
                className={`${styles.navItem} ${isActive ? styles.active : ''}`}
              >
                <Icon size={20} />
                <span className={styles.navLabel}>{label}</span>
                {isActive && (
                  <motion.div layoutId="activeNav" className={styles.activeIndicator} />
                )}
              </button>
            )
          })}
        </div>
      </nav>
      
      <main className={styles.mainContent}>
        {children}
      </main>

      <nav className={styles.bottomNav}>
        {NAV_ITEMS.map(({ path, icon: Icon }) => (
          <button 
            key={path} 
            onClick={() => router.push(path)}
            className={`${styles.bottomNavItem} ${pathname === path ? styles.bottomActive : ''}`}
          >
            <Icon size={24} />
          </button>
        ))}
      </nav>
    </div>
  );
}
