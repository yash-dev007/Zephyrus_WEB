import { Reveal } from "@/components/ui/Reveal";

const screens = [
  { id: "chat", label: "Chat", width: 1917, height: 1078, caption: "" },
  {
    id: "notes",
    label: "Notes",
    width: 1917,
    height: 1076,
    caption: "Keep your launch checklist open beside the conversation.",
  },
  {
    id: "research",
    label: "Deep Research",
    width: 1350,
    height: 820,
    caption: "Choose how long to search and which model should write the report.",
  },
];

export function DesktopPreview() {
  return (
    <Reveal as="fieldset" className="desktop-preview" step={2}>
      <legend className="sr-only">Desktop screenshots with sample data</legend>
      {screens.map(({ id, label, width, height, caption }, index) => (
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
                width={width}
                height={height}
                alt={`Zephyrus desktop showing ${label} with sample data`}
                loading="lazy"
              />
            </a>
            {caption ? <figcaption>{caption}</figcaption> : null}
          </figure>
        </div>
      ))}
    </Reveal>
  );
}
