import { SITE_NAME } from "@/data";
import { pageMetadata } from "@/lib";
import { Rules } from "@/views/rules";

export const metadata = pageMetadata({
  title: `How to play | ${SITE_NAME}`,
  description:
    "Line up four discs of your color before the other player does. See who goes first, how turns alternate and what ends a game.",
  path: "/rules",
});

export default function RulesPage() {
  return <Rules />;
}
