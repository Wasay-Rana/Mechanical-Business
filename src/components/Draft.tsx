export const showDraft = process.env.NEXT_PUBLIC_SHOW_DRAFT_MARKERS !== "false";
export function Draft({ children = "Draft" }: { children?: React.ReactNode }) {
  if (!showDraft) return null;
  return <span className="ml-2 inline-block max-w-full border border-amber-400/60 px-1.5 py-0.5 align-middle font-mono text-[10px] uppercase tracking-widest text-amber-300">{children}</span>;
}
