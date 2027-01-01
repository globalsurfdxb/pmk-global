export default function JobIcon({ label }: { label: "Location" | "Job Type" }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 30 30"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className="size-5 shrink-0 text-primary sm:size-6 3xl:size-[30px]"
    >
      {label === "Location" ? (
        <>
          <path d="M25 11c0 6-10 18-10 18S5 17 5 11a10 10 0 1 1 20 0Z" />
          <circle cx="15" cy="11" r="4.5" />
        </>
      ) : (
        <>
          <rect x="3" y="8" width="24" height="21" rx="3" />
          <path d="M10 8V5a3 3 0 0 1 3-3h4a3 3 0 0 1 3 3v3M3 13a4 4 0 0 0 4 4h16a4 4 0 0 0 4-4M15 17v4" />
        </>
      )}
    </svg>
  );
}
