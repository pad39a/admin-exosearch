import { UserButton } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";

export default async function HomePage() {
  await auth.protect();

  return (
    <>
      <header className="account">
        <UserButton />
      </header>
      <main className="card">
        <h1>Admin portal coming soon</h1>
      </main>
    </>
  );
}
