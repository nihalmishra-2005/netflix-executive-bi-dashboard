/**
 * SectionHeader — consistent eyebrow + title + optional description
 * used above every chart group and page section.
 */
export default function SectionHeader({ eyebrow, title, description, action }) {
  return (
    <div className="flex items-start justify-between gap-4 mb-5">
      <div>
        {eyebrow && (
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-signal-amber mb-1.5" style={{ color: "var(--color-signal-amber)" }}>
            {eyebrow}
          </p>
        )}
        <h2 className="text-xl font-semibold text-text-primary" style={{ color: "var(--color-text-primary)" }}>
          {title}
        </h2>
        {description && (
          <p className="text-sm mt-1" style={{ color: "var(--color-text-secondary)" }}>
            {description}
          </p>
        )}
      </div>
      {action && <div>{action}</div>}
    </div>
  );
}
