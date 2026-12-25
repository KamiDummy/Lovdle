import Row from "./row";
import type { Guess } from "@/types";

type BoardProps = {
  guesses: Guess[];
  current: string;
  animatedRow: number | null;
};

export default function Board({ guesses, current, animatedRow }: BoardProps) {
  return (
    <div className="flex flex-col gap-2">
      {Array.from({ length: 6 }, (_, i) => {
        if (i === guesses.length) {
          return <Row key={i} word={current} animate={i === animatedRow} />;
        }
        return (
          <Row
            key={i}
            word={guesses[i]?.word}
            results={guesses[i]?.results}
            animate={i === animatedRow}
          />
        );
      })}
    </div>
  );
}
