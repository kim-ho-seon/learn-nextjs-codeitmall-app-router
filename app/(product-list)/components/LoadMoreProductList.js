"use client";
import {useState} from "react";
import ProductList from "./ProductList";
import {get} from "@/lib/fetch";

export default function LoadMoreProductList({initialProducts = [], initialNext = null}) {
  const [products, setProducts] = useState(initialProducts);
  const [next, setNext] = useState(initialNext);

  const handleLoadMore = async () => {
    // const res = await get(next);  //데이터 확인
    // console.log(res);

    const {results: moreProducts, next: nextUrl} = await get(next);
    setProducts((prev) => [...prev, ...moreProducts]);
    setNext(nextUrl);
  };
  return (
    <div>
      <ProductList products={products} />
      {next && (
        <button style={{marginTop: "20px"}} onClick={handleLoadMore}>
          상품 더 보기
        </button>
      )}
    </div>
  );
}
