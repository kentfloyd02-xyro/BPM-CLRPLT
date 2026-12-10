export function VanguardLogo({ className = 'h-11 w-11' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Vanguard Crane & Logistics Inc. Emblem"
    >
      <circle cx="32" cy="32" r="30" className="fill-white dark:fill-[#181C23]" stroke="#B81D24" strokeWidth="2.5" />
      <circle cx="32" cy="32" r="24.5" stroke="#25292E" className="dark:stroke-[#949CA8]/60" strokeWidth="1.2" strokeDasharray="2 2" />
      <circle cx="32" cy="32" r="19" className="fill-[#F8F9FB] dark:fill-[#12151A]" stroke="#E4E7EC" strokeWidth="1" />
      {/* Stylized Vanguard Crane Boom & V Emblem */}
      <path
        d="M21 22L32 44L43 22H37.5L32 33.8L26.5 22H21Z"
        fill="#B81D24"
        className="dark:fill-[#E0313A]"
      />
      <path
        d="M28.5 22L32 29.2L35.5 22H28.5Z"
        fill="#25292E"
        className="dark:fill-[#F3F5F8]"
      />
      <rect x="24" y="45.5" width="16" height="2" rx="1" fill="#5F666E" className="dark:fill-[#949CA8]" />
    </svg>
  )
}
