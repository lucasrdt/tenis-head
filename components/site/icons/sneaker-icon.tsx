export function SneakerIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 68c0-10 8-16 18-19l34-10c6-2 10-7 12-13 2-7 8-12 16-12 5 0 9 2 12 6l14 17c3 4 7 6 12 7l38 6c9 1 20 6 24 15 2 5 3 10 3 15v6a6 6 0 0 1-6 6H18a6 6 0 0 1-6-6v-18Z"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinejoin="round"
        fill="currentColor"
        fillOpacity="0.12"
      />
      <path
        d="M12 74h176"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M70 26c4 8 4 18-2 28M96 22c5 9 6 20-1 30"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        opacity="0.6"
      />
    </svg>
  );
}
