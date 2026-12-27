import { Loader2 } from "lucide-react";

export default function Loading() {
  return (
    <div className="grid min-h-[50vh] place-items-center text-ink/45" role="status">
      <span className="flex items-center gap-3 text-[0.95rem] font-semibold">
        <Loader2 className="h-6 w-6 animate-spin" aria-hidden="true" /> Loading…
      </span>
    </div>
  );
}
