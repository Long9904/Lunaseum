const MoonIcon = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    className={className}
  >
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    <circle cx="17" cy="7" r="1.5" opacity="0.6" />
    <circle cx="14" cy="10" r="1" opacity="0.4" />
  </svg>
);

export default MoonIcon;
