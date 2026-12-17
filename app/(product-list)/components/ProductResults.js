import {getInitialProducts} from "@/lib/data";
import LoadMoreProductList from "./LoadMoreProductList";

export default async function ProductResults({q = ""}) {
  // const res = await get("/products"); //데이터 확인

  // const res = await getInitialProducts(); // 데이터 확인
  // const {results: products} = res;
  // console.log(res);
  await new Promise((resolve) => setTimeout(resolve, 3000)); //스켈레톤 확인
  const {results: products, next} = await getInitialProducts(q);

  return <LoadMoreProductList key={q || "all"} initialProducts={products} initialNext={next} />;
}
