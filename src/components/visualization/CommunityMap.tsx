'use client';

import React, { useState } from 'react';
import styles from './CommunityMap.module.css';

interface CommunityNode {
    id: string;
    name: string;
    x: number;
    y: number;
    status: 'optimal' | 'warning' | 'critical';
    avgCognitiveScore: number;
}

const CommunityMap = () => {
    const [selectedNode, setSelectedNode] = useState<CommunityNode | null>(null);

    // Mapped for real Philippines geography in 500x550 space
    const nodes: CommunityNode[] = [
        { id: '1', name: 'Manila Neural Hub', x: 215, y: 200, status: 'optimal', avgCognitiveScore: 91 },
        { id: '2', name: 'Cebu Diagnostic Center', x: 305, y: 365, status: 'warning', avgCognitiveScore: 68 },
        { id: '3', name: 'Davao Research Lab', x: 335, y: 485, status: 'critical', avgCognitiveScore: 45 },
        { id: '4', name: 'Baguio Wellness Node', x: 210, y: 120, status: 'optimal', avgCognitiveScore: 89 },
    ];

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h3>COMMUNITY NEURAL NODES</h3>
                <span className={styles.region}>REGIONAL VIEW: PHILIPPINES (REAL MAP)</span>
            </div>

            <div className={styles.mapWrapper}>
                <svg viewBox="0 0 500 550" className={styles.svg}>
                    {/* Detailed Philippines SVG representation */}
                    <g className={styles.geography}>
                        {/* Luzon */}
                        <path d="M190,50 L250,55 L260,100 L290,140 L260,240 L240,260 L180,245 L170,150 L180,80 Z" className={styles.islandPath} />
                        {/* Palawan */}
                        <path d="M140,280 L160,320 L130,400 L110,410 L120,350 Z" className={styles.islandPath} />
                        {/* Mindoro */}
                        <path d="M195,260 L220,270 L215,310 L190,300 Z" className={styles.islandPath} />
                        {/* Visayas Group */}
                        <path d="M260,300 L300,310 L330,340 L310,400 L270,410 L250,360 Z" className={styles.islandPath} />
                        {/* Mindanao */}
                        <path d="M280,430 L370,440 L400,500 L350,530 L280,510 L250,470 Z" className={styles.islandPath} />
                    </g>

                    {nodes.map(node => (
                        <g
                            key={node.id}
                            className={`${styles.node} ${styles[node.status]}`}
                            onClick={() => setSelectedNode(node)}
                        >
                            <circle cx={node.x} cy={node.y} r="8" className={styles.nodeCircle} />
                            <circle cx={node.x} cy={node.y} r="16" className={styles.nodePulse} />
                        </g>
                    ))}
                </svg>

                {selectedNode && (
                    <div className={styles.popover}>
                        <h4>{selectedNode.name}</h4>
                        <div className={styles.popoverData}>
                            <span>Avg. Score: {selectedNode.avgCognitiveScore}%</span>
                            <span className={styles[selectedNode.status]}>{selectedNode.status.toUpperCase()}</span>
                        </div>
                        <button className={styles.btnDetail} onClick={() => setSelectedNode(null)}>Close</button>
                    </div>
                )}
            </div>

            <div className={styles.legend}>
                <div className={styles.legendItem}><div className={`${styles.dot} ${styles.optimal}`}></div> Optimal</div>
                <div className={styles.legendItem}><div className={`${styles.dot} ${styles.warning}`}></div> Alert</div>
                <div className={styles.legendItem}><div className={`${styles.dot} ${styles.critical}`}></div> High Risk</div>
            </div>
        </div>
    );
};

export default CommunityMap;
