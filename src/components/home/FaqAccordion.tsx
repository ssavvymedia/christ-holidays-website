export type FaqItem = { question: string; answer: string };

export default function FaqAccordion({ items }: { items: FaqItem[] }) {
  return (
    <div className="divide-y divide-slate-200 overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-100">
      {items.map((item, index) => (
        <details key={item.question} className="group" open={index === 0}>
          <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-navy [&::-webkit-details-marker]:hidden">
            <span>{item.question}</span>
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-sky text-sm font-bold text-navy group-open:hidden" aria-hidden="true">
              +
            </span>
            <span className="hidden h-7 w-7 shrink-0 items-center justify-center rounded-full bg-sky text-sm font-bold text-navy group-open:flex" aria-hidden="true">
              −
            </span>
          </summary>
          <p className="px-5 pb-5 text-sm leading-relaxed text-slate-700">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
