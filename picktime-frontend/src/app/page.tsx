import styles from './page.module.scss';
import Image from 'next/image';
import { CalendarPlus } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="container">
      <section className="hero is-small is-primary">
        <div className="hero-body">
          <p className="title">Demo App to create polls on dates</p>
          <p className="subtitle">Next.js (frontend) and NestJs (backend)</p>
        </div>
      </section>

      <div className={`content mt-4 ${styles.content}`}>
        <h1>Organize your events</h1>
        <div className="columns">
          <div className="column is-one-third">
            <p>
              Date polls allow you to collaboratively determine the date and
              time of a meeting that works for everyone.
            </p>

            <div className={styles.cardContainer}>
              <div className="card">
                <div className="card-content">
                  <p className="subtitle">
                    Start here for creating a new poll 👇
                  </p>
                </div>
                <footer className="card-footer">
                  <Link
                    className="card-footer-item button is-success"
                    href="/make"
                  >
                    <CalendarPlus className="mr-2" /> Create
                  </Link>
                </footer>
              </div>
            </div>
          </div>

          <div className="column">
            <div className={styles.imageScreenshotContainer}>
              {process.env.USE_NEXT_IMAGE ? (
                <Image
                  alt="Screenshot of the view poll"
                  src="/screenshot.png"
                  layout="fill"
                  objectFit="contain"
                />
              ) : (
                <img
                  className={styles.imageScreenshot}
                  alt="Screenshot of the view poll"
                  src="/screenshot.png"
                  loading="lazy"
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
