import { auth } from "@clerk/nextjs/server";
import Link from "next/link";
import AdminHeader from "@/components/AdminHeader";

const forms = [
  {
    href: "/company",
    title: "Company Input Form",
    description: "Add a manufacturer's contact details and public profile.",
  },
  {
    href: "/products/thrusters",
    title: "Product Input Form - Thrusters",
    description: "Add a thruster product, its specifications, and files.",
  },
];

export default async function HomePage() {
  await auth.protect();

  return (
    <>
      <AdminHeader />
      <main className="mx-auto max-w-3xl px-5 py-12 sm:py-20">
        <h1 className="text-2xl font-bold tracking-tight">Input forms</h1>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {forms.map(({ href, title, description }) => (
            <li key={href}>
              <Link
                href={href}
                className="block h-full rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-[#7367f0]"
              >
                <h2 className="font-semibold text-[#29245b]">{title}</h2>
                <p className="mt-2 text-sm text-slate-600">{description}</p>
              </Link>
            </li>
          ))}
        </ul>
      </main>
    </>
  );
}
