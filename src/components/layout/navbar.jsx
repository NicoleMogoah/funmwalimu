import Link from 'next/link';
import styles from '../../styles/Navbar.module.css';

const Navbar = () => {
  return (
    <header className={styles.navbar}>
      <div className={styles.logo}>
        <Link href="/">FunMwalimu</Link>
      </div>
      <nav>
        <ul className={styles.navLinks}>
          <li><Link href="/teacher">Teacher</Link></li>
          <li><Link href="/student">Student</Link></li>
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;