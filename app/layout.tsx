import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host =
    requestHeaders.get("x-forwarded-host") ??
    requestHeaders.get("host") ??
    "localhost:3000";
  const protocol =
    requestHeaders.get("x-forwarded-proto") ??
    (host.includes("localhost") ? "http" : "https");
  const metadataBase = new URL(`${protocol}://${host}`);

  return {
    metadataBase,
    title: "Passport Dash — Flag & Country Game",
    description:
      "Match real flags and countries across a fast, playful trip of up to ten stops.",
    applicationName: "Passport Dash",
    manifest: "/manifest.webmanifest",
    icons: {
      icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    },
    appleWebApp: {
      capable: true,
      title: "Passport Dash",
      statusBarStyle: "default",
    },
    openGraph: {
      type: "website",
      url: "/",
      siteName: "Passport Dash",
      title: "Passport Dash — Flag & Country Game",
      description: "Match flags. Stamp your journey.",
      images: [
        {
          url: "/og.png",
          width: 1728,
          height: 910,
          alt: "Passport Dash, a cheerful flag and country matching game",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "Passport Dash — Flag & Country Game",
      description: "Match flags. Stamp your journey.",
      images: ["/og.png"],
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#176a70",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
