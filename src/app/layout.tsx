import { headers } from "next/headers";
import type { Metadata } from "next";
import Script from "next/script";
import { publicBrand } from "@/lib/settings";
import "./globals.css";

export const dynamic = "force-dynamic";

const fallbackDescription =
  "Drill Card stores a prompt and required whole words. A learner pastes an answer. DRILL files the required words that are missing. The paste is not compiled.";

export async function generateMetadata(): Promise<Metadata> {
  let company = "Drill Card";
  try {
    company = (await publicBrand()).companyName;
  } catch {
    company = "Drill Card";
  }
  return {
    metadataBase: new URL(process.env.APP_URL || "http://localhost:3000"),
    title: { default: `${company} · Black field, green type`, template: `%s · ${company}` },
    description: fallbackDescription,
    applicationName: company,
    openGraph: {
      type: "website",
      siteName: company,
      title: `${company} · Black field, green type`,
      description: fallbackDescription,
    },
    twitter: { card: "summary", title: `${company} · Black field, green type`, description: fallbackDescription },
    robots: { index: true, follow: true },
  };
}

const themeBoot = `(function(){try{var k="drillcard-theme";var t=localStorage.getItem(k);if(t!=="light"&&t!=="dark"){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";}document.documentElement.setAttribute("data-theme",t);}catch(e){}})();`;

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  await headers();
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <body>
        <Script id="theme-boot" strategy="beforeInteractive">
          {themeBoot}
        </Script>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
