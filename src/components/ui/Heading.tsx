/** Turns "Your *wedding,* start to finish" into text with the starred words underlined in gold. */
export function Stressed({ text }: { text: string }) {
  return text.split("*").map((part, i) => (i % 2 ? <em key={i}>{part}</em> : part));
}

export function PageHeading({
  title,
  lead,
  children,
}: {
  title: string;
  lead: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="wrap pt-12 pb-9 md:pt-24 md:pb-16">
      <div className="flex flex-col items-start justify-between gap-7 lg:flex-row lg:items-end">
        <h1 className="type-h1 enter-rise max-w-[51rem] text-balance">
          <Stressed text={title} />
        </h1>
        <p
          className="type-lead enter-rise shrink-0 text-muted lg:w-[26rem]"
          style={{ "--i": 1 } as React.CSSProperties}
        >
          {lead}
        </p>
      </div>
      {children}
    </div>
  );
}

export function CentredHeading({ title, lead }: { title: string; lead?: string }) {
  return (
    <div className="flex flex-col items-center gap-4.5 text-center">
      <h2 className="type-h2 text-balance">
        <Stressed text={title} />
      </h2>
      {lead && <p className="max-w-[37.5rem] text-muted">{lead}</p>}
    </div>
  );
}

/** Marks sample content, so nobody mistakes it for the real thing. */
export function SampleTag() {
  return (
    <span className="type-label inline-block rounded-full bg-soft px-3 py-1.5 text-[0.8125rem]">
      Placeholder
    </span>
  );
}
