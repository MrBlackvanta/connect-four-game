import { Logo } from "@/components/icons";

type GameHeaderProps = {
  onMenu: () => void;
  onRestart: () => void;
};

export default function GameHeader({ onMenu, onRestart }: GameHeaderProps) {
  return (
    <header className="grid h-10 w-full max-w-158 grid-cols-[1fr_auto_1fr] items-center sm:h-13">
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={onMenu}
        className="v-pill justify-self-start"
      >
        Menu
      </button>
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
