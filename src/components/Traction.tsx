import styles from './Traction.module.css';

export default function Traction() {
    return (
        <section className={styles.section}>
            <div className={`container ${styles.container}`}>
                <h2 className={styles.headline}>Pilot Roadmap</h2>
                <p className={styles.subtext}>Currently piloting with early-stage restaurant partners.</p>

                <div className={styles.timeline}>
                    <div className={styles.timelineLine}></div>

                    <div className={styles.milestone}>
                        <div className={styles.dot}></div>
                        <div className={styles.card}>
                            <div className={styles.quarter}>Q1 2026</div>
                            <h4>MVP Voice Ordering</h4>
                            <p>Core voice AI model deployed for phone orders.</p>
                        </div>
                    </div>

                    <div className={styles.milestone}>
                        <div className={styles.dot}></div>
                        <div className={styles.card}>
                            <div className={styles.quarter}>Q2 2026</div>
                            <h4>POS Integration</h4>
                            <p>Direct integration with major POS systems (Toast, Clover).</p>
                        </div>
                    </div>

                    <div className={styles.milestone}>
                        <div className={styles.dot}></div>
                        <div className={styles.card}>
                            <div className={styles.quarter}>Q3 2026</div>
                            <h4>Multi-language Expansion</h4>
                            <p>Full support for Hindi, Telugu, and Spanish.</p>
                        </div>
                    </div>

                    <div className={styles.milestone}>
                        <div className={styles.dot}></div>
                        <div className={styles.card}>
                            <div className={styles.quarter}>Q4 2026</div>
                            <h4>100+ Outlet Scale</h4>
                            <p>Deployment across major QSR scaling partners.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
