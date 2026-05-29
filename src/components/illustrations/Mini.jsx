export default function Mini({ children, w = 160, h = 100 }) {
  return (
    <svg viewBox={`0 0 ${w} ${h}`} width="100%" style={{ display: 'block' }}>
      {children}
    </svg>
  );
}
