import {Suspense} from "react";
import FeaturedBanner from "./components/FeaturedBanner";
import LoadMoreProductList from "./components/LoadMoreProductList";
import {getInitialProducts} from "@/lib/data";
import ProductListSkeleton from "./components/ProductListSkeleton";

export default async function Home() {
  // const res = await get("/products"); //데이터 확인
  const {results: products, next} = await getInitialProducts();
  // const res = await getInitialProducts(); // 데이터 확인
  // const {results: products} = res;
  // console.log(res);

  return (
    <div>
      <FeaturedBanner />
      <Suspense fallback={<ProductListSkeleton />}>
        <LoadMoreProductList key="all" initialProducts={products} initialNext={next} />
      </Suspense>
    </div>
  );
}
