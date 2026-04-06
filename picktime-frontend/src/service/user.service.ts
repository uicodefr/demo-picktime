import Cookies from 'js-cookie';

class UserService {
  private readonly EXPIRATION_DAYS = 60;

  public async getUserIdForPollEvent(pollEventKey: string): Promise<number | null> {
    const cookieKey = pollEventKey + '_userId';
    let userIdStr: string | undefined = undefined;

    if (globalThis.window === undefined) {
      // Server side
      const cookiesNext = (await import('next/headers')).cookies;
      const cookieStore = await cookiesNext();
      userIdStr = cookieStore.get(cookieKey)?.value;
    } else {
      // Client side
      userIdStr = Cookies.get(cookieKey);
    }
    if (!userIdStr) {
      return null;
    }
    return Number.parseInt(userIdStr, 10);
  }

  public setUserIdForPollEvent(pollEventKey: string, userId: number) {
    Cookies.set(pollEventKey + '_userId', '' + userId, { expires: this.EXPIRATION_DAYS });
  }
}

export const userService = new UserService();
