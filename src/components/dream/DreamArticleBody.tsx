import type { DreamArticleSection } from "@/data/dream-library";

export default function DreamArticleBody({
  sections,
}: {
  sections: DreamArticleSection[];
}) {
  return (
    <div className="nv-dl-article-body">
      {sections.map((section) => (
        <section
          key={section.id}
          id={section.id}
          className="nv-dl-section-block"
        >
          <h2 className="nv-dl-section-block__title">{section.title}</h2>

          {section.paragraphs?.length ? (
            <div className="nv-dl-prose">
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 80)}>{paragraph}</p>
              ))}
            </div>
          ) : null}

          {section.subsections?.length ? (
            <div className="nv-dl-subsections">
              {section.subsections.map((subsection) => (
                <div key={subsection.title} className="nv-dl-subsection">
                  <h3>{subsection.title}</h3>
                  <div className="nv-dl-prose">
                    {subsection.paragraphs.map((paragraph) => (
                      <p key={paragraph.slice(0, 80)}>{paragraph}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : null}

          {section.scenarios?.length ? (
            <ul className="nv-dl-scenarios">
              {section.scenarios.map((scenario) => (
                <li key={scenario.title} className="nv-dl-scenario">
                  <p className="nv-dl-scenario__title">{scenario.title}</p>
                  {scenario.text.split("\n").map((text) => (
                    <p key={text.slice(0, 80)}>{text}</p>
                  ))}
                </li>
              ))}
            </ul>
          ) : null}

          {section.faq?.length ? (
            <div className="nv-dl-faq">
              {section.faq.map((item) => (
                <details key={item.question} className="nv-dl-faq__item">
                  <summary className="nv-dl-faq__question">{item.question}</summary>
                  <p className="nv-dl-faq__answer">{item.answer}</p>
                </details>
              ))}
            </div>
          ) : null}

          {section.references?.length ? (
            <ul className="nv-dl-refs">
              {section.references.map((reference) => (
                <li key={reference.title}>
                  {reference.url ? (
                    <a href={reference.url} target="_blank" rel="noreferrer">
                      {reference.title || reference.url}
                    </a>
                  ) : (
                    reference.title
                  )}
                  {reference.note ? <small>{reference.note}</small> : null}
                </li>
              ))}
            </ul>
          ) : null}

          {section.relatedLine ? (
            <p className="nv-dl-related-line">
              <strong>مطالب مرتبط:</strong> {section.relatedLine}
            </p>
          ) : null}
          {section.editorialNote ? (
            <p className="nv-dl-editorial-note">
              <strong>یادداشت تحریریه:</strong> {section.editorialNote}
            </p>
          ) : null}
        </section>
      ))}
    </div>
  );
}
