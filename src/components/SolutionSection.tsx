'use client';

import { useEffect, useRef } from 'react';
import styles from './SolutionSection.module.css';

const features = [
    {
        title: "Drive-Thru Voice AI",
        icon: "🚗",
        desc: "Autonomous order taking with 95% accuracy in noisy environments.",
        depth: 1
    },
    {
        title: "Phone Automation",
        icon: "📞",
        desc: "Never miss a call. AI handles reservations, FAQs, and takeout orders instantly.",
        depth: 2
    },
    {
        title: "WhatsApp Ordering",
        icon: "💬",
        desc: "Process complex orders via voice notes and text on the world's most popular messaging app.",
        depth: 2
    },
    {
        title: "Multilingual Support",
        icon: "🌐",
        desc: "Fluent in English, Hindi, Telugu, and Spanish with regional accent understanding.",
        depth: 3
    }
];

export default function SolutionSection() {
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const handleScroll = () => {
            if (!sectionRef.current) return;

            const cards = sectionRef.current.querySelectorAll('[data-depth]');
            const rect = sectionRef.current.getBoundingClientRect();
            const scrollProgress = 1 - (rect.top / window.innerHeight);

            cards.forEach((card) => {
                const depth = parseFloat((card as HTMLElement).dataset.depth || '1');
                const parallaxSpeed = depth * 0.4;
                const translateY = scrollProgress * 40 * parallaxSpeed;

                (card as HTMLElement).style.transform = `
          translateY(${translateY}px)
          translateZ(${depth * 25}px)
          rotateX(${Math.sin(scrollProgress * Math.PI) * 3}deg)
          rotateY(${Math.cos(scrollProgress * Math.PI) * 3}deg)
        `;
            });
        };

        window.addEventListener('scroll', handleScroll);
        handleScroll();

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <section ref={sectionRef} className={styles.section} id="solutions">
            <div className={styles.background3d}>
                <div className={styles.volumetricBeam}></div>
                <div className={styles.neuralLines}></div>
                <div className={styles.ambientLight}></div>
            </div>

            <div className={`container ${styles.container}`}>
                <div className={styles.header}>
                    <div className={styles.badge}>The Solution</div>
                    <h2 className={styles.headline}>Meet Your <span className="text-gradient">AI Restaurant Employee</span></h2>
                </div>

                <div className={styles.grid}>
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className={`${styles.card3d} glass-panel`}
                            data-depth={feature.depth}
                            style={{ animationDelay: `${index * 0.15}s` }}
                        >
                            <div className={styles.icon}>{feature.icon}</div>
                            <h3 className={styles.cardTitle}>{feature.title}</h3>
                            <p className={styles.cardDesc}>{feature.desc}</p>
                            <div className={styles.cardGlow}></div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
