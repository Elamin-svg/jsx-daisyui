"use client";

import { useRef } from "react";
import { Card } from "@registry/components/react/data-display/card";
import Button from "@registry/components/react/forms/button";
import { Input } from "@registry/components/react/forms/input";

const LENGTH = 6;

export function BlockAuthOtp() {
  const inputs = useRef<(HTMLInputElement | null)[]>([]);

  function handleInput(index: number, input: HTMLInputElement) {
    const digits = input.value.replace(/\D/g, "");
    if (digits.length <= 2) {
      // Typed one digit (possibly over an existing one): keep the newest.
      input.value = digits.slice(-1);
      if (input.value) inputs.current[index + 1]?.focus();
      return;
    }
    // A pasted or autofilled code: spread it across the following boxes.
    digits.split("").slice(0, LENGTH - index).forEach((digit, offset) => {
      const box = inputs.current[index + offset];
      if (box) box.value = digit;
    });
    inputs.current[Math.min(index + digits.length, LENGTH - 1)]?.focus();
  }

  function handleKeyDown(index: number, event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Backspace" && !event.currentTarget.value && index > 0) {
      inputs.current[index - 1]?.focus();
    }
  }

  return (
    <section className="grid w-full place-items-center bg-base-200 px-6 py-16">
      <Card variant="border" className="w-full max-w-md border-base-300">
        <Card.Body centered className="gap-5 sm:p-8">
          <div>
            <h2 className="text-2xl font-bold">Enter your code</h2>
            <p className="mt-1 text-sm text-pretty text-base-content/70">
              We sent a 6-digit code to <span className="font-medium text-base-content">you@company.com</span>.
            </p>
          </div>

          <form className="flex w-full flex-col gap-6" onSubmit={(event) => event.preventDefault()}>
            <fieldset className="flex justify-center gap-2">
              <legend className="sr-only">Verification code</legend>
              {Array.from({ length: LENGTH }, (_, index) => (
                <Input
                  key={index}
                  ref={(element) => {
                    inputs.current[index] = element;
                  }}
                  type="text"
                  inputMode="numeric"
                  autoComplete={index === 0 ? "one-time-code" : "off"}
                  maxLength={LENGTH}
                  aria-label={`Digit ${index + 1}`}
                  className="size-12 px-0 text-center text-xl font-semibold tabular-nums sm:size-14"
                  onChange={(event) => handleInput(index, event.target)}
                  onKeyDown={(event) => handleKeyDown(index, event)}
                  onFocus={(event) => event.target.select()}
                />
              ))}
            </fieldset>
            <Button type="submit" color="primary" block>
              Verify
            </Button>
          </form>

          <p className="text-sm text-base-content/70">
            Didn&apos;t get it?{" "}
            <Button type="button" variant="link" color="primary" size="sm" className="h-auto min-h-0 px-0 align-baseline font-medium">
              Send a new code
            </Button>
          </p>
        </Card.Body>
      </Card>
    </section>
  );
}
