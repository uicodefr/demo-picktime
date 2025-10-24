import { proxy } from 'valtio';

export class HttpError {
  message: string = '';
  details: string[] = [];

  constructor(data?: Partial<HttpError>) {
    if (data) {
      Object.assign(this, data);
    }
  }

  toString() {
    if (this.details?.length > 0) {
      return `${this.message} : ${this.details.join(', ')}`;
    } else {
      return this.message;
    }
  }
}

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
  alerts: new Array<UserAlert>(),

  addAlert: (alert: UserAlert) => {
    alert.id = alertStore.alertIdCounter++;
    alertStore.alerts.push(alert);
  },

  addAlertFromError(error: unknown) {
    let errorMsg = '';
    if (error instanceof Error) {
      errorMsg = error.message;
    } else {
      errorMsg = '' + error;
    }
    alertStore.addAlert(new UserAlert({ type: 'error', message: errorMsg }));
  },

  removeAlert: (alertId: number) => {
    const removeIndex = alertStore.alerts.findIndex((e) => e.id === alertId);
    alertStore.alerts.splice(removeIndex, 1);
  },
});
