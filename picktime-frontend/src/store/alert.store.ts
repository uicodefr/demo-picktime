import { proxy } from 'valtio';

export class UserAlert {
  id: number = 0;
  type: 'info' | 'warn' | 'error' = 'error';
  message = '';

  constructor(data?: Partial<UserAlert>) {
    if (data) {
      Object.assign(this, data);
    }
  }
}

export const alertStore = proxy({
  alertIdCounter: 0,
  alerts: [] as UserAlert[],

  // == Actions ==
  addAlert(alert: UserAlert) {
    alert.id = alertStore.alertIdCounter++;
    this.alerts.push(alert);
  },

  addAlertFromError(error: unknown) {
    let errorMsg = '';
    if (error instanceof Error) {
      errorMsg = error.message;
    } else {
      errorMsg = error?.toString() ?? 'error';
    }
    this.addAlert(new UserAlert({ type: 'error', message: errorMsg }));
  },

  removeAlert(alertId: number) {
    const removeIndex = alertStore.alerts.findIndex((e) => e.id === alertId);
    this.alerts.splice(removeIndex, 1);
  },
});
