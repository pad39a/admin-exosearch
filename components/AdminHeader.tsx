import { UserButton } from "@clerk/nextjs";
import Link from "next/link";

export default function AdminHeader() {
  return (
    <header className="flex min-h-14 items-center justify-between px-5 pt-3 sm:px-8">
      <Link
        href="/"
        className="text-sm font-semibold text-[#29245b] hover:underline"
      >
        Exosearch Admin
      </Link>
      <UserButton />
    </header>
  );
}
