import styles from './Footer.module.css';

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={`container ${styles.container}`}>
                <div className={styles.top}>
                    <div className={styles.brand}>
                        <div className={styles.logo}>anagy</div>
                        <p className={styles.tagline}>The AI Employee for Restaurants</p>
                    </div>
                    <div className={styles.links}>
                        <div className={styles.column}>
                            <h4>Product</h4>
                            <a href="#">Features</a>
                            <a href="#">Integrations</a>
                            <a href="#">Pricing</a>
                        </div>
                        <div className={styles.column}>
                            <h4>Company</h4>
                            <a href="#">About</a>
                            <a href="#">Careers</a>
                            <a href="#">Contact</a>
                        </div>
                        <div className={styles.column}>
                            <h4>Legal</h4>
                            <a href="#">Privacy</a>
                            <a href="#">Terms</a>
                            <a href="#">Security</a>
                        </div>
                    </div>
                </div>
                <div className={styles.bottom}>
                    <p>© 2024 anagy Inc. All rights reserved.</p>
                    <div className={styles.socials}>
                        {/* Social icons would go here */}
                    </div>
                </div>
            </div>
        </footer>
    );
}
