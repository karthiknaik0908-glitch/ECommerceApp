export default function LoadingSpinner({ className = '', size = 'spinner' }) {
  return (
    <div className={`flex items-center justify-center ${className}`}>
      <div className={`animate-spin rounded-full h-${size === 'sm' ? 4 : 8} w-${size === 'sm' ? 4 : 8} border-b-2 border-indigo-600`} />
    </div>
  );
}
