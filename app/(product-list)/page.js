import ProductList from "./components/ProductList";
import {getProducts} from "@/lib/data";

export default async function Home() {
  // const res = await get("/products"); //데이터확인
  const {results: products} = await getProducts();
  return (
    <div>
      <h1>Home page</h1>
      <ProductList products={products} />
    </div>
  );
}
