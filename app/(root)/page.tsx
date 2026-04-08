import ProductList from "@/components/shared/product/product-list"
import sampleData from "@/db/sample-data"
import { getLatestProducts } from "@/lib/actions/product.actions"
import { Metadata } from "next"

export const metadata: Metadata = {
  title: "Home"
}

// const delay = (ms: number): Promise<void> => {
//   Creates something you can await after ms 
//   return new Promise((resolve) => setTimeout(resolve, ms))
// }

//const HomePage = async () => {
const HomePage = async () => {
  //await delay(2000)
  const latestProducts = await getLatestProducts()

  return (
    <div>
      <ProductList data={latestProducts} title="Newest Arrival" />
    </div>
  )
}

export default HomePage
