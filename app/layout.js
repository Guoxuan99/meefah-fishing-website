import "./globals.css";

export const metadata = {
  title: "Meefah Tackle | Your Ultimate Fishing Tackle Destination",
  description: "Premium fishing store in Malaysia. Rods, reels, and accessories. Best price guarantee, ready stock, and fast delivery. Locations in Melaka and Selangor.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
