"use client";

import { useEffect, useState } from "react";
import type { GameResponse } from "@/types";
import { Loader } from "lucide-react";
import Board from "./board";
import { useRouter } from "next/navigation";
import { toast } from "../ui/toast";

export default function Game() {
  const [game, setGame] = useState<GameResponse | null>(null);
  const [current, setCurrent] = useState<string>("");
  const router = useRouter();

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
      if (game?.status !== "in_progress") return;

      const keyPressed = event.key.toLowerCase();

      if (keyPressed === "backspace" && current.length > 0) {
        setCurrent(current.slice(0, -1));
      } else if (current.length < 5 && /^[a-z]$/.test(keyPressed)) {
        setCurrent(current + keyPressed);
      }
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [current, game?.status]);

  if (!game) return <Loader className="animate-spin size-10 text-foreground" />;
  return <Board guesses={game.guesses} current={current} />;
}
