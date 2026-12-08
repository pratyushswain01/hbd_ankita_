const LINKS = [["home", "Home"], ["dedication", "Dedication"], ["story", "Our Story"], ["memories", "Gallery"], ["magic", "You"], ["garden", "Tulips"], ["letter", "Letter"], ["wishes", "Wishes"], ["finale", "Finale"]];

export default function Nav() {
  return (
    <nav aria-label="Sections" className="fixed inset-x-0 top-[max(.6rem,env(safe-area-inset-top))] z-30 flex justify-center px-2">
      <ul className="glass flex max-w-full overflow-x-auto rounded-full px-1 text-[11px] [scrollbar-width:none] sm:text-sm">
        {LINKS.map(([id, label]) => (
          <li key={id}><a href={`#${id}`} className="block whitespace-nowrap rounded-full px-2 py-2.5 text-silver hover:text-gold sm:px-3">{label}</a></li>
        ))}
      </ul>
    </nav>
  );
}
