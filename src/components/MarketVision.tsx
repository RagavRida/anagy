import styles from './MarketVision.module.css';

export default function MarketVision() {
    return (
        <section className={styles.section}>
            <div className={`container ${styles.container}`}>
                <div className={styles.content}>
                    <div className={styles.badge}>Global Scale</div>
                    <h2 className={styles.headline}>Designed for Emerging <br /> and <span className="text-gradient">Global Markets</span></h2>
                    <p className={styles.text}>
                        Starting with India and expanding to the US and Southeast Asia.
                        Our infrastructure is built to handle regional dialects, varied accents,
                        and high-volume concurrent orders.
                    </p>
                    <div className={styles.stats}>
                        <div className={styles.statItem}>
                            <div className={styles.statValue}>10+</div>
                            <div className={styles.statLabel}>Languages</div>
                        </div>
                        <div className={styles.statItem}>
                            <div className={styles.statValue}>3</div>
                            <div className={styles.statLabel}>Continents</div>
                        </div>
                        <div className={styles.statItem}>
                            <div className={styles.statValue}>∞</div>
                            <div className={styles.statLabel}>Scalability</div>
                        </div>
                    </div>
                </div>
                <div className={styles.mapVisual}>
                    {/* Abstract map visual via CSS/SVG representation */}
                    <div className={styles.mapCircle}>
                        <div className={styles.dot} style={{ top: '40%', left: '70%' }}></div> {/* Asia/India approx */}
                        <div className={styles.dot} style={{ top: '35%', left: '25%' }}></div> {/* US approx */}
                        <div className={styles.dot} style={{ top: '55%', left: '80%' }}></div> {/* SE Asia approx */}
                        <div className={styles.connectionLine}></div>
                    </div>
                </div>
            </div>
        </section>
    );
}
