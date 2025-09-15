import Link from "next/link";
import styles from "./navbar.module.css"


export default function Navbar(){
    return(
        <nav className={styles.navbar}>
            <Link href="/"><div className={styles.logo}>MyApp</div></Link>
            <div className={styles.links}>
                <Link href="/" className={styles.link}>Home</Link>
                <Link href="/about" className={styles.link}>About</Link>
                <Link href="/count" className={styles.link}>Count</Link>
            </div>
        </nav>
    );
}