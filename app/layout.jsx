import "../styles/fonts.css";
import "../styles/footer.css";

export const metadata = {
  title: "La Sala – Fresh pasta restaurant",
  description: "Fresh pasta. Open doors. Handmade every day.",
  applicationName: "La Sala",
};
export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
