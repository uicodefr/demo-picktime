'use client';

import { RefreshCw } from 'lucide-react';
import { useRouter } from 'next/navigation';
import styles from './page.module.scss';

export default function PollRefreshBtn() {
  const router = useRouter();

  return (
    <div className={styles.pollRefreshBtn}>
      <button type="button" className="button" title="Refresh" onClick={() => router.refresh()}>
        <span className="icon is-small">
          <RefreshCw size={20} />
        </span>
      </button>
    </div>
  );
}
