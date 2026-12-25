import { authClient } from "@/lib/auth-client";
import type { GameStatus } from "@lovdle/shared";
import { LoaderIcon } from "lucide-react";
import NextWord from "./next-word";

type GameOverProps = { status: GameStatus; answer: string | null };

export default function GameOver({ status, answer }: GameOverProps) {
  const { data: session, isPending } = authClient.useSession();

  if (!isPending && session && answer)
    if (status === "won") {
      return (
        <>
          <p className="text-lg text-foreground">
            You got it! {session.user.name} is{" "}
            <span className="text-primary uppercase font-bold">{answer}</span>
          </p>
          <NextWord />
        </>
      );
    } else {
      return (
        <>
          <p className="text-lg text-foreground">
            Better luck next time! The word was{" "}
            <span className="text-primary uppercase font-bold">{answer}</span>
          </p>
          <NextWord />
        </>
      );
    }
  return <LoaderIcon className="animate-spin size-4 inline" />;
}
