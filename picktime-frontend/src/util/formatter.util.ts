class FormatterUtil {
  public formatDate(dateStr: string): string {
    return new Date(dateStr).toLocaleDateString();
  }
}

export const formatterUtil = new FormatterUtil();
