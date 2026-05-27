export function AuthorAvatar({
  initials,
  photoUrl,
  size = 32,
}: {
  initials: string;
  photoUrl?: string;
  size?: number;
}) {
  if (photoUrl) {
    return (
      <span
        aria-hidden
        className="inline-block shrink-0 overflow-hidden rounded-full border border-line bg-chrome"
        style={{ width: size, height: size }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={photoUrl}
          alt=""
          width={size}
          height={size}
          loading="lazy"
          className="h-full w-full object-cover"
          style={{ filter: "grayscale(100%) contrast(1.04)" }}
        />
      </span>
    );
  }

  return (
    <span
      aria-hidden
      className="inline-flex shrink-0 items-center justify-center rounded-full border border-line bg-chrome font-medium tracking-tight text-ink"
      style={{
        width: size,
        height: size,
        fontSize: Math.max(10, Math.floor(size * 0.36)),
      }}
    >
      {initials}
    </span>
  );
}
