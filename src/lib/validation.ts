// Accepts name@domain.tld with no spaces or commas.
const EMAIL_PATTERN = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/;

export const isValidEmail = (value: string) => {
  const email = value.trim();
  return email.length <= 254 && !email.includes("..") && EMAIL_PATTERN.test(email);
};
