'use client';

import React from 'react';
import styles from './CommunityLab.module.css';
import { Users, MapPin, TrendingUp, Award } from 'lucide-react';

const CommunityLab = () => {
    const centers = [
        { name: 'Manila Neural Hub', volunteers: 42, activity: 'High', coverage: '94%' },
        { name: 'Cebu Diagnostic Center', volunteers: 28, activity: 'Moderate', coverage: '82%' },
        { name: 'Davao Research Lab', volunteers: 35, activity: 'High', coverage: '88%' },
        { name: 'Baguio Wellness Node', volunteers: 19, activity: 'Stable', coverage: '76%' },
    ];

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h2 className="neon-text">COMMUNITY LAB</h2>
                <p>Regional health initiative management and volunteer tracking.</p>
            </div>

            <div className={styles.statsRow}>
                <StatCard icon={<Users />} label="Total Participants" value="1,240" />
                <StatCard icon={<MapPin />} label="Active Regions" value="12" />
                <StatCard icon={<TrendingUp />} label="Community Growth" value="+14.2%" />
                <StatCard icon={<Award />} label="Badges Awarded" value="482" />
            </div>

            <div className={styles.centersSection}>
                <h3>REGIONAL OPERATIONS CENTERS</h3>
                <div className={styles.grid}>
                    {centers.map((center, idx) => (
                        <div key={idx} className={styles.centerCard}>
                            <div className={styles.cardHeader}>
                                <h4>{center.name}</h4>
                                <div className={`${styles.statusBadge} ${styles[center.activity.toLowerCase()]}`}>
                                    {center.activity}
                                </div>
                            </div>
                            <div className={styles.cardDetails}>
                                <div className={styles.detailItem}>
                                    <span>Volunteers:</span>
                                    <strong>{center.volunteers}</strong>
                                </div>
                                <div className={styles.detailItem}>
                                    <span>Population Coverage:</span>
                                    <strong>{center.coverage}</strong>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

const StatCard = ({ icon, label, value }: { icon: React.ReactNode, label: string, value: string }) => (
    <div className={styles.statCard}>
        <div className={styles.statIcon}>{icon}</div>
        <div className={styles.statText}>
            <span className={styles.statLabel}>{label}</span>
            <span className={styles.statValue}>{value}</span>
        </div>
    </div>
);

export default CommunityLab;
