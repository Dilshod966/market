import { memo } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Star } from 'lucide-react';
import type { Product } from '../../../types';
import { useCartStore } from '../../../store/cartStore';
import { Button } from '../../../components/ui/button';
import { Card, CardContent, CardFooter } from '../../../components/ui/card';

interface ProductCardProps {
  product: Product;
}

const ProductCard = memo(({ product }: ProductCardProps) => {
  const addToCart = useCartStore((state) => state.addToCart);
  const cartItem = useCartStore((state) => state.getCartItem(product.id));

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart(product);
  };

  return (
    <Link to={`/products/${product.id}`}>
      <Card className="h-full hover:shadow-lg transition-shadow duration-200">
        <CardContent className="p-4">
          <div className="aspect-square relative mb-4 bg-gray-50 rounded-lg overflow-hidden">
            <img
              src={product.image}
              alt={product.title}
              className="w-full h-full object-contain p-4"
              loading="lazy"
            />
          </div>

          <div className="space-y-2">
            <p className="text-xs text-gray-500 uppercase">{product.category}</p>
            <h3 className="font-semibold line-clamp-2 min-h-[48px]">
              {product.title}
            </h3>

            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span className="text-sm font-medium">{product.rating.rate}</span>
              <span className="text-sm text-gray-500">
                ({product.rating.count})
              </span>
            </div>
          </div>
        </CardContent>

        <CardFooter className="p-4 pt-0 flex items-center justify-between">
          <p className="text-2xl font-bold">${product.price.toFixed(2)}</p>
          
          <Button
            onClick={handleAddToCart}
            size="sm"
            variant={cartItem ? "secondary" : "default"}
          >
            <ShoppingCart className="w-4 h-4 mr-2" />
            {cartItem ? `In Cart (${cartItem.quantity})` : 'Add to Cart'}
          </Button>
        </CardFooter>
      </Card>
    </Link>
  );
});

ProductCard.displayName = 'ProductCard';

export default ProductCard;
