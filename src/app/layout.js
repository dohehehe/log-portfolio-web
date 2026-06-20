import localFont from "next/font/local";
import "./globals.css";

const eulyooFont = localFont({
  src: "./fonts/Eulyoo1945-Regular.woff",
  variable: "--font-eulyoo-font",
});

const eulyooFontB = localFont({
  src: "./fonts/Eulyoo1945-SemiBold.woff",
  variable: "--font-eulyoo-font-bold",
});

const commentFont = localFont({
  src: "./fonts/comment-font.ttf",
  variable: "--font-comment-font",
});


export const metadata = {
  title: "log",
  description: "dohee kwak's log",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${commentFont.variable} ${eulyooFont.variable} ${eulyooFontB.variable}`}
    >
      <body className={eulyooFont.className}>{children}</body>
    </html>
  );
}
