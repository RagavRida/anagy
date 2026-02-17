'use client';

import { useEffect, useState } from 'react';
import styles from './Header.module.css';

export default function Header() {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header className={`${styles.header} ${isScrolled ? styles.scrolled : ''}`}>
            <div className={styles.container}>
                <div className={styles.logo}>anagy</div>
                <nav className={styles.nav}>
                    <a href="#product" className={styles.link}>Product</a>
                    <a href="#solutions" className={styles.link}>Solutions</a>
                    <a href="#technology" className={styles.link}>Technology</a>
                    <a href="#pricing" className={styles.link}>Pricing</a>
                </nav>
                <div className={styles.actions}>
                    <button className={styles.loginBtn}>Login</button>
                    <button className={styles.demoBtn}>Request Demo</button>
                </div>
            </div>
        </header>
    );
}
