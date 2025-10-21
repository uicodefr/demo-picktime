class ValidationUtil {
  emailIsValid(email: string) {
    return /\S+@\S+\.\S+/.test(email);
  }
}

export const validationUtil = new ValidationUtil();
