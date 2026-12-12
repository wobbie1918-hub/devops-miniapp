// Az üzenőfal üzleti szabálya: csak 1–120 karakteres üzenet fogadható el.
export function isValidMessage(message) {
  return typeof message === "string" && message.trim().length >= 1 && message.trim().length <= 120;
}
