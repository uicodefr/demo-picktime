import styles from './page.module.scss';

export default function About() {
  return (
    <div className={styles.aboutContainer}>
      <div className="card">
        <div className="card-content">
          <p className="title">
            This web application is a demo built with Next.js on the frontend
            and NestJS on the backend.
          </p>
          <hr />
          <p className="subtitle">
            It helps groups find suitable date slots for their events or
            meetings.
          </p>
        </div>
        <footer className="card-footer">
          <p className="card-footer-item">
            <span>
              View on <a href="https://github.com/uicodefr/tests">Github</a>
            </span>
          </p>
          <p className="card-footer-item">
            <span>
              Go to{' '}
              <a href="https://www.linkedin.com/in/luc-berteloot-b5601160/">
                my Linkedin
              </a>
            </span>
          </p>
        </footer>
      </div>
    </div>
  );
}
