import ProductCard from '../ProductCard'
import christmasCandle from '@assets/generated_images/Christmas_candle_product_76642b49.png'

export default function ProductCardExample() {
  return (
    <div className="max-w-sm p-4">
      <ProductCard 
        id="1"
        name="Christmas Spice Candle"
        price={24.99}
        imageUrl={christmasCandle}
        category="candle"
        season="christmas"
        rating={5}
        onAddToCart={(id) => console.log('Add to cart:', id)}
      />
    </div>
  )
}
