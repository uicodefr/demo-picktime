class FormatterUtil {
  public formatDate(dateStr: string): string {
    return new Date(dateStr).toLocaleDateString();
  }

  public formatDateShort(dateStr: string): string {
    const date = new Date(dateStr);
    const lang = navigator.language ?? 'en';
    return new Intl.DateTimeFormat(lang, {
      weekday: 'short',
      day: 'numeric',
      month: 'long',
      year: '2-digit',
    }).format(date);
  }

  public formatDateTimeText(dateStr: string): string {
    const date = new Date(dateStr);
    const lang = navigator.language ?? 'en';
    return new Intl.DateTimeFormat(lang, {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  }
}

export const formatterUtil = new FormatterUtil();
