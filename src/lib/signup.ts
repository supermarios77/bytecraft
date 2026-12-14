// Catches typos only; the confirmation email is what proves an address works.
export function signupError(email: string) {
  const address = email.trim();
  if (address.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address)) return null;
  const noEnding = /^[^\s@]+@[^\s@.]+$/.test(address);
  return {
    field: "email",
    message: noEnding
      ? 'That email looks wrong. Check for a missing ".com".'
      : "That email looks wrong. Check it and try again.",
  };
}
