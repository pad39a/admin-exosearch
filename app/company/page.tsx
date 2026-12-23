import { auth } from "@clerk/nextjs/server";
import type { Metadata } from "next";
import AdminHeader from "@/components/AdminHeader";
import CompanyForm from "@/components/CompanyForm";

export const metadata: Metadata = { title: "Company Input Form" };

export default async function CompanyPage() {
  await auth.protect();

  return (
    <>
      <AdminHeader />
      <CompanyForm />
    </>
  );
}
