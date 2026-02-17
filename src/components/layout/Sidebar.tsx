'use client';

import React from 'react';
import styles from './Sidebar.module.css';

interface SidebarProps {
    currentView: string;
    onNavigate: (view: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, onNavigate }) => {
    const navItems = [
        { id: 'dashboard', label: 'Dashboard', icon: '⚡' },
        { id: 'knowledge', label: 'Knowledge Base', icon: '🧠' },
        { id: 'simulation', label: 'Simulation Pro', icon: '🤖' },
        { id: 'community', label: 'Community Lab', icon: '🌐' },
        { id: 'analytics', label: 'Analytics', icon: '📊' },
        { id: 'settings', label: 'Settings', icon: '⚙️' },
    ];

    return (
        <aside className={styles.sidebar}>
            <div className={styles.logo}>
                <div className={styles.logoIcon}></div>
                <span className="neon-text">NEUBRAIN</span>
            </div>

            <nav className={styles.nav}>
                {navItems.map((item) => (
                    <div
                        key={item.id}
                        className={`${styles.navItem} ${currentView === item.id ? styles.active : ''}`}
                        onClick={() => onNavigate(item.id)}
                    >
                        <span className={styles.icon}>{item.icon}</span>
                        <span>{item.label}</span>
                    </div>
                ))}
            </nav>

            <div className={styles.footer}>
                <div className={styles.statusIndicator}>
                    <div className={styles.statusDot}></div>
                    <span>SYSTEM ONLINE</span>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
