import "./globals.css";

export const metadata = {
  title: "Landing Quiz",
  description: "Landing interactiva con registro y quiz",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
