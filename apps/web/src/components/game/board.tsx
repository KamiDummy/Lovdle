import Row from "./row";
import type { Guess } from "@/types";

type BoardProps = {
  guesses: Guess[];
  current: string;
};

export default function Board({ guesses, current }: BoardProps) {
  return (
    <div className="flex flex-col gap-2">
      {Array.from({ length: 6 }, (_, i) => {
        if (i === guesses.length) {
          return <Row key={i} word={current} />;
        }
        return <Row key={i} word={guesses[i]?.word} results={guesses[i]?.results} />;
      })}
    </div>
  );
}
