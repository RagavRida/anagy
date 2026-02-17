import styles from './WhyElevenLabs.module.css';

export default function WhyElevenLabs() {
    return (
        <section className={styles.section}>
            <div className={`container ${styles.container}`}>
                <div className={styles.content}>
                    <div className={styles.badge}>Powered by ElevenLabs</div>
                    <h2 className={styles.headline}>Next-Generation <br /><span className="text-gradient">Voice AI</span></h2>
                    <p className={styles.text}>
                        We partner with ElevenLabs to leverage ultra-realistic voice synthesis.
                        This allows anagy to handle complex interactions with human-like
                        emotional modulation and natural pacing.
                    </p>
                    <ul className={styles.featureList}>
                        <li>🎯 <strong>Natural Tone</strong> indistinguishable from human staff</li>
                        <li>🎭 <strong>Emotional Intelligence</strong> for better service</li>
                        <li>⚡ <strong>Ultra Low Latency</strong> (&lt;400ms) output</li>
                    </ul>
                </div>
                <div className={styles.visual}>
                    <div className={styles.voiceGraph}>
                        {/* Visual representation of voice synthesis */}
                        <div className={styles.bar}></div>
                        <div className={styles.bar}></div>
                        <div className={styles.bar}></div>
                        <div className={styles.bar}></div>
                        <div className={styles.bar}></div>
                    </div>
                </div>
            </div>
        </section>
    );
}
