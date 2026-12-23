import { Logo, PlayerVsCpuIcon, PlayerVsPlayerIcon } from "@/components/icons";
import { SITE_NAME } from "@/data";
import Link from "next/link";

export default function MainMenu() {
  return (
    <main className="grid grow place-items-center px-5 py-10 sm:bg-dark-purple">
      <div className="w-full max-w-120 sm:v-panel sm:bg-purple sm:px-10 sm:pt-17 sm:pb-15">
        <h1>
          <Logo className="mx-auto" />
          <span className="sr-only">{SITE_NAME}</span>
        </h1>
        <nav aria-label="Main menu" className="mt-18">
          <ul className="grid gap-7.5">
            <li>
              <Link href="/play/cpu" className="v-menu-button bg-red">
                Play vs CPU
                <PlayerVsCpuIcon className="shrink-0" />
              </Link>
            </li>
            <li>
              <Link
                href="/play/player"
                className="v-menu-button bg-yellow text-black"
              >
                Play vs player
                <PlayerVsPlayerIcon className="shrink-0" />
              </Link>
            </li>
            <li>
              <Link href="/rules" className="v-menu-button bg-white text-black">
                Game rules
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </main>
  );
}
