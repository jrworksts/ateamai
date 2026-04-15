export function Logo() {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-ember via-coral to-gold text-lg font-bold text-white shadow-glow">
        A
      </div>
      <div>
        <p className="font-display text-lg font-semibold tracking-tight text-white">ATeam AI</p>
        <p className="text-xs uppercase tracking-[0.24em] text-white/50">Creative Career OS</p>
      </div>
    </div>
  );
}
