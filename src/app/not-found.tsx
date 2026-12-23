import { MenuPanel } from "@/components/layout";
import { SITE_NAME } from "@/data";
import type { Metadata } from "next";
import Link from "next/link";

const description =
  "There’s no game at this address. Head back to the menu to start one.";

export const metadata: Metadata = {
  title: `Page not found | ${SITE_NAME}`,
  description,
  alternates: { canonical: null },
};

export default function NotFound() {
  return (
    <MenuPanel>
      <div className="mt-10 text-center">
        <h1 className="text-heading-l text-balance uppercase">
          Page not found
        </h1>
        <p className="mt-4 text-balance">{description}</p>
        <Link
          href="/"
          className="mt-10 v-menu-button justify-center bg-red px-5"
        >
          Back to menu
        </Link>
      </div>
    </MenuPanel>
  );
}
