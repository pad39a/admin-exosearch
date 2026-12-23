import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
  return (
    <main className="flex min-h-screen items-center justify-center p-4">
      {/* Invite-only: invitees create their account on the Clerk-hosted Account Portal. */}
      <SignIn withSignUp={false} />
    </main>
  );
}
