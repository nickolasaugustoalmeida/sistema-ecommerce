export default function StatusMessage({ message, type = 'success' }) {
  if (!message) {
    return null;
  }

  return (
    <p className={`status-message ${type}`} role={type === 'error' ? 'alert' : 'status'}>
      {message}
    </p>
  );
}
