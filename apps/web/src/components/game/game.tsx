"use client";

import { useCallback, useEffect, useState } from "react";
import type { GameResponse } from "@/types";
import { Loader } from "lucide-react";
import Board from "./board";
import { useRouter } from "next/navigation";
import { toast } from "../ui/toast";
import Keyboard from "./keyboard";

export default function Game() {
  const [game, setGame] = useState<GameResponse | null>(null);
  const [current, setCurrent] = useState<string>("");
  const router = useRouter();

  const pressKey = useCallback(
    (key: string) => {
      if (game?.status !== "in_progress") return;

      key = key.toLowerCase();

      if (key === "backspace") {
        setCurrent((c) => c.slice(0, -1));
      } else if (/^[a-z]$/.test(key)) {
        setCurrent((c) => (c.length < 5 ? c + key : c));
      }
    },
    [game?.status],
  );
  useEffect(() => {
    async function loadGame() {
      const response = await fetch("/api/game");
      if (response.status === 401) {
        router.push("/login");
        return;
      }
      if (!response.ok) {
        toast.add({ type: "error", description: "Something went wrong" });
        return;
      }
      setGame(await response.json());
    }
    loadGame();
  }, [router]);

  useEffect(() => {
    function handleKey(event: KeyboardEvent) {
      pressKey(event.key);
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [pressKey]);

  if (!game) return <Loader className="animate-spin size-10 text-foreground" />;
  return (
    <>
      <Board guesses={game.guesses} current={current} />
      <Keyboard pressKey={pressKey} />
    </>
  );
}
