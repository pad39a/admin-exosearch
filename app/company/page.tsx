import type { Metadata } from "next";
import CompanyForm from "@/components/CompanyForm";

export const metadata: Metadata = { title: "Company Input Form" };

// Public on purpose: manufacturers open this link without an account.
export default function CompanyPage() {
  return <CompanyForm />;
}
