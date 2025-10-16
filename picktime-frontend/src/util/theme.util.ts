class ThemeUtil {
  public detectIsThemeLight(): boolean {
    if (typeof window === 'undefined') {
      return true;
    }

    let useLocalStorage = false;
    let isThemeLight = true;

    if (localStorage.getItem('theme')) {
      useLocalStorage = true;
      if (localStorage.getItem('theme') === 'dark') {
        isThemeLight = false;
      }
    } else if (
      window.matchMedia &&
      window.matchMedia('(prefers-color-scheme: dark)').matches
    ) {
      // default value in 'matchMedia'
      isThemeLight = false;
    }

    if (useLocalStorage) {
      const themeValue = isThemeLight ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', themeValue);
    }

    return isThemeLight;
  }

  public saveIsThemeLight(isThemeLight: boolean) {
    const themeValue = isThemeLight ? 'light' : 'dark';

    document.documentElement.setAttribute('data-theme', themeValue);
    localStorage.setItem('theme', themeValue);
  }
}

export const themeUtil = new ThemeUtil();
