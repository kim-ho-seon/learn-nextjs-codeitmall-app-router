import styles from "./Header.module.css";
export default function Header({className = "", ...props}) {
  return (
    <header className={`${styles.header} `}>
      <a href="/">Home</a>
      <a href="/settings">설정</a>
    </header>
  );
}
