export function AnnouncementBanner() {
  return (
    <div
      className="w-full bg-brand-900 py-2.5 px-6 text-center border-b border-white/10"
      role="banner"
      aria-label="Announcement"
    >
      <p className="text-[13px] font-semibold text-white/75 leading-[1.4]">
        AltiusHub named a leading pharma traceability platform for 2026.{' '}
        <a
          href="#"
          className="text-[#a5c0fa] hover:text-white underline-offset-2 hover:underline focus-visible:outline-none focus-visible:rounded focus-visible:ring-2 focus-visible:ring-white/60"
        >
          Read the report →
        </a>
      </p>
    </div>
  )
}
