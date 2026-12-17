import "./globals.css";
import styles from "./layout.module.css";
import Header from "@/components/Header";
import {ThemeProvider} from "./../contexts/ThemeContext";

export default function RootLayout({children}) {
  return (
    <html lang="ko">
      <body>
        <ThemeProvider>
          <Header />
          <div className={styles.container}>{children}</div>
        </ThemeProvider>
      </body>
    </html>
  );
}
