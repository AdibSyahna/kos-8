"use client";

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { useActionState } from "react"
import { login } from "@/actions/auth.action"

export function LoginForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const [state, LoginAction, pending] = useActionState(login, undefined);

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card>
        <CardHeader>
          <CardTitle>Login to your account</CardTitle>
        </CardHeader>
        <CardContent>
          <form action={LoginAction}>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="user">Username</FieldLabel>
                <Input
                  id="user"
                  name="user"
                  disabled={pending}
                  type="text"
                  placeholder="Username"
                  required
                />
              </Field>
              <Field>
                <div className="flex items-center">
                  <FieldLabel htmlFor="password">Password</FieldLabel>
                </div>
                <Input id="password" name="password" disabled={pending} type="password" required />
              </Field>
              <Field>
                <Button disabled={pending} type="submit">
                  Login
                </Button>
                {state?.error && (
                  <FieldDescription className="text-destructive">
                    {String(state.error)}
                  </FieldDescription>
                )}
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
