import Form from "next/form";
import styles from "./SearchForm.module.css";

export default function SearchForm() {
  Form;
  return (
    <Form action="/search" className={styles.form}>
      <input className={styles.input} name="q" type="text" placeholder="찾고 싶은 상품을 검색해보세요." />
      <button className={styles.button} type="submit">
        검색
      </button>
    </Form>
  );
}
