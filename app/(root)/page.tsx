import ProductList from "@/components/shared/product/product-list"
import sampleData from "@/db/sample-data"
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
  return (
    <div>
      <ProductList data={sampleData.products} title="Newest Arrival" limit={4} />
    </div>
  )
}

export default HomePage
