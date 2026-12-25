import type { LetterResult } from "@lovdle/shared";
import Cell from "./cell";
type RowProps = {
  word?: string;
  results?: LetterResult[];
  animate: boolean;
};

export default function Row({ word, results, animate }: RowProps) {
  return (
    <div className="flex gap-2">
      {Array.from({ length: 5 }, (_, i) => (
        <Cell key={i} result={results?.[i]} letter={word?.[i]} animate={animate} delay={i * 300} />
      ))}
    </div>
  );
}
