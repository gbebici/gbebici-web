// Renderiza texto com **negrito** e [links](https://...) sem usar HTML cru (seguro contra injeção).
import type { ReactNode } from "react";

// Só aceita links para o próprio site (começando com /) ou https.
const isSafeHref = (href: string) => href.startsWith("/") || href.startsWith("https://");

const InlineText = ({ text }: { text: string }) => {
  const parts: ReactNode[] = [];
  const regex = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g;
  let last = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > last) parts.push(text.slice(last, match.index));
    if (match[1] !== undefined) {
      parts.push(<strong key={key++} className="text-foreground font-medium">{match[1]}</strong>);
    } else if (isSafeHref(match[3])) {
      const external = match[3].startsWith("https://");
      parts.push(
        <a
          key={key++}
          href={match[3]}
          className="text-gold underline underline-offset-4 hover:text-gold-light"
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          {match[2]}
        </a>,
      );
    } else {
      parts.push(match[2]);
    }
    last = regex.lastIndex;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
};

export default InlineText;
