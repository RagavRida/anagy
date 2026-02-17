import styles from './Hero.module.css';

export default function Hero() {
    return (
        <section className={styles.hero}>
            <div className={styles.glowEffect}></div>
            <div className={`container ${styles.container}`}>
                <div className={styles.content}>
                    <div className={styles.badge}>Legacy Free • AI Native</div>
                    <h1 className={styles.headline}>
                        Voice AI That Runs <br />
                        <span className="text-gradient">Restaurants 24/7</span>
                    </h1>
                    <p className={styles.subtext}>
                        AI-powered multilingual ordering system for drive-thru, phone, and WhatsApp.
                        Built for global restaurant chains.
                    </p>
                    <div className={styles.ctaGroup}>
                        <button className={styles.primaryBtn}>Request Demo</button>
                        <button className={styles.secondaryBtn}>View Architecture</button>
                    </div>
                </div>
                <div className={styles.visual}>
                    {/* Placeholder for animated waveform/neural network */}
                    <div className={styles.waveformContainer}>
                        <div className={styles.waveform}></div>
                        <div className={styles.waveform}></div>
                        <div className={styles.waveform}></div>
                    </div>
                </div>
            </div>
        </section>
    );
}
