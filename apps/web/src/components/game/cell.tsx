import type { LetterResult } from "@lovdle/shared";
import { cn } from "@/lib/utils";

type CellProps = {
  letter?: string;
  result?: LetterResult;
};

const colors: Record<LetterResult, string> = {
  correct: "bg-correct",
  present: "bg-present",
  absent: "bg-absent",
};

export default function Cell({ letter, result }: CellProps) {
  const base = "flex size-14 items-center justify-center rounded-sm text-2xl font-bold uppercase";

  return (
    <span className={cn(base, result ? colors[result] : "border-2 border-border text-foreground")}>
      {letter}
    </span>
  );
}
