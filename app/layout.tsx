import "./globals.css";
export const metadata = { title: "StudySprint" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="mx-auto max-w-xl p-4 bg-[#faf6ef] text-stone-900 min-h-screen font-sans">
        <a href="/" className="text-2xl font-bold text-indigo-700 tracking-tight">StudySprint</a>
        {children}
      </body>
    </html>
  );
}
