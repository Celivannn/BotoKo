const PhilippineFlag = ({ className = "w-12 h-8" }: { className?: string }) => {
  return (
    <svg viewBox="0 0 36 24" className={className} xmlns="http://www.w3.org/2000/svg">
      {/* Blue stripe */}
      <rect width="36" height="12" fill="#0038A8" />
      {/* Red stripe */}
      <rect y="12" width="36" height="12" fill="#CE1126" />
      {/* White triangle */}
      <path d="M 0,0 L 18,12 L 0,24 Z" fill="white" />
      {/* Sun */}
      <circle cx="9" cy="12" r="3.5" fill="#FCD116" />
      {/* Sun rays (simplified) */}
      <g fill="#FCD116">
        <circle cx="9" cy="7" r="0.5" />
        <circle cx="12" cy="9" r="0.5" />
        <circle cx="12" cy="15" r="0.5" />
        <circle cx="9" cy="17" r="0.5" />
        <circle cx="6" cy="15" r="0.5" />
        <circle cx="6" cy="9" r="0.5" />
      </g>
      {/* Stars */}
      <text x="4" y="5" fontSize="2" fill="#FCD116">⭐</text>
      <text x="12" y="5" fontSize="2" fill="#FCD116">⭐</text>
      <text x="8" y="20" fontSize="2" fill="#FCD116">⭐</text>
    </svg>
  );
};

export default PhilippineFlag;
