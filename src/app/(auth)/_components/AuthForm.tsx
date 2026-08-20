"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, LogIn, UserPlus } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm, type SubmitHandler } from "react-hook-form";
import { toast } from "sonner";

import {
  loginAction,
  registerAction,
  type AuthActionState,
} from "@/app/(auth)/actions";
import {
  loginSchema,
  registerSchema,
  type LoginInputType,
  type RegisterInputType,
} from "@/schemas/auth";

type AuthFormMode = "login" | "register";

const formCopy = {
  login: {
    title: "Log in",
    subtitle: "Enter your credentials to manage the status service.",
    submitLabel: "Log in",
    pendingLabel: "Logging in…",
    footerText: "Need an account?",
    footerLinkText: "Create one",
    footerHref: "/register",
  },
  register: {
    title: "Create account",
    subtitle: "Set up access to the status management dashboard.",
    submitLabel: "Create account",
    pendingLabel: "Creating account…",
    footerText: "Already have an account?",
    footerLinkText: "Log in",
    footerHref: "/login",
  },
} satisfies Record<AuthFormMode, Record<string, string>>;

export function AuthForm({ mode }: { mode: AuthFormMode }) {
  const router = useRouter();
  const copy = formCopy[mode];
  const schema = mode === "login" ? loginSchema : registerSchema;

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<RegisterInputType>({
    defaultValues: { email: "", password: "", confirmPassword: "" },
    resolver: zodResolver(schema) as never,
  });

  function applyServerFieldErrors(result: AuthActionState) {
    const fields = ["email", "password", "confirmPassword"] as const;

    for (const field of fields) {
      const message = result.errors?.[field]?.[0];
      if (message) setError(field, { type: "server", message });
    }
  }

  const onSubmit: SubmitHandler<RegisterInputType> = async (values) => {
    const action = mode === "login" ? loginAction : registerAction;
    const result = await action(values as LoginInputType & RegisterInputType);

    if (!result.success) {
      applyServerFieldErrors(result);
      toast.error(result.message ?? "Authentication failed.");
      return;
    }

    router.push("/");
    router.refresh();
  };

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <div className="mb-8 space-y-2 text-center">
        <h1 className="text-2xl font-semibold tracking-normal text-slate-950">
          {copy.title}
        </h1>
        <p className="text-sm leading-6 text-slate-600">{copy.subtitle}</p>
      </div>

      <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
        <div className="space-y-2">
          <label
            className="block text-sm font-medium text-slate-800"
            htmlFor="email"
          >
            Email
          </label>
          <input
            {...register("email")}
            id="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="you@example.com"
            aria-invalid={!!errors.email}
            className={`block h-11 w-full rounded-md border bg-white px-3 text-sm text-slate-950 outline-none transition focus:ring-2 disabled:cursor-not-allowed ${
              errors.email
                ? "border-red-500 focus:ring-red-100"
                : "border-slate-300 focus:ring-slate-200"
            }`}
          />
          {errors.email?.message && (
            <p className="text-sm leading-5 text-red-600">
              {errors.email.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <label
            className="block text-sm font-medium text-slate-800"
            htmlFor="password"
          >
            Password
          </label>
          <input
            {...register("password")}
            id="password"
            type="password"
            autoComplete={
              mode === "login" ? "current-password" : "new-password"
            }
            placeholder="Enter your password"
            aria-invalid={!!errors.password}
            className={`block h-11 w-full rounded-md border bg-white px-3 text-sm text-slate-950 outline-none transition focus:ring-2 disabled:cursor-not-allowed ${
              errors.password
                ? "border-red-500 focus:ring-red-100"
                : "border-slate-300 focus:ring-slate-200"
            }`}
          />
          {errors.password?.message && (
            <p className="text-sm leading-5 text-red-600">
              {errors.password.message}
            </p>
          )}
        </div>

        {mode === "register" && (
          <div className="space-y-2">
            <label
              className="block text-sm font-medium text-slate-800"
              htmlFor="confirmPassword"
            >
              Confirm password
            </label>
            <input
              {...register("confirmPassword")}
              id="confirmPassword"
              type="password"
              autoComplete="new-password"
              placeholder="Confirm your password"
              aria-invalid={!!errors.confirmPassword}
              className={`block h-11 w-full rounded-md border bg-white px-3 text-sm text-slate-950 outline-none transition focus:ring-2 disabled:cursor-not-allowed ${
                errors.confirmPassword
                  ? "border-red-500 focus:ring-red-100"
                  : "focus:border-slate-950 focus:ring-slate-200"
              }`}
            />
            {errors.confirmPassword?.message && (
              <p className="text-sm leading-5 text-red-600">
                {errors.confirmPassword.message}
              </p>
            )}
          </div>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-md bg-slate-950 px-4 text-sm font-medium text-white transition hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-300 focus:ring-offset-2 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" />
          ) : mode === "login" ? (
            <LogIn aria-hidden="true" className="h-4 w-4" />
          ) : (
            <UserPlus aria-hidden="true" className="h-4 w-4" />
          )}
          {isSubmitting ? copy.pendingLabel : copy.submitLabel}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-600">
        {copy.footerText}{" "}
        <Link
          className="font-medium text-slate-950 underline-offset-4 hover:underline"
          href={copy.footerHref}
        >
          {copy.footerLinkText}
        </Link>
      </p>
    </div>
  );
}
