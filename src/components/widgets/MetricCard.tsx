'use client';

import React from 'react';
import styles from './MetricCard.module.css';

interface MetricCardProps {
    label: string;
    value: string | number;
    unit?: string;
    trend?: 'up' | 'down' | 'stable';
    color?: string;
    icon?: string;
}

const MetricCard: React.FC<MetricCardProps> = ({ label, value, unit, trend, color, icon }) => {
    return (
        <div className={styles.card} style={{ '--accent': color } as React.CSSProperties}>
            <div className={styles.header}>
                <span className={styles.icon}>{icon}</span>
                <span className={styles.label}>{label}</span>
            </div>
            <div className={styles.body}>
                <span className={styles.value}>{value}</span>
                {unit && <span className={styles.unit}>{unit}</span>}
            </div>
            {trend && (
                <div className={`${styles.trend} ${styles[trend]}`}>
                    {trend === 'up' ? '↗' : trend === 'down' ? '↘' : '→'}
                    <span>{trend === 'up' ? 'Increase' : trend === 'down' ? 'Decrease' : 'Stable'}</span>
                </div>
            )}
        </div>
    );
};

export default MetricCard;
