import { formatCountdown, secondsUntilMidnight } from "@/lib/next-word";
import { useEffect, useState } from "react";
import { Button } from "../ui/button";

export default function NextWord() {
  const [nextDay] = useState(() => Date.now() + secondsUntilMidnight(new Date()) * 1000);
  const [msLeft, setMsLeft] = useState(() => nextDay - Date.now());

  useEffect(() => {
    const id = setInterval(() => setMsLeft(nextDay - Date.now()), 1000);
    return () => clearInterval(id);
  }, [nextDay]);

  function handleRefresh() {
    window.location.reload();
  }

  if (msLeft <= 0) {
    return <Button onClick={handleRefresh}>New word available! Click to play!</Button>;
  }
  return <div>New word in: {formatCountdown(msLeft)}</div>;
}
