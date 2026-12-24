import type { Metadata } from "next";
import ThrusterForm from "@/components/ThrusterForm";

export const metadata: Metadata = { title: "Product Input Form - Thrusters" };

// Public on purpose: manufacturers open this link without an account.
export default function ThrustersPage() {
  return <ThrusterForm />;
}
