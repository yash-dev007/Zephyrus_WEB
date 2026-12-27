import { Reveal } from "@/components/ui/Reveal";

const screens = [
  ["chat", "Chat", "Review a suggested fix for a task form that accepts blank titles."],
  ["notes", "Notes", "Keep your launch checklist open beside the conversation."],
  [
    "research",
    "Deep Research",
    "Choose how long to search and which model should write the report.",
  ],
];

export function DesktopPreview() {
  return (
    <Reveal as="fieldset" className="desktop-preview" step={2}>
      <legend className="sr-only">Desktop screenshots with sample data</legend>
      {screens.map(([id, label, caption], index) => (
        <div className="preview-option" key={id}>
          <input
            className="sr-only"
            type="radio"
            name="preview"
            id={`preview-${id}`}
            defaultChecked={index === 0}
          />
          <label htmlFor={`preview-${id}`}>{label}</label>
          <figure>
            <a
              href={`/assets/img/${id}.png`}
              aria-label={`Open full-size ${label} screenshot`}
            >
              <img
                src={`/assets/img/${id}.png`}
                width={1350}
                height={820}
                alt={`Zephyrus desktop showing ${label} with sample data`}
                loading="lazy"
              />
            </a>
            <figcaption>
              <span>Desktop preview · Sample data</span>
              {caption}
            </figcaption>
          </figure>
        </div>
      ))}
    </Reveal>
  );
}
