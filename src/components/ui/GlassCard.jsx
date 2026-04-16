export default function GlassCard({ children, className = '', hover = true, ...props }) {
  return (
    <div
      className={`glass rounded-2xl p-6 ${
        hover ? 'transition-all duration-300 hover:border-white/20 hover:bg-white/[0.07]' : ''
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
