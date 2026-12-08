import { rand } from "@/lib/random";

export function Butterflies({ count = 5 }: { count?: number }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {Array.from({ length: count }, (_, i) => (
        <span key={i} className="wander absolute" style={{ left: `${8 + rand(i, 3) * 82}%`, top: `${12 + rand(i, 4) * 65}%`, animationDelay: `-${i * 3.1}s` }}>
          <svg width={22 + rand(i, 5) * 18} viewBox="0 0 40 32" className="flap drop-shadow-[0_0_8px_#ffb3d1]" style={{ animationDelay: `-${i * 0.13}s` }}>
            <path fill={["#ffb3d1", "#cdb8f5", "#b9d8ff"][i % 3]} d="M20 16C14 0 0 0 2 10c1 7 10 8 18 6-10 1-15 6-11 12 4 5 10-2 11-12 1 10 7 17 11 12 4-6-1-11-11-12 8 2 17 1 18-6C40 0 26 0 20 16z" />
          </svg>
        </span>
      ))}
    </div>
  );
}

export function Moon({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`float absolute rounded-full ${className}`}
      style={{ background: "radial-gradient(circle at 35% 35%, #fffdf4, #f1e4c8 55%, #cfc3e6)", boxShadow: "0 0 50px 18px rgb(255 236 190 / .35), 0 0 140px 60px rgb(205 184 245 / .22)" }}>
      <i className="absolute left-[55%] top-[22%] h-[16%] w-[16%] rounded-full bg-[#d9cdd8]/60" />
      <i className="absolute left-[30%] top-[58%] h-[22%] w-[22%] rounded-full bg-[#d9cdd8]/50" />
    </div>
  );
}

const tower = (x: number, y: number, w: number) =>
  `M${x} 300V${y}h${w}V300z M${x - 7} ${y}L${x + w / 2} ${y - w * 1.7}L${x + w + 7} ${y}z`;

export function Castle({ className = "" }: { className?: string }) {
  const towers = [[190, 170, 34], [240, 130, 40], [300, 90, 52], [372, 140, 40], [430, 185, 32]];
  const windows = [[205, 195], [258, 160], [318, 125], [330, 175], [390, 170], [444, 210], [282, 230], [356, 230]];
  return (
    <svg aria-hidden viewBox="0 0 660 340" preserveAspectRatio="xMidYMax meet" className={className}>
      <defs>
        <linearGradient id="stone" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8d6cc4" /><stop offset="1" stopColor="#2a1652" />
        </linearGradient>
      </defs>
      <g fill="url(#stone)">
        {towers.map(([x, y, w]) => <path key={x} d={tower(x, y, w)} />)}
        <path d="M215 300V225h14v-12h14v12h16v-12h14v12h16v-12h14v12h90v-12h14v12h16v-12h14v12h14v75z" />
      </g>
      {towers.map(([x, y, w]) => <path key={x} d={`M${x + w / 2} ${y - w * 1.7}v-18l20 6-20 7`} fill="#ffb3d1" stroke="#e6e9f5" />)}
      {windows.map(([x, y], i) => <path key={i} className="twinkle" style={{ animationDelay: `-${i * 0.6}s` }} d={`M${x} ${y + 14}v-9q5-9 10 0v9z`} fill="#ffd98a" />)}
      <path d="M312 300v-30q18-28 36 0v30z" fill="#ffd98a" />
      <path d="M0 340V300q90-40 190-8 60-16 140 4 90-30 170-2 90-24 160 4v42z" fill="#1d0f40" />
      <path d="M322 298c24 12-40 20 4 42h62c-76-18-8-26-48-42z" fill="#ffd98a" opacity=".55" />
      <path d="M0 340v-18q120-30 240 6 90 18 180 0 130-34 240-6v18z" fill="#130a2a" />
      {Array.from({ length: 26 }, (_, i) => {
        const x = i < 13 ? 10 + i * 20 : 400 + (i - 13) * 20;
        const y = 316 + rand(i, 9) * 18;
        return <g key={i}><circle cx={x} cy={y} r="5" fill={["#ff8fbc", "#ffb3d1", "#cdb8f5"][i % 3]} /><circle cx={x} cy={y} r="2" fill="#fff0f6" /></g>;
      })}
    </svg>
  );
}

export function Clouds() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {[["-10%", "18%", "#cdb8f5"], ["60%", "32%", "#ffb3d1"], ["20%", "62%", "#b9d8ff"]].map(([left, top, c], i) => (
        <div key={i} className="float absolute h-32 w-[60%] rounded-full opacity-20 blur-3xl" style={{ left, top, background: c, animationDelay: `-${i * 2}s` }} />
      ))}
    </div>
  );
}
