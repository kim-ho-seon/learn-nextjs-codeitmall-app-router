import "./globals.css";
import styles from "./layout.module.css";
import Header from "@/components/Header";

export default function RootLayout({children}) {
  return (
    <html lang="ko">
      <body>
        <Header />
        <div className={styles.container}>{children}</div>
      </body>
    </html>
  );
}
