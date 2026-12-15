"use client";
import { Button } from "@/components/ui/button";
import { CardContent, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "@/components/ui/toast";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import type { SubmitEvent } from "react";

export default function RegisterForm() {
  const router = useRouter();

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);

    const password = String(form.get("password"));
    const confirmPassword = String(form.get("confirm-password"));
    if (password !== confirmPassword) {
      toast.add({
        type: "error",
        description: "Passwords don't match",
      });
      return;
    }

    const name = String(form.get("name"));
    const email = String(form.get("email"));

    const { error } = await authClient.signUp.email({
      name: name,
      email: email,
      password: password,
    });
    if (error) {
      toast.add({ type: "error", description: error.message ?? "Something went wrong" });
      return;
    }
    toast.add({ type: "success", description: "Account created successfully" });
    router.push("/");
  };

  return (
    <>
      <CardContent>
        <form id="register-form" onSubmit={handleSubmit}>
          <div className="flex flex-col gap-6">
            <div className="grid gap-2">
              <Label htmlFor="display-name">Display Name</Label>
              <Input
                id="display-name"
                name="name"
                type="text"
                placeholder="Lovdle Champion"
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="lovdle@example.com"
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                name="password"
                minLength={8}
                maxLength={128}
                type="password"
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="confirm-password">Confirm Password</Label>
              <Input
                id="confirm-password"
                minLength={8}
                maxLength={128}
                name="confirm-password"
                type="password"
                required
              />
            </div>
          </div>
        </form>
      </CardContent>
      <CardFooter className="flex-col gap-2">
        <Button type="submit" form="register-form" className="w-full">
          Register
        </Button>
      </CardFooter>
    </>
  );
}
