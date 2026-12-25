import { letterColors } from "@/lib/letter-colors";
import { cn } from "@/lib/utils";
import type { LetterResult } from "@lovdle/shared";

type CellProps = {
  letter?: string;
  result?: LetterResult;
};

export default function Cell({ letter, result }: CellProps) {
  const base = "flex size-14 items-center justify-center rounded-sm text-2xl font-bold uppercase";

  return (
    <span
      className={cn(base, result ? letterColors[result] : "border-2 border-border text-foreground")}
    >
      {letter}
    </span>
  );
}
