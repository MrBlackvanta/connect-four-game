import { PlayerVsCpuIcon, PlayerVsPlayerIcon } from "@/components/icons";
import { MenuPanel } from "@/components/layout";
import { SITE_NAME } from "@/data";
import Link from "next/link";

export default function MainMenu() {
  return (
    <MenuPanel>
      <h1 className="sr-only">{SITE_NAME}</h1>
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
    </MenuPanel>
  );
}
