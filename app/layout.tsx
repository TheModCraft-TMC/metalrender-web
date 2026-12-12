import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MetalRender | Minecraft on Apple Metal",
  description: "MetalRender brings Apple’s Metal graphics API to Minecraft Java Edition on Apple Silicon. Check compatibility and install the Fabric mod.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
