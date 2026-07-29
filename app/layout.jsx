export const metadata = {
  title: "ThesisLab Engineering",
  description: "Thesis prototype development and engineering support services."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
