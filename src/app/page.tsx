import { SITE_NAME } from "@/data";
import { pageMetadata } from "@/lib";
import { MainMenu } from "@/views/menu";

export const metadata = pageMetadata({
  title: `${SITE_NAME} | Play a friend or the computer`,
  description:
    "Drop discs against a friend on the same screen, or take on the computer. You have 30 seconds a turn, and the first to line up four wins the round.",
  path: "/",
});

export default function Home() {
  return <MainMenu />;
}
