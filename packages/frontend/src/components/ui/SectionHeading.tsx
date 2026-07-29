interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  className?: string;
}

function SectionHeading({ title, subtitle, className = "" }: SectionHeadingProps) {
  return (
    <div className={`text-center mb-10 ${className}`}>
      {/* Decorative bow accent */}
      <div className="flex justify-center mb-3">
        <svg width="48" height="24" viewBox="0 0 48 24" fill="none" className="text-accent">
          <path
            d="M24 12C24 12 18 4 12 4C6 4 4 8 4 10C4 14 8 14 12 12C16 10 24 12 24 12Z"
            fill="currentColor"
            opacity="0.3"
          />
          <path
            d="M24 12C24 12 30 4 36 4C42 4 44 8 44 10C44 14 40 14 36 12C32 10 24 12 24 12Z"
            fill="currentColor"
            opacity="0.3"
          />
          <circle cx="24" cy="12" r="3" fill="currentColor" />
        </svg>
      </div>
      <h2 className="text-3xl md:text-4xl font-heading">{title}</h2>
      {subtitle && (
        <p className="mt-2 text-text/60 font-body max-w-lg mx-auto">{subtitle}</p>
      )}
    </div>
  );
}

export default SectionHeading;
