'use client';

import { useEffect, useRef } from 'react';
import styles from './ProblemSection.module.css';

const problems = [
    {
        title: "Labor Shortages",
        stat: "73%",
        desc: "of restaurants are understaffed, leading to slow service and burnout.",
        depth: 1
    },
    {
        title: "Missed Revenue",
        stat: "$5k+",
        desc: "lost monthly per location due to unanswered phone calls during peak hours.",
        depth: 2
    },
    {
        title: "Order Errors",
        stat: "15%",
        desc: "error rate in manual phone orders, causing food waste and angry customers.",
        depth: 3
    }
];

export default function ProblemSection() {
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const handleScroll = () => {
            if (!sectionRef.current) return;

            const cards = sectionRef.current.querySelectorAll('[data-depth]');
            const rect = sectionRef.current.getBoundingClientRect();
            const scrollProgress = 1 - (rect.top / window.innerHeight);

            cards.forEach((card) => {
                const depth = parseFloat((card as HTMLElement).dataset.depth || '1');
                const parallaxSpeed = depth * 0.5;
                const translateY = scrollProgress * 50 * parallaxSpeed;

                (card as HTMLElement).style.transform = `
          translateY(${translateY}px)
          translateZ(${depth * 20}px)
          rotateX(${Math.sin(scrollProgress * Math.PI) * 2}deg)
          rotateY(${Math.cos(scrollProgress * Math.PI) * 2}deg)
        `;
            });
        };

        window.addEventListener('scroll', handleScroll);
        handleScroll();

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <section ref={sectionRef} className={styles.section} id="product">
            <div className={styles.background3d}>
                <div className={styles.gridLines}></div>
                <div className={styles.ambientLight}></div>
            </div>

            <div className={`container ${styles.container}`}>
                <div className={styles.header}>
                    <h2 className={styles.headline}>Restaurants Are Drowning in <br /><span className="text-gradient">Operational Chaos</span></h2>
                    <p className={styles.subtext}>
                        The traditional restaurant model is broken. Staffing is impossible, phones are ringing off the hook, and customers are waiting too long.
                    </p>
                </div>

                <div className={styles.grid}>
                    {problems.map((item, index) => (
                        <div
                            key={index}
                            className={`${styles.card3d} glass-panel`}
                            data-depth={item.depth}
                            style={{
                                padding: '32px',
                                borderRadius: '16px',
                                animationDelay: `${index * 0.2}s`
                            }}
                        >
                            <div className={styles.stat}>{item.stat}</div>
                            <h3 className={styles.cardTitle}>{item.title}</h3>
                            <p className={styles.cardDesc}>{item.desc}</p>
                            <div className={styles.cardGlow}></div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
