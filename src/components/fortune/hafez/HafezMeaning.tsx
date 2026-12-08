type HafezMeaningProps = {
  meaning: string;
};

export default function HafezMeaning({ meaning }: HafezMeaningProps) {
  return (
    <section
      className="rounded-[1.8rem] border p-6 sm:p-8"
      style={{
        background: "var(--glass-bg)",
        borderColor: "var(--glass-border)",
        boxShadow: "var(--glass-shadow)",
        backdropFilter: "blur(18px)",
        WebkitBackdropFilter: "blur(18px)",
      }}
      aria-labelledby="hafez-meaning-title"
    >
      <div className="mb-5 flex items-center gap-3">
        <span className="text-xl" style={{ color: "var(--gold-text)" }} aria-hidden="true">✧</span>
        <div>
          <p className="text-xs" style={{ color: "var(--gold-text)" }}>خوانش سادهٔ شعر</p>
          <h2 id="hafez-meaning-title" className="mt-1 text-lg font-bold" style={{ color: "var(--foreground)" }}>
            معنی غزل حافظ به زبان ساده
          </h2>
        </div>
      </div>
      <p className="text-sm leading-9 sm:text-base" style={{ color: "var(--muted)" }}>
        {meaning}
      </p>
    </section>
  );
}
