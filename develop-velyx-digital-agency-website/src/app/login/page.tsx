import type { Metadata } from "next";
import { LoginPanel } from "@/components/LoginPanel";

export const metadata: Metadata = {
  title: "Login",
  description: "Client login page for Velyx Digital project portal.",
};

export default function LoginPage() {
  return (
    <main className="relative grid min-h-screen place-items-center px-4 py-32 sm:px-6 lg:px-10">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_20%,rgba(167,139,113,.14),transparent_32%),radial-gradient(circle_at_80%_20%,rgba(201,184,160,.1),transparent_30%)]" />
      <LoginPanel />
    </main>
  );
}
