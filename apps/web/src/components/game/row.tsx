import type { LetterResult } from "@lovdle/shared";
import Cell from "./cell";
type RowProps = {
  word?: string;
  results?: LetterResult[];
};

export default function Row({ word, results }: RowProps) {
  return (
    <div className="flex gap-2">
      {Array.from({ length: 5 }, (_, i) => (
        <Cell key={i} result={results?.[i]} letter={word?.[i]} />
      ))}
    </div>
  );
}
