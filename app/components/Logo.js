export default function Logo({ className = "w-10 h-10" }) {
  return (
    <svg 
      className={className}
      viewBox="0 0 100 100" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Background Circle */}
      <circle cx="50" cy="50" r="45" fill="url(#gradient1)" />
      
      {/* Letter T with modern design */}
      <path 
        d="M30 25 H70 V35 H60 V75 H40 V35 H30 Z" 
        fill="white"
        opacity="0.95"
      />
      
      {/* Decorative circuit-like elements */}
      <circle cx="25" cy="25" r="3" fill="#06b6d4" opacity="0.8" />
      <circle cx="75" cy="25" r="3" fill="#10b981" opacity="0.8" />
      <circle cx="25" cy="75" r="3" fill="#14b8a6" opacity="0.8" />
      <circle cx="75" cy="75" r="3" fill="#0891b2" opacity="0.8" />
      
      {/* Connecting lines */}
      <line x1="25" y1="25" x2="30" y2="30" stroke="#06b6d4" strokeWidth="1.5" opacity="0.6" />
      <line x1="75" y1="25" x2="70" y2="30" stroke="#10b981" strokeWidth="1.5" opacity="0.6" />
      <line x1="25" y1="75" x2="35" y2="70" stroke="#14b8a6" strokeWidth="1.5" opacity="0.6" />
      <line x1="75" y1="75" x2="65" y2="70" stroke="#0891b2" strokeWidth="1.5" opacity="0.6" />
      
      {/* Gradient Definition */}
      <defs>
        <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#14b8a6" />
          <stop offset="50%" stopColor="#06b6d4" />
          <stop offset="100%" stopColor="#10b981" />
        </linearGradient>
      </defs>
    </svg>
  );
}
