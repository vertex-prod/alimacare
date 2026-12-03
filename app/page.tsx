import Link from "next/link";
import {
  ArrowRight,
  ClipboardList,
  ShieldCheck,
  Stethoscope,
  UserRound,
} from "lucide-react";

const staffOptions = [
  {
    href: "/doctor/login",
    label: "Doctor sign-in",
    description: "Review assigned patients and manage your shift.",
    icon: Stethoscope,
  },
  {
    href: "/admin/login",
    label: "Reception sign-in",
    description: "Assign patients, review assessments, and manage the queue.",
    icon: UserRound,
  },
];

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-gray-50">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-80 bg-gradient-to-br from-medical-blue-dark via-medical-blue to-[#3b82f6]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -left-24 top-24 h-72 w-72 rounded-full bg-medical-blue/10 blur-3xl" />
        <div className="absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-soft-green/10 blur-3xl" />
      </div>

      <div className="relative mx-auto flex min-h-screen w-full max-w-5xl flex-col px-4 py-8 sm:px-6 lg:px-8">
        <header className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15 text-white ring-1 ring-white/25 backdrop-blur">
              <Stethoscope className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-lg font-bold tracking-tight text-white">
                AlimaCare
              </p>
              <p className="text-xs text-white/75">
                Hospital Patient Flow
              </p>
            </div>
          </div>
          <span className="hidden items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white/80 ring-1 ring-white/20 sm:inline-flex">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            Secure access
          </span>
        </header>

        <section className="mt-14 max-w-2xl sm:mt-20">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
            Welcome
          </p>
          <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
            Choose how you want to continue
          </h1>
          <p className="mt-4 text-base leading-7 text-white/80 sm:text-lg">
            Patients can start an intake. Hospital staff can sign in to the
            doctor or reception dashboard.
          </p>
        </section>

        <section className="mt-10 grid gap-5 pb-10 sm:grid-cols-2">
          <Link
            href="/patient"
            className="group flex flex-col rounded-2xl border border-gray-200 bg-white p-6 shadow-xl shadow-slate-900/10 transition hover:-translate-y-0.5 hover:border-medical-blue/30 hover:shadow-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-medical-blue focus-visible:ring-offset-2"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-medical-blue-light text-medical-blue-dark">
              <ClipboardList className="h-6 w-6" aria-hidden="true" />
            </span>
            <h2 className="mt-5 text-xl font-semibold text-gray-900">
              Patient registration
            </h2>
            <p className="mt-2 flex-1 text-sm leading-6 text-gray-600">
              Fill out your visit details, get a queue ticket, and track your
              status from your phone.
            </p>
            <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-medical-blue-dark">
              Start intake
              <ArrowRight
                className="h-4 w-4 transition group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </span>
          </Link>

          <div className="flex flex-col rounded-2xl border border-gray-200 bg-white p-6 shadow-xl shadow-slate-900/10">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-soft-green-light text-soft-green-dark">
              <ShieldCheck className="h-6 w-6" aria-hidden="true" />
            </span>
            <h2 className="mt-5 text-xl font-semibold text-gray-900">
              Hospital staff
            </h2>
            <p className="mt-2 flex-1 text-sm leading-6 text-gray-600">
              Sign in with your authorised staff account to open your
              dashboard.
            </p>
            <div className="mt-6 space-y-3">
              {staffOptions.map((option) => {
                const Icon = option.icon;
                return (
                  <Link
                    key={option.href}
                    href={option.href}
                    className="group flex items-center gap-3 rounded-xl border border-gray-200 px-3 py-3 transition hover:border-medical-blue/30 hover:bg-medical-blue-light/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-medical-blue focus-visible:ring-offset-2"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-gray-600 transition group-hover:bg-white group-hover:text-medical-blue-dark">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-semibold text-gray-900">
                        {option.label}
                      </span>
                      <span className="mt-0.5 block text-xs leading-5 text-gray-500">
                        {option.description}
                      </span>
                    </span>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-gray-400 transition group-hover:translate-x-0.5 group-hover:text-medical-blue-dark"
                      aria-hidden="true"
                    />
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        <footer className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-gray-200 py-6 text-xs text-gray-500">
          <p>AlimaCare Hospital Patient Flow</p>
          <p>Authorised staff access is logged.</p>
        </footer>
      </div>
    </main>
  );
}
