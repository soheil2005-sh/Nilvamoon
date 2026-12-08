
type FortuneIntroProps = {
  eyebrow?: string;
  title: string;
  description: string;
};

export default function FortuneIntro({
  eyebrow,
  title,
  description,
}: FortuneIntroProps) {
  return (
    <section className="mx-auto mb-12 max-w-3xl text-center">
      {eyebrow && (
        <p
          className="mb-4 text-sm font-medium"
          style={{ color: "var(--gold-text)" }}
        >
          {eyebrow}
        </p>
      )}

      <h1
        className="text-3xl font-bold leading-relaxed sm:text-4xl"
        style={{ color: "var(--foreground)" }}
      >
        {title}
      </h1>

      <p
        className="mx-auto mt-5 max-w-2xl text-sm leading-9 sm:text-base"
        style={{ color: "var(--muted)" }}
      >
        {description}
      </p>
    </section>
  );
}
