import Link from "next/link";
import AuthButton from "./auth-button";
import ThemeToggle from "./theme-toggle";
import { Heart } from "lucide-react";

export default function Header() {
  return (
    <header className="flex justify-between items-center p-4">
      <div className="flex justify-center items-center">
        <Link href="/" className="flex items-center gap-2 text-xl font-bold text-primary">
          <Heart className="size-5 fill-primary" /> Lovdle
        </Link>
      </div>
      <div className="flex items-center justify-center gap-5">
        <AuthButton />
        <ThemeToggle />
      </div>
    </header>
  );
}
