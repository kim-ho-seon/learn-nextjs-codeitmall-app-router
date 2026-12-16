import {getProducts} from "@/lib/data";
import ProductList from "./../components/ProductList";

export default async function Search({searchParams}) {
  const {q} = await searchParams;
  const {results: products} = await getProducts(q);
  return (
    <div>
      <h1>검색페이지</h1>
      <ProductList products={products} />
    </div>
  );
}
