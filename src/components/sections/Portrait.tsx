/** Stand-in artwork until a photo is provided. */
export function Portrait({ caption }: { caption: string }) {
  return (
    <figure data-build="image" data-build-by="react" className="hidden lg:block">
      <svg aria-hidden="true" viewBox="0 0 320 380" className="w-full border-4 border-fg">
        <rect width="320" height="380" fill="var(--accent)" />
        <circle cx="250" cy="85" r="120" fill="#fff" opacity="0.1" />
        <path
          fill="#fff"
          transform="translate(40 120) scale(9)"
          d="M0 0h5c4 0 6 2.6 6 8s-2 8-6 8H0V0Zm3.4 3v10H5c1.8 0 2.6-1.4 2.6-5S6.8 3 5 3H3.4ZM13.5 0h3v6.4h5.1V0h3v16h-3V9.5h-5.1V16h-3V0Z"
        />
      </svg>
      <figcaption className="mt-2 text-sm text-muted">{caption}</figcaption>
    </figure>
  );
}
