'use client';

import React from 'react';
import styles from './Settings.module.css';
import { User, Shield, Bell, Eye, Database, LogOut } from 'lucide-react';

const Settings = () => {
    return (
        <div className={styles.container}>
            <h2 className="neon-text">PLATFORM SETTINGS</h2>
            <p className={styles.intro}>Manage your neural identity and platform preferences.</p>

            <div className={styles.grid}>
                <div className={styles.section}>
                    <div className={styles.sectionHeader}><User size={18} /> Profile Defaults</div>
                    <div className={styles.field}>
                        <label>Researcher Name</label>
                        <input type="text" defaultValue="Kurt Gavin" className={styles.input} />
                    </div>
                    <div className={styles.field}>
                        <label>Neural ID Token</label>
                        <input type="text" readOnly value="KG-00821-PHIA" className={styles.inputReadOnly} />
                    </div>
                </div>

                <div className={styles.section}>
                    <div className={styles.sectionHeader}><Shield size={18} /> Privacy & Privacy</div>
                    <div className={styles.toggleRow}>
                        <span>Anonymize Research Data</span>
                        <div className={styles.toggleActive}></div>
                    </div>
                    <div className={styles.toggleRow}>
                        <span>Enable Local-Only Training</span>
                        <div className={styles.toggleInactive}></div>
                    </div>
                </div>

                <div className={styles.section}>
                    <div className={styles.sectionHeader}><Bell size={18} /> Alert Thresholds</div>
                    <div className={styles.field}>
                        <label>Global Stress Alert (%)</label>
                        <input type="number" defaultValue="75" className={styles.input} />
                    </div>
                </div>

                <div className={styles.section}>
                    <div className={styles.sectionHeader}><Eye size={18} /> Visual Theme</div>
                    <div className={styles.themeSelector}>
                        <div className={styles.themeOptionActive}>Cyber-Neuro</div>
                        <div className={styles.themeOption}>Clean-Med (Beta)</div>
                    </div>
                </div>
            </div>

            <div className={styles.footer}>
                <button className={styles.btnLogout}><LogOut size={16} /> LOG OUT SESSION</button>
            </div>
        </div>
    );
};

export default Settings;
