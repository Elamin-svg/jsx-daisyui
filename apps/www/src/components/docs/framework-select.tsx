"use client";

import Image from "next/image";
import { Check, ChevronDown } from "lucide-react";
import { Dropdown } from "@registry/components/react/forms/dropdown";
import { frameworks, type Framework } from "@/lib/framework";
import { useDocsFramework } from "@/lib/use-docs-framework";
import ReactLogo from "../../../public/logos/react.svg";
import SolidjsLogo from "../../../public/logos/solidjs.webp";

const logos = { react: ReactLogo, solid: SolidjsLogo };

function FrameworkLogo({ framework }: { framework: Framework }) {
  return <Image src={logos[framework]} alt="" width={20} height={20} className="size-5" />;
}

/** Chooses whether the docs show the React or the SolidJS components. */
export function FrameworkSelect({ className = "" }: { className?: string }) {
  const { framework, select } = useDocsFramework();
  const current = frameworks.find((f) => f.value === framework)!;

  return (
    <Dropdown className={`w-full ${className}`}>
      <Dropdown.Trigger
        tabIndex={0}
        className="w-full justify-start gap-3 text-base font-medium"
        aria-label={`Framework: ${current.label}. Choose a framework`}
      >
        <FrameworkLogo framework={framework} />
        <span className="flex-1 text-left">{current.label}</span>
        <ChevronDown className="size-4 opacity-60" />
      </Dropdown.Trigger>
      <Dropdown.Content className="mt-2 w-full z-20">
        {frameworks.map((f) => (
          <Dropdown.Item key={f.value} anchor={false}>
            <button
              type="button"
              aria-pressed={f.value === framework}
              onClick={() => {
                select(f.value);
                (document.activeElement as HTMLElement | null)?.blur();
              }}
              className="flex items-center gap-3 py-2.5 text-base"
            >
              <FrameworkLogo framework={f.value} />
              <span className="flex-1">{f.label}</span>
              {f.value === framework && <Check className="size-4" />}
            </button>
          </Dropdown.Item>
        ))}
      </Dropdown.Content>
    </Dropdown>
  );
}
