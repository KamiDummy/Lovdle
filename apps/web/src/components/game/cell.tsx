import { letterColors } from "@/lib/letter-colors";
import { cn } from "@/lib/utils";
import type { LetterResult } from "@lovdle/shared";

type CellProps = {
  letter?: string;
  result?: LetterResult;
  animate?: boolean;
  delay: number;
};

export default function Cell({ letter, result, animate, delay }: CellProps) {
  const base =
    "flex size-14 border-2 items-center justify-center rounded-sm text-2xl font-bold uppercase";

  return (
    <span
      style={{
        animationDelay: `${animate ? delay : 0}ms`,
      }}
      className={cn(
        base,
        result ? letterColors[result] : "border-border text-foreground",
        animate && "animate-flip",
      )}
    >
      {letter}
    </span>
  );
}
