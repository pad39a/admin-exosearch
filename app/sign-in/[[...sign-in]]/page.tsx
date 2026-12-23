import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
  return (
    <main>
      {/* Invite-only: invitees create their account on the Clerk-hosted Account Portal. */}
      <SignIn withSignUp={false} />
    </main>
  );
}
