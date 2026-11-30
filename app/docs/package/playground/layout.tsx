import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Playground | @goatui/react",
  description: "Flip props and watch the @goatui/react components update.",
};

export default function PlaygroundLayout({ children }: { children: React.ReactNode }) {
  return children;
}
