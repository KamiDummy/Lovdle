import Link from "next/link";
import AuthButton from "./auth-button";

export default function Header() {
  return (
    <header className="flex justify-between items-center p-4">
      <div className="flex justify-center items-center">
        <Link href="/">Lovdle</Link>
      </div>
      <AuthButton />
    </header>
  );
}
