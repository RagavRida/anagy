import styles from './CTA.module.css';

export default function CTA() {
    return (
        <section className={styles.section}>
            <div className={`container ${styles.container}`}>
                <div className={styles.content}>
                    <h2 className={styles.headline}>Let's Build the Future of <br /> Restaurant Operations</h2>
                    <div className={styles.buttons}>
                        <button className={styles.primaryBtn}>Apply for Pilot</button>
                        <button className={styles.secondaryBtn}>Partner With Us</button>
                    </div>
                </div>
            </div>
        </section>
    );
}
