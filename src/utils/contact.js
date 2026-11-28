export function createMailtoUrl({ email, name, senderEmail, subject, message }) {
  const safeSubject = subject.trim().replace(/[\r\n]+/g, " ");
  const body = `Name: ${name.trim()}\nEmail: ${senderEmail.trim()}\n\n${message.trim()}`;
  return `mailto:${email}?subject=${encodeURIComponent(safeSubject)}&body=${encodeURIComponent(body)}`;
}
