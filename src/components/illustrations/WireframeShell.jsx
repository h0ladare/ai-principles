export default function WireframeShell({ children }) {
  return (
    <svg
      viewBox="0 0 200 120"
      width="100%"
      style={{ display: 'block', borderRadius: 8, border: '1px solid #e5e4e0' }}
    >
      <rect width="200" height="120" rx="6" fill="#f8f7f5" />
      <rect width="200" height="16" rx="6" fill="#eeedea" />
      <rect y="10" width="200" height="6" fill="#eeedea" />
      <circle cx="10" cy="8" r="2" fill="#d8d6d2" />
      <circle cx="17" cy="8" r="2" fill="#d8d6d2" />
      <circle cx="24" cy="8" r="2" fill="#d8d6d2" />
      {children}
    </svg>
  );
}
