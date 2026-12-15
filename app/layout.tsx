import "./globals.css";
export const metadata = { title: "StudySprint" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="mx-auto max-w-xl p-4 bg-stone-50 text-stone-900">
        <a href="/" className="text-xl font-bold">StudySprint</a>
        {children}
      </body>
    </html>
  );
}
