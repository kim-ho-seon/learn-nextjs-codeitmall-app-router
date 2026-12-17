import ProductResults from "../components/ProductResults";
import styles from "./page.module.css";

export default async function Search({searchParams}) {
  const {q} = await searchParams;
  return (
    <div>
      <h2 className={styles.title}>검색 결과</h2>
      <ProductResults q={q} />
    </div>
  );
}
