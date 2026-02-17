'use client';

import React from 'react';
import Sidebar from './Sidebar';
import styles from './DashboardLayout.module.css';

interface DashboardLayoutProps {
    children: React.ReactNode;
    currentView: string;
    onNavigate: (view: string) => void;
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children, currentView, onNavigate }) => {
    return (
        <div className={styles.container}>
            <Sidebar currentView={currentView} onNavigate={onNavigate} />
            <main className={styles.main}>
                <header className={styles.header}>
                    <div className={styles.searchBox}>
                        <span className={styles.searchIcon}>🔍</span>
                        <input type="text" placeholder="Search neural nodes..." className={styles.searchInput} />
                    </div>
                    <div className={styles.userProfile}>
                        <div className={styles.notification}>🔔</div>
                        <div className={styles.avatar}>KG</div>
                    </div>
                </header>
                <div className={styles.content}>
                    {children}
                </div>
            </main>
        </div>
    );
};

export default DashboardLayout;
