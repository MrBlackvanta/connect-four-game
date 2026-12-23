import { Logo } from "@/components/icons";
import Link from "next/link";

export default function GameHeader({ onRestart }: { onRestart: () => void }) {
  return (
    <header className="grid h-10 w-full max-w-158 grid-cols-[1fr_auto_1fr] items-center sm:h-13">
      <Link href="/" className="v-pill justify-self-start">
        Menu
      </Link>
      <Logo className="h-auto w-11 sm:w-14.5" />
      <button
        type="button"
        onClick={onRestart}
        className="v-pill justify-self-end"
      >
        Restart
      </button>
    </header>
  );
}
