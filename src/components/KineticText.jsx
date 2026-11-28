export function KineticText({ children, heading = false, className = "" }) {
  const text = String(children).trim();
  const parts = text.split(/(\s+)/);
  let letterOrder = 0;
  let wordOrder = 0;

  return (
    <span className={className} aria-label={text}>
      {parts.map((part, index) => {
        if (/^\s+$/.test(part)) return <span key={`space-${index}`}>{part}</span>;
        const currentWord = wordOrder++;
        return (
          <span className={heading ? "heading-word" : "kinetic-word"} aria-hidden="true" key={`word-${index}`}>
            {Array.from(part).map((character, characterIndex) => (
              <span
                className={heading ? "heading-word-inner" : "kinetic-letter"}
                style={heading ? { "--word-delay": `${currentWord * 75}ms` } : { "--letter-order": letterOrder++ }}
                key={`${character}-${characterIndex}`}
              >
                {character}
              </span>
            ))}
          </span>
        );
      })}
    </span>
  );
}
