const LINKS = [["home", "Home"], ["memories", "Memories"], ["letter", "Letter"], ["magic", "You"], ["cake", "Wish"], ["story", "Story"], ["finale", "Finale"]];

export default function Nav() {
  return (
    <nav aria-label="Sections" className="fixed inset-x-0 top-[max(.6rem,env(safe-area-inset-top))] z-30 flex justify-center px-2">
      <ul className="glass flex max-w-full overflow-x-auto rounded-full px-1 text-[11px] [scrollbar-width:none] sm:text-sm">
        {LINKS.map(([id, label]) => (
          <li key={id}><a href={`#${id}`} className="block whitespace-nowrap rounded-full px-2 py-2.5 sm:px-3 text-silver hover:text-gold">{label}</a></li>
        ))}
      </ul>
    </nav>
  );
}
