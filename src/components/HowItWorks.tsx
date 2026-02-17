import styles from './HowItWorks.module.css';

export default function HowItWorks() {
    return (
        <section className={styles.section} id="technology">
            <div className={`container ${styles.container}`}>
                <div className={styles.header}>
                    <div className={styles.badge}>Technical Architecture</div>
                    <h2 className={styles.headline}>Built on Advanced <span className="text-gradient">Voice Infrastructure</span></h2>
                </div>

                <div className={styles.flow}>
                    {/* Simple Flow Visual */}
                    <div className={styles.step}>
                        <div className={styles.stepIcon}>🗣️</div>
                        <div className={styles.stepLabel}>Customer Speaks</div>
                    </div>
                    <div className={styles.connector}>→</div>
                    <div className={styles.step}>
                        <div className={styles.stepIcon}>🎙️</div>
                        <div className={styles.stepLabel}>Speech Recognition</div>
                    </div>
                    <div className={styles.connector}>→</div>
                    <div className={`${styles.step} ${styles.highlight}`}>
                        <div className={styles.stepIcon}>🧠</div>
                        <div className={styles.stepLabel}>ElevenLabs <br /> Natural Voice</div>
                    </div>
                    <div className={styles.connector}>→</div>
                    <div className={styles.step}>
                        <div className={styles.stepIcon}>⚡</div>
                        <div className={styles.stepLabel}>AI Processing</div>
                    </div>
                    <div className={styles.connector}>→</div>
                    <div className={styles.step}>
                        <div className={styles.stepIcon}>✅</div>
                        <div className={styles.stepLabel}>Order Confirmed</div>
                    </div>
                </div>

                <div className={styles.badges}>
                    <div className={styles.techBadge}>Zap Low Latency</div>
                    <div className={styles.techBadge}>99.9% Uptime</div>
                    <div className={styles.techBadge}>Real-Time Sync</div>
                    <div className={styles.techBadge}>Noise Resistant</div>
                </div>
            </div>
        </section>
    );
}
