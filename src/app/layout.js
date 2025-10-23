import "./globals.css";

export const metadata = {
  title: "01001101",
  description: "Start of a Journey :)",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
      >
        {children}
      </body>
    </html>
  );
}
