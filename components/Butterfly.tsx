/** Small two-tone butterfly used for decoration and the custom cursor. */
export function Butterfly({ className = "", flap = false }: { className?: string; flap?: boolean }) {
  return (
    <svg viewBox="0 0 32 28" className={className} aria-hidden focusable="false">
      <g className={flap ? "animate-[wing-left_0.5s_ease-in-out_infinite]" : ""} style={{ transformOrigin: "16px 14px" }}>
        <path d="M15.2 13.5C12 6 6.6 1.4 2.8 3.1.2 4.3 1.3 9.6 5.6 12.2c-3.9 1.2-4.6 6-1.6 8.3 3.3 2.5 8.4-.6 11.2-6.1Z" fill="#E0AFFF" />
        <path d="M14.4 13.8C11.6 8.7 8 5.6 5.6 6.1" stroke="#8866DE" strokeWidth="0.9" fill="none" strokeLinecap="round" opacity="0.6" />
      </g>
      <g className={flap ? "animate-[wing-right_0.5s_ease-in-out_infinite]" : ""} style={{ transformOrigin: "16px 14px" }}>
        <path d="M16.8 13.5C20 6 25.4 1.4 29.2 3.1c2.6 1.2 1.5 6.5-2.8 9.1 3.9 1.2 4.6 6 1.6 8.3-3.3 2.5-8.4-.6-11.2-6.1Z" fill="#DD68E3" />
        <path d="M17.6 13.8c2.8-5.1 6.4-8.2 8.8-7.7" stroke="#8866DE" strokeWidth="0.9" fill="none" strokeLinecap="round" opacity="0.6" />
      </g>
      <rect x="15.1" y="8" width="1.8" height="13" rx="0.9" fill="#8866DE" />
    </svg>
  );
}
