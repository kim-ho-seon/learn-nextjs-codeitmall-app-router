import Link from "next/link";
import styles from "./Header.module.css";
export default function Header({className = "", ...props}) {
  return (
    <header className={`${styles.header} `}>
      <Link href="/">Home</Link>
      <Link href="/settings">설정</Link>
    </header>
  );
}
