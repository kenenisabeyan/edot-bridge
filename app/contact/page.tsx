import Link from "next/link";
import { ContactForm } from "@/components/contact/ContactForm";
import { IconBuilding, IconGlobe, IconMessageSquare } from "@/components/ui/Icons";

const CHANNELS = [
  {
    icon: IconMessageSquare,
    label: "Engineering & Support Email",
    value: "hello@skillbridge.dev",
    href: "mailto:hello@skillbridge.dev",
    external: true,
  },
  {
    icon: IconBuilding,
    label: "Employer Partnerships",
    value: "Addis Ababa Innovation Corridor",
    href: "/employer/dashboard",
    external: false,
  },
  {
    icon: IconGlobe,
    label: "Localization & Open API",
    value: "Inspect Platform Endpoints",
    href: "/api-docs",
    external: false,
  },
];

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-5">
          <div className="luxury-box p-7 sm:p-8">
            <div className="mb-3 inline-flex items-center gap-2 rounded-md border border-[#3B4D7A] bg-[#151B30] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#0EA5E9]">
              <IconMessageSquare className="h-3.5 w-3.5" />
              Contact SkillBridge
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-white">
              Partner With Our Engineering Team
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#F1F4F9]/80">
              Reach out for cohort onboarding, employer certificate verification integrations, or
              curriculum feedback.
            </p>
          </div>

          <div className="space-y-3">
            {CHANNELS.map((ch) => {
              const Icon = ch.icon;
              const inner = (
                <>
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#3B4D7A] bg-[#151B30] text-[#0EA5E9]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xs text-[#F1F4F9]/65">{ch.label}</div>
                    <div className="text-sm font-semibold text-white">{ch.value}</div>
                  </div>
                </>
              );

              if (ch.external) {
                return (
                  <a
                    key={ch.label}
                    href={ch.href}
                    className="luxury-box flex items-center gap-4 p-5 transition-colors hover:border-[#0EA5E9]"
                  >
                    {inner}
                  </a>
                );
              }

              return (
                <Link
                  key={ch.label}
                  href={ch.href}
                  className="luxury-box flex items-center gap-4 p-5 transition-colors hover:border-[#0EA5E9]"
                >
                  {inner}
                </Link>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
