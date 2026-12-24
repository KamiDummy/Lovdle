"use client";
import { authClient } from "@/lib/auth-client";
import { Button, buttonVariants } from "../ui/button";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function AuthButton() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  async function handleSignOut() {
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          router.push("/login");
        },
      },
    });
  }

  if (isPending) return null;

  if (!session) {
    return (
      <Link href="/login" className={buttonVariants()}>
        Log in
      </Link>
    );
  }
  return (
    <div className="flex gap-2 items-center">
      {session.user.name.slice(0, 12)}
      <Button onClick={handleSignOut}>Sign Out</Button>
    </div>
  );
}
