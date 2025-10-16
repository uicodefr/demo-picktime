class ValidationUtil {
  public emailIsValid(email: string) {
    return /\S+@\S+\.\S+/.test(email);
  }
}

export const validationUtil = new ValidationUtil();
