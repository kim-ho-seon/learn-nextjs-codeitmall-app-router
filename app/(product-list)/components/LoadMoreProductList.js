"use client";

import {useState} from "react";
import ProductList from "./ProductList";
import {get} from "@/lib/fetch";
import Button from "@/components/Button";
import styles from "./LoadMoreProductList.module.css";

export default function LoadMoreProductList({initialProducts = [], initialNext = null}) {
  const [products, setProducts] = useState(initialProducts);
  const [next, setNext] = useState(initialNext);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleLoadMore = async () => {
    // const res = await get(next);  //데이터 확인
    // console.log(res);
    try {
      setLoading(true);
      setError(null);

      const {results: moreProducts, next: nextUrl} = await get(next);
      setProducts((prev) => [...prev, ...moreProducts]);
      setNext(nextUrl);
    } catch (err) {
      console.log(err);
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <ProductList products={products} />
      {next && (
        <div className={styles.loadMore}>
          <Button onClick={handleLoadMore} disabled={loading}>
            상품 더 보기
          </Button>
        </div>
      )}
      {error && <div className={styles.error}>상품을 더 불러오는데 실패했습니다.</div>}
    </div>
  );
}
