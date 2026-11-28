"use client";
import { cn } from "@/lib/utils";

import { Button } from "@/components/ui/button";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldTitle,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { RegisterAction } from "../_actions/authActions";
import Link from "next/link";
import { useActionState, useEffect } from "react";
import { toast } from "sonner";

export function RegisterForm({
  className,
  ...props
}: React.ComponentProps<"form">) {
  const [state, action, pending] = useActionState(RegisterAction, false);

  useEffect(() => {
    if (!state) return;
    if (state.success) {
      toast.success("Sign up successful. Please Login");
    }
    if (!state.success) {
      toast.error("registration failed");
    }
  }, [state]);

  return (
    <form
      action={action}
      className={cn("flex flex-col gap-6 ", className)}
      {...props}
    >
      <FieldGroup>
        <div className="flex flex-col items-center gap-1 text-center ">
          <h1 className="text-2xl font-bold">Create your account</h1>
          <p className="text-sm text-balance text-muted-foreground">
            Fill in the form below to create your account
          </p>
        </div>
        <Field>
          <FieldLabel htmlFor="name">Full Name</FieldLabel>
          <Input
            id="name"
            name="name"
            type="text"
            placeholder="John Doe"
            required
            className="bg-background"
          />
        </Field>
        <Field>
          <FieldLabel htmlFor="email">Email</FieldLabel>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="m@example.com"
            required
            className="bg-background"
          />
        </Field>
        <Field>
          <FieldLabel htmlFor="password">Password</FieldLabel>
          <Input
            id="password"
            name="password"
            type="password"
            required
            className="bg-background"
          />
          <FieldDescription>
            Must be at least 8 characters long.
          </FieldDescription>
        </Field>

        <Field>
          <FieldLabel>Role</FieldLabel>

          <RadioGroup name="role" defaultValue="USER" className="max-w-sm">
            <FieldLabel htmlFor="plus-plan">
              <Field orientation="horizontal">
                <FieldContent>
                  <FieldTitle>Customer</FieldTitle>
                  <FieldDescription>I want book service</FieldDescription>
                </FieldContent>
                <RadioGroupItem value="CUSTOMER" id="plus-plan" />
              </Field>
            </FieldLabel>
            <FieldLabel htmlFor="pro-plan">
              <Field orientation="horizontal">
                <FieldContent>
                  <FieldTitle>Technician</FieldTitle>
                  <FieldDescription>I want to provide service</FieldDescription>
                </FieldContent>
                <RadioGroupItem value="TECHNICIAN" id="pro-plan" />
              </Field>
            </FieldLabel>
          </RadioGroup>
        </Field>
        <Field>
          {pending ? (
            <Button className="bg-yellow-600" type="submit">
              Creating . . . .
            </Button>
          ) : (
            <Button>Create Account </Button>
          )}
          <FieldDescription className="px-6 text-center">
            Already have an account? <Link href="/login">Sign in</Link>
          </FieldDescription>
        </Field>
      </FieldGroup>
    </form>
  );
}
