import styles from './loader.module.scss';

export default function PageLoader() {
  return (
    <div className={styles.loaderDiv}>
      <span className="loaderCircle" />
    </div>
  );
}
