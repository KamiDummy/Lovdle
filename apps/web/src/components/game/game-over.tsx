import type { GameStatus } from "@lovdle/shared";
import { LoaderIcon } from "lucide-react";

type GameOverProps = { status: GameStatus; answer: string | null };

export default function GameOver({ status, answer }: GameOverProps) {
  if (status === "won") return <p className="text-lg text-foreground">You did it!</p>;
  return (
    <p className="text-lg text-foreground">
      Better luck next time! The word was{" "}
      <span className="text-primary uppercase font-bold">
        {answer ?? <LoaderIcon className="animate-spin size-4 inline" />}
      </span>
    </p>
  );
}
