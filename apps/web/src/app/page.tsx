import Game from "@/components/game/game";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col items-center justify-center gap-6 px-2 py-6">
      <Game />
    </main>
  );
}
