type EvidenceListProps = {
  heading: string;
  items: string[];
};

export function EvidenceList({ heading, items }: EvidenceListProps) {
  if (items.length === 0) {
    return null;
  }

  return (
    <div>
      <h4 className="text-sm font-semibold text-slate-300">{heading}</h4>
      <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-slate-300">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
