import PromoBar from '../components/sections/PromoBar'
import Hero from '../components/sections/Hero'
import CategoriesGrid from '../components/sections/CategoriesGrid'
import FeaturedProducts from '../components/sections/FeaturedProducts'
import BestSellers from '../components/sections/BestSellers'
import Benefits from '../components/sections/Benefits'

export default function Home() {
  return (
    <>
      <PromoBar />
      <Hero />
      <CategoriesGrid />
      <FeaturedProducts />
      <BestSellers />
      <Benefits />
    </>
  )
}
