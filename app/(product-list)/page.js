import {get} from "@/lib/fetch";
import ProductList from "./components/ProductList";

export default async function Home() {
  // const res = await get("/products"); //데이터확인
  const {results: products} = await get("/products");
  return (
    <div>
      <h1>Home page</h1>
      <ProductList products={products} />
    </div>
  );
}
