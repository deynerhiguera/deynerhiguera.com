/** Splits text into letters for the staggered reveal. Screen readers get the plain text. */
export function SplitText({ text }: { text: string }) {
  return (
    <span className="motion-text">
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.split(" ").map((word, wordIndex) => (
          <span key={`${word}-${wordIndex}`}>
            {wordIndex > 0 && " "}
            <span className="motion-word">
              {[...word].map((letter, position) => {
                // Each word starts 100ms after the previous one; letters follow 23ms apart.
                const delay = wordIndex * 100 + position * 23;
                return (
                  <span key={position} className="motion-letter" style={{ animationDelay: `${delay}ms` }}>
                    {letter}
                  </span>
                );
              })}
            </span>
          </span>
        ))}
      </span>
    </span>
  );
}
