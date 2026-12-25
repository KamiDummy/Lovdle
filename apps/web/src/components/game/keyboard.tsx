import { CornerDownLeft, Delete } from "lucide-react";
import { Button } from "../ui/button";
import { cn } from "@/lib/utils";
import type { LetterResult } from "@lovdle/shared";
import { letterColors } from "@/lib/letter-colors";

type KeyboardProps = {
  pressKey: (key: string) => void;
  keyStates: Record<string, LetterResult>;
};

export default function Keyboard({ pressKey, keyStates }: KeyboardProps) {
  const rows = ["qwertyuiop", "asdfghjkl", "zxcvbnm"];
  const keyClass = "col-span-2 h-12 min-w-0 rounded-sm px-0 text-lg";
  return (
    <div className="flex w-full flex-col gap-1 p-3">
      {rows.map((row, index) => (
        <div key={row} className="grid grid-cols-20 gap-1">
          {index === 2 && (
            <Button
              onClick={() => pressKey("enter")}
              className={cn(keyClass, "col-span-3")}
              aria-label="Enter"
            >
              <CornerDownLeft className="size-5" />
            </Button>
          )}

          {row.split("").map((letter, i) => (
            <Button
              key={letter}
              onClick={() => pressKey(letter)}
              variant="secondary"
              className={cn(
                keyClass,
                index === 1 && i === 0 && "col-start-2",
                keyStates[letter] && letterColors[keyStates[letter]],
              )}
            >
              {letter}
            </Button>
          ))}

          {index === 2 && (
            <Button
              onClick={() => pressKey("backspace")}
              className={cn(keyClass, "col-span-3")}
              aria-label="Backspace"
            >
              <Delete className="size-5" />
            </Button>
          )}
        </div>
      ))}
    </div>
  );
}
