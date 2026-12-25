import { buttonVariants } from "@/components/ui/button";
import { Card, CardAction, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

import Link from "next/link";
import LoginForm from "./components/login-form";

export const metadata = { title: "Sign in" };

export default function Login() {
  return (
    <main className="flex flex-1 justify-center items-center">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>Login to your account</CardTitle>
          <CardDescription>Enter your details below to login to your account</CardDescription>
          <CardAction>
            <Link href="/register" className={buttonVariants({ variant: "link" })}>
              Register
            </Link>
          </CardAction>
        </CardHeader>
        <LoginForm />
      </Card>
    </main>
  );
}
