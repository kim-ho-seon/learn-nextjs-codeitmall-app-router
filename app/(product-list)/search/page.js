import {getInitialProducts} from "@/lib/data";
import LoadMoreProductList from "../components/LoadMoreProductList";

export default async function Search({searchParams}) {
  const {q} = await searchParams;
  const {results: products, next} = await getInitialProducts(q);
  return (
    <div>
      <h1>검색페이지</h1>
      <LoadMoreProductList key={q || "all"} initialProducts={products} initialNext={next} />
    </div>
  );
}
