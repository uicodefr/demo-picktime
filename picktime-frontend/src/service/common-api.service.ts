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

class CommonAPIService {
  public getBaseUrl(): string {
    let baseUrlPrefix = '';
    if (globalThis.window === undefined) {
      // Server side, use absolute url
      baseUrlPrefix += process.env.BACKEND_URL;
    }
    return baseUrlPrefix + process.env.NEXT_PUBLIC_API_BASE_URL;
  }

  public async handleAPIError(error: unknown): Promise<unknown> {
    if (globalThis.window === undefined) {
      // Server side
      console.error('API Error', error);
    } else {
      // Only client side
      const { alertStore } = await import('@/store/alert.store');
      alertStore.addAlertFromError(error);
    }
    return error;
  }
}

export const commonAPIService = new CommonAPIService();
