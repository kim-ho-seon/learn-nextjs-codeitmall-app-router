import ProductInfo from "./components/ProductInfo";
import SizeReviewList from "./components/SizeReviewList";
import {getProduct, getSizeReviews} from "@/lib/data";

export default async function Product({params}) {
  const {id} = await params;
  // 비동기 작업을 병렬적으로 가져오면 효율적 이때 promise.all get request를 동시에 보냄
  const [product, {results: sizeReviews}] = await Promise.all([getProduct(id), getSizeReviews(id)]);
  // const product = await getProduct(id);
  // const {results: sizeReviews} = await getSizeReviews(id);
  return (
    <div>
      <ProductInfo product={product} />
      {sizeReviews?.length > 0 && <SizeReviewList sizeReviews={sizeReviews} />}
    </div>
  );
}
