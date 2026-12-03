import "./globals.css";

export const metadata = {
  title: "Hexenhäuschen Dreieichenhain",
  description:
    "Ein historisches Fachwerkhaus für zwei in der Altstadt von Dreieichenhain.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="de">
      <body>{children}</body>
    </html>
  );
}
