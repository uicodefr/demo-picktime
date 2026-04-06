import Link from 'next/link';
import styles from './page.module.scss';

export default function NotFound() {
  return (
    <div className={styles.pageNotFound}>
      <h1 className="title">404 - Not Found</h1>
      <p>Sorry, we were unable to find the requested page.</p>
      <Link href="/">Return to homepage</Link>
    </div>
  );
}
