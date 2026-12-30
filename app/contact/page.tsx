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
          <div className="border-b border-[#3B4D7A]/24 pb-6">
            <div className="sb-kicker mb-3">
              <IconMessageSquare className="h-3.5 w-3.5" />
              <span>Contact SkillBridge</span>
            </div>
            <h1 className="sb-page-title text-3xl">Partner With Our Engineering Team</h1>
            <p className="sb-lead mt-3 text-sm">
              Reach out for cohort onboarding, employer certificate verification integrations, or
              curriculum feedback.
            </p>
          </div>

          <div className="divide-y divide-[#3B4D7A]/24 overflow-hidden rounded-2xl border border-[#3B4D7A]/28 bg-[#12182B]">
            {CHANNELS.map((ch) => {
              const Icon = ch.icon;
              const inner = (
                <>
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#3B4D7A]/32 bg-[#161D33] text-[#0EA5E9]">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-xs text-[#F1F4F9]/60">{ch.label}</div>
                    <div className="text-sm font-semibold text-white">{ch.value}</div>
                  </div>
                </>
              );

              if (ch.external) {
                return (
                  <a
                    key={ch.label}
                    href={ch.href}
                    className="flex items-center gap-4 p-5 transition-colors hover:bg-[#192038]/60"
                  >
                    {inner}
                  </a>
                );
              }

              return (
                <Link
                  key={ch.label}
                  href={ch.href}
                  className="flex items-center gap-4 p-5 transition-colors hover:bg-[#192038]/60"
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
