'use client';

import styles from '@/app/header.module.scss';
import { globalService } from '@/service/global.service';
import { alertStore, UserAlert } from '@/store/alert.store';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { useSnapshot } from 'valtio';

function getAlertClassName(alert: UserAlert) {
  switch (alert.type) {
    case 'info':
      return 'is-info';

    case 'warn':
      return 'is-warning';

    case 'error':
      return 'is-danger';

    default:
      return '';
  }
}

export default function NotificationHeader() {
  const { alerts, removeAlert } = useSnapshot(alertStore);

  const [showNotif, setShowNotif] = useState(false);
  const [notifData, setNotifData] = useState({ content: '', className: '' });

  useEffect(() => {
    globalService.getParameters().then((parameters) => {
      const content = parameters.find((p) => p.name === 'DISPLAY_NOTIFICATION_VALUE')?.value ?? '';
      const className = parameters.find((p) => p.name === 'DISPLAY_NOTIFICATION_CLASSNAME')?.value ?? '';

      setNotifData({ content, className });
      setShowNotif(!!content);
    });
  }, []);

  function onClickDeleteNotif() {
    setShowNotif(false);
  }

  function onClickRemoveAlert(alertId: number) {
    removeAlert(alertId);
  }

  return (
    <>
      <AnimatePresence>
        {showNotif && (
          <motion.div
            className={`notification ${styles.notifHeader} ${notifData.className}`}
            initial={{ scaleY: 0.4, opacity: 0 }}
            animate={{ scaleY: 1, opacity: 1 }}
            exit={{ scaleY: 0.4, opacity: 0 }}
          >
            <button
              className={`delete ${styles.notifHeaderButton}`}
              title="Delete Notification"
              onClick={onClickDeleteNotif}
            ></button>
            {notifData.content}
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {alerts.map((alert) => (
          <motion.div
            key={alert.id}
            className={`notification ${styles.notifHeader} ${getAlertClassName(alert)}`}
            initial={{ scaleY: 0.4, opacity: 0 }}
            animate={{ scaleY: 1, opacity: 1 }}
            exit={{ scaleY: 0.4, opacity: 0 }}
          >
            <button
              className={`delete ${styles.notifHeaderButton}`}
              title="Delete Notification"
              onClick={() => onClickRemoveAlert(alert.id)}
            ></button>
            {alert.message}
          </motion.div>
        ))}
      </AnimatePresence>
    </>
  );
}
