import { auth } from "@clerk/nextjs/server";
import type { Metadata } from "next";
import AdminHeader from "@/components/AdminHeader";
import ThrusterForm from "@/components/ThrusterForm";

export const metadata: Metadata = { title: "Product Input Form - Thrusters" };

export default async function ThrustersPage() {
  await auth.protect();

  return (
    <>
      <AdminHeader />
      <ThrusterForm />
    </>
  );
}
