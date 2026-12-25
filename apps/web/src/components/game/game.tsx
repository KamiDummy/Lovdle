"use client";

import { useCallback, useEffect, useState } from "react";
import type { GameResponse } from "@/types";
import { Loader } from "lucide-react";
import Board from "./board";
import { useRouter } from "next/navigation";
import { toast } from "../ui/toast";
import Keyboard from "./keyboard";
import type { GameStatus, LetterResult } from "@lovdle/shared";
import GameOver from "./game-over";
import { authClient } from "@/lib/auth-client";
import { getKeyStates } from "@/lib/key-states";

export default function Game() {
  const [game, setGame] = useState<GameResponse | null>(null);
  const [current, setCurrent] = useState<string>("");
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const { data: session, isPending } = authClient.useSession();
  const [animatedRow, setAnimatedRow] = useState<number | null>(null);

  useEffect(() => {
    if (animatedRow === null) return;
    const id = setTimeout(() => setAnimatedRow(null), 2000);
    return () => clearTimeout(id);
  }, [animatedRow]);

  const loadGame = useCallback(async (): Promise<GameResponse | null> => {
    try {
      const response = await fetch("/api/game");
      if (response.status === 401) {
        router.push("/login");
        return null;
      }
      if (!response.ok) {
        toast.add({ type: "error", description: "Something went wrong" });
        return null;
      }
      return await response.json();
    } catch {
      toast.add({ type: "error", description: "Something went wrong" });
      return null;
    }
  }, [router]);

  const submitGuess = useCallback(
    async (guess: string) => {
      setSubmitting(true);
      try {
        const response = await fetch("/api/game/guess", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ guess, date: game?.date }),
        });

        if (response.status === 401) {
          router.push("/login");
        } else if (response.status === 422) {
          const error: { message: string } = await response.json();
          toast.add({
            type: "error",
            description: error.message === "invalid_word" ? "Word doesn't exist" : error.message,
          });
        } else if (response.status === 409) {
          const fresh = await loadGame();
          if (fresh) setGame(fresh);
          setCurrent("");
          toast.add({
            type: "warning",
            description: "A new word started. Your last guess wasn't counted.",
          });
        } else if (!response.ok) {
          toast.add({
            type: "error",
            description: "Something went wrong",
          });
        } else {
          const data: { results: LetterResult[]; status: GameStatus } = await response.json();
          setGame(
            (g) =>
              g && {
                ...g,
                guesses: [...g.guesses, { word: guess, results: data.results }],
                status: data.status,
              },
          );
          setCurrent("");
          setAnimatedRow(game?.guesses.length ?? 0);
          if (data.status !== "in_progress") loadGame().then((g) => g && setGame(g));
        }
      } catch {
        toast.add({ type: "error", description: "Something went wrong" });
      } finally {
        setSubmitting(false);
      }
    },
    [game, loadGame, router],
  );

  const pressKey = useCallback(
    (key: string) => {
      if (game?.status !== "in_progress") return;

      key = key.toLowerCase();

      if (key === "enter" && current.length === 5 && !submitting) {
        submitGuess(current);
      } else if (key === "backspace") {
        if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
        setCurrent(current.slice(0, -1));
      } else if (/^[a-z]$/.test(key) && current.length < 5) {
        if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
        setCurrent(current + key);
      }
    },
    [current, game?.status, submitGuess, submitting],
  );
  useEffect(() => {
    loadGame().then((g) => g && setGame(g));
  }, [loadGame]);

  useEffect(() => {
    function handleKey(event: KeyboardEvent) {
      pressKey(event.key);
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [pressKey]);

  if (!game) return <Loader className="animate-spin size-10 text-foreground" />;
  const finished = game.status !== "in_progress" && animatedRow === null;

  return (
    <>
      <div className="min-h-8 text-center text-2xl font-heading wrap-break-word">
        {game.status === "in_progress" && !isPending && session ? `${session.user.name} is...` : ""}
      </div>
      <Board guesses={game.guesses} current={current} animatedRow={animatedRow} />
      {!finished ? (
        <Keyboard pressKey={pressKey} keyStates={getKeyStates(game.guesses)} />
      ) : (
        <GameOver status={game.status} answer={game.answer} />
      )}
    </>
  );
}
