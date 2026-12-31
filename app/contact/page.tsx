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
          <div className="sb-page-glow rounded-2xl border border-[#3B4D7A]/34 bg-[#141A30]/80 p-6 shadow-[inset_0_1px_0_rgba(241,244,249,0.08)]">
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

          <div className="sb-workbench divide-y divide-[#3B4D7A]/26">
            {CHANNELS.map((ch) => {
              const Icon = ch.icon;
              const inner = (
                <>
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#3B4D7A]/45 bg-[#0E1325] text-[#0EA5E9] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-xs text-[#F1F4F9]/62">{ch.label}</div>
                    <div className="text-sm font-semibold text-white">{ch.value}</div>
                  </div>
                </>
              );

              if (ch.external) {
                return (
                  <a
                    key={ch.label}
                    href={ch.href}
                    className="flex items-center gap-4 p-5 transition-colors hover:bg-[#1E2747]/45"
                  >
                    {inner}
                  </a>
                );
              }

              return (
                <Link
                  key={ch.label}
                  href={ch.href}
                  className="flex items-center gap-4 p-5 transition-colors hover:bg-[#1E2747]/45"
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
