/** Gradient text that leaves emoji in their own colours. */
export default function Gold({ text }: { text: string }) {
  return text.split(/(\p{Extended_Pictographic}\uFE0F?)/u).map((part, i) =>
    i % 2 ? <span key={i}>{part}</span> : part && <span key={i} className="gold-text">{part}</span>,
  );
}
