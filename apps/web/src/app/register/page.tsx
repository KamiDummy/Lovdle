import { buttonVariants } from "@/components/ui/button";
import { Card, CardAction, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

import Link from "next/link";
import RegisterForm from "./components/register-form";

export const metadata = { title: "Sign up" };

export default function Register() {
  return (
    <main className="flex flex-1 justify-center items-center">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>Register your account</CardTitle>
          <CardDescription>Enter your details below to create an account</CardDescription>
          <CardAction>
            <Link href="/login" className={buttonVariants({ variant: "link" })}>
              Log In
            </Link>
          </CardAction>
        </CardHeader>
        <RegisterForm />
      </Card>
    </main>
  );
}
