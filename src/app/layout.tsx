import "./globals.css";
import { organizationSchema, websiteSchema } from "@/lib/seo/structured-data";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const org = organizationSchema();
  const site = websiteSchema();

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(org) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(site) }}
        />
      </head>
      <body className="bg-white text-gray-900 font-sans">
        {children}
      </body>
    </html>
  );
}
