import { Logo } from "@/components/icons";

export default function MenuPanel({ children }: { children: React.ReactNode }) {
  return (
    <main className="grid grow place-items-center px-5 py-10 sm:bg-dark-purple">
      <div className="w-full max-w-120 sm:v-panel sm:bg-purple sm:px-10 sm:pt-17 sm:pb-15">
        <Logo className="mx-auto" />
        {children}
      </div>
    </main>
  );
}
