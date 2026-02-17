'use client';

import React from 'react';
import styles from './KnowledgeBase.module.css';
import { Brain, Zap, Activity, Shield, Users, HelpCircle } from 'lucide-react';

const KnowledgeBase = () => {
    const sections = [
        {
            title: 'Neural Waveforms',
            icon: <Brain size={20} />,
            content: [
                { label: 'Alpha (8-13 Hz)', desc: 'Dominates during quiet thought and meditative states. Indicates relaxation.' },
                { label: 'Beta (13-32 Hz)', desc: 'Active when the brain is task-oriented or stressed. High levels indicate anxiety.' },
                { label: 'Theta (4-8 Hz)', desc: 'Associated with daydreaming and sleep. High levels during wakefulness show fatigue.' },
                { label: 'Gamma (32-100 Hz)', desc: 'Hyper-focused processing. Occurs during high-level information integration.' }
            ]
        },
        {
            title: 'System KPIs',
            icon: <Activity size={20} />,
            content: [
                { label: 'Cognitive Load (CLI)', desc: 'Total mental effort being used in the working memory.' },
                { label: 'Stress Index (SFI)', desc: 'Calculated using the Beta/Alpha ratio and variability.' },
                { label: 'Attention Span (ASE)', desc: 'Stability of high-frequency focus waves over a 60-second window.' }
            ]
        },
        {
            title: 'Community Safety',
            icon: <Users size={20} />,
            content: [
                { label: 'Regional Nodes', desc: 'Real-time EEG data aggregated from specific regional clinics.' },
                { label: 'Risk Thresholds', desc: 'A node turns RED if 30% of participants exceed a stress level of 75.' }
            ]
        }
    ];

    return (
        <div className={styles.container}>
            <h2 className="neon-text">SYSTEM KNOWLEDGE BASE</h2>
            <p className={styles.intro}>Everything you need to know about Neubrain's neural monitoring capabilities.</p>

            <div className={styles.grid}>
                {sections.map((section, idx) => (
                    <div key={idx} className={styles.section}>
                        <div className={styles.sectionHeader}>
                            {section.icon}
                            <h3>{section.title}</h3>
                        </div>
                        <div className={styles.list}>
                            {section.content.map((item, i) => (
                                <div key={i} className={styles.item}>
                                    <span className={styles.label}>{item.label}:</span>
                                    <p className={styles.desc}>{item.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default KnowledgeBase;
