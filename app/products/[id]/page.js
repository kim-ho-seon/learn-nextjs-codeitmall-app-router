import ProductInfo from "../components/ProductInfo";
import Button from "@/components/Button";

export default async function Product({params}) {
  const {id} = await params;
  return (
    <div>
      <ProductInfo />
      <Button>구매하기</Button>
      <div>상품 id: {id}</div>
    </div>
  );
}
