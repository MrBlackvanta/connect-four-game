import Link from "next/link";
import { useId, type RefObject } from "react";

type PauseDialogProps = {
  ref: RefObject<HTMLDialogElement | null>;
  onRestart: () => void;
  onClose: () => void;
};

export default function PauseDialog({
  ref,
  onRestart,
  onClose,
}: PauseDialogProps) {
  const id = useId();

  function close() {
    ref.current?.close();
  }

  function restart() {
    onRestart();
    close();
  }

  return (
    <dialog
      ref={ref}
      closedby="any"
      aria-labelledby={id}
      onClose={onClose}
      className="m-auto w-[calc(100%-2.5rem)] max-w-120 gap-7.5 overscroll-contain v-panel bg-purple px-5 py-7.5 text-center text-white backdrop:overflow-hidden backdrop:overscroll-contain backdrop:bg-black/50 open:grid motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-pop motion-safe:backdrop:transition-opacity motion-safe:backdrop:duration-200 sm:px-10 sm:py-12.5 motion-safe:starting:scale-90 motion-safe:starting:backdrop:opacity-0"
    >
      <h2 id={id} className="text-heading-l uppercase sm:mb-3.5">
        Pause
      </h2>
      <button
        type="button"
        onClick={close}
        className="v-menu-button justify-center bg-white px-5 text-black"
      >
        Continue game
      </button>
      <button
        type="button"
        onClick={restart}
        className="v-menu-button justify-center bg-white px-5 text-black"
      >
        Restart
      </button>
      <Link href="/" className="v-menu-button justify-center bg-red px-5">
        Quit game
      </Link>
    </dialog>
  );
}
