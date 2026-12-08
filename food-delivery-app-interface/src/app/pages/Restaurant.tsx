import { useState, useEffect, useRef } from "react";
import { useParams, Link } from "react-router";
import { Star, Clock, WalletCards, ArrowLeft, Plus, ShoppingCart, Heart, TrendingUp, User } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Progress } from "../components/ui/progress";
import { Separator } from "../components/ui/separator";
import { restaurants, menuItems } from "../data/mockData";
import { useCart } from "../context/CartContext";
import { useFavorites } from "../context/FavoritesContext";
import { ItemCustomizationModal } from "../components/ItemCustomizationModal";
import { toast } from "sonner";
import { motion } from "motion/react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { formatPrice } from "../lib/formatPrice";

interface Review {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

const mockReviews: Review[] = [
  { id: '1', userName: 'Sarah M.', rating: 5, comment: 'Amazing food! The delivery was quick and everything arrived hot. Will definitely order again!', date: '2026-05-10' },
  { id: '2', userName: 'John D.', rating: 4, comment: 'Great taste and portions. Lost one star because it took a bit longer than expected.', date: '2026-05-08' },
  { id: '3', userName: 'Emily R.', rating: 5, comment: 'Best restaurant on ZipMeal! Fresh ingredients and authentic flavors.', date: '2026-05-05' },
];

export function Restaurant() {
  const { id } = useParams();
  const restaurant = restaurants.find(r => r.id === id);
  const menu = menuItems.filter(item => item.restaurantId === id);
  const { items, addItem, totalItems, totalPrice } = useCart();
  const { isFavoriteRestaurant, toggleRestaurant } = useFavorites();
  const [activeCategory, setActiveCategory] = useState<string>('');
  const [customizingItem, setCustomizingItem] = useState<typeof menuItems[0] | null>(null);
  const categoryRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const navRef = useRef<HTMLDivElement>(null);
  const [isNavSticky, setIsNavSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (navRef.current) {
        const navTop = navRef.current.getBoundingClientRect().top;
        setIsNavSticky(navTop <= 0);
      }

      let currentCategory = '';
      Object.entries(categoryRefs.current).forEach(([category, ref]) => {
        if (ref) {
          const rect = ref.getBoundingClientRect();
          if (rect.top <= 200 && rect.bottom >= 200) {
            currentCategory = category;
          }
        }
      });
      if (currentCategory) {
        setActiveCategory(currentCategory);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!restaurant) return;

    const priorityImages = [restaurant.image, ...menu.slice(0, 4).map((item) => item.image)];
    const preloadLinks = priorityImages.map((href) => {
      const link = document.createElement("link");
      link.rel = "preload";
      link.as = "image";
      link.href = href;
      document.head.appendChild(link);
      return link;
    });

    return () => preloadLinks.forEach((link) => link.remove());
  }, [restaurant, menu]);

  if (!restaurant) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl font-bold text-gray-700">Restaurant not found</h2>
        <Button asChild className="mt-4">
          <Link to="/">Go Back Home</Link>
        </Button>
      </div>
    );
  }

  const isFavorite = isFavoriteRestaurant(restaurant.id);
  const menuByCategory = menu.reduce((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = [];
    }
    acc[item.category].push(item);
    return acc;
  }, {} as Record<string, typeof menu>);

  const categories = Object.keys(menuByCategory);
  const popularItems = menu.slice(0, 3);

  const handleAddToCart = (item: typeof menuItems[0], customizations?: any, quantity = 1) => {
    for (let i = 0; i < quantity; i++) {
      addItem(item, customizations);
    }
    toast.success(`Added ${quantity}x ${item.name} to cart!`);
  };

  const scrollToCategory = (category: string) => {
    const ref = categoryRefs.current[category];
    if (ref) {
      const yOffset = -120;
      const y = ref.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const ratingBreakdown = [
    { stars: 5, count: 145, percentage: 75 },
    { stars: 4, count: 32, percentage: 16 },
    { stars: 3, count: 12, percentage: 6 },
    { stars: 2, count: 4, percentage: 2 },
    { stars: 1, count: 2, percentage: 1 },
  ];

  return (
    <div className="min-h-screen pb-24">
      {/* Restaurant Header */}
      <div className="relative h-64 sm:h-80 md:h-96">
        <ImageWithFallback
          src={restaurant.image}
          alt={restaurant.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between mb-4">
              <Button asChild variant="ghost" size="sm" className="text-white hover:bg-white/20">
                <Link to="/">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back
                </Link>
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="text-white hover:bg-white/20"
                onClick={() => toggleRestaurant(restaurant.id)}
              >
                <Heart className={`w-6 h-6 ${isFavorite ? 'fill-red-500 stroke-red-500' : ''}`} />
              </Button>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-2">{restaurant.name}</h1>
            <p className="text-lg mb-4">{restaurant.description}</p>
            <div className="flex flex-wrap gap-4 text-sm">
              <div className="flex items-center bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full">
                <Star className="w-4 h-4 mr-1 fill-yellow-400 stroke-yellow-400" />
                {restaurant.rating}
              </div>
              <div className="flex items-center bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full">
                <Clock className="w-4 h-4 mr-1" />
                {restaurant.deliveryTime}
              </div>
              <div className="flex items-center bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full">
                <WalletCards className="w-4 h-4 mr-1" />
                {formatPrice(restaurant.deliveryFee)} delivery
              </div>
              <Badge className="bg-orange-500">{restaurant.category}</Badge>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Category Navigation */}
      <div
        ref={navRef}
        className={`bg-white border-b sticky top-0 z-40 transition-shadow ${
          isNavSticky ? 'shadow-md' : ''
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-2 overflow-x-auto py-3 scrollbar-hide">
            {categories.map((category) => (
              <Button
                key={category}
                variant={activeCategory === category ? "default" : "ghost"}
                size="sm"
                onClick={() => scrollToCategory(category)}
                className={`whitespace-nowrap ${
                  activeCategory === category
                    ? 'bg-gradient-to-r from-orange-500 to-pink-500'
                    : ''
                }`}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Menu Items by Category */}
        {categories.map((category, categoryIndex) => (
          <div
            key={category}
            ref={el => categoryRefs.current[category] = el}
            className="mb-12"
          >
            <h3 className="text-2xl font-bold mb-6 text-gray-700 border-b-2 border-orange-300 pb-2">
              {category}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {menuByCategory[category].map((item, itemIndex) => {
                const isPopular = popularItems.includes(item);
                const isPriorityImage = categoryIndex === 0 && itemIndex < 4;
                return (
                  <motion.div
                    key={item.id}
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Card className="group overflow-hidden border border-black/5 bg-white/95 shadow-[0_14px_40px_-28px_rgba(50,20,10,0.45)] transition-all duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-[0_22px_50px_-26px_rgba(244,63,94,0.38)] dark:border-white/10 dark:bg-zinc-900/90 rounded-2xl">
                      <div className="flex flex-col sm:flex-row">
                        <div className="relative w-full sm:w-32 h-32">
                          <ImageWithFallback
                            src={item.image}
                            alt={item.name}
                            loading={isPriorityImage ? "eager" : "lazy"}
                            fetchPriority={isPriorityImage ? "high" : "auto"}
                            decoding={isPriorityImage ? "sync" : "async"}
                            className="w-full h-full object-cover bg-orange-100 dark:bg-zinc-800 transition-transform duration-500 group-hover:scale-105"
                          />
                          {isPopular && (
                            <Badge className="absolute top-2 left-2 bg-gradient-to-r from-orange-500 to-pink-500">
                              <TrendingUp className="w-3 h-3 mr-1" />
                              Popular
                            </Badge>
                          )}
                        </div>
                        <CardContent className="flex-1 p-4">
                          <div className="flex justify-between items-start mb-2">
                            <h4 className="font-bold text-lg text-gray-800 dark:text-gray-100">{item.name}</h4>
                            <span className="text-lg font-bold text-orange-600 whitespace-nowrap ml-2">
                              {formatPrice(item.price)}
                            </span>
                          </div>
                          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-2 min-h-10">{item.description}</p>
                          <Button
                            size="icon"
                            onClick={() => setCustomizingItem(item)}
                            aria-label={`Add ${item.name} to cart`}
                            className="ml-auto flex rounded-full bg-gradient-to-r from-orange-500 to-pink-500 shadow-md shadow-orange-200 hover:from-orange-600 hover:to-pink-600 dark:shadow-none"
                          >
                            <Plus className="w-5 h-5" />
                          </Button>
                        </CardContent>
                      </div>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </div>
        ))}

        <Separator className="my-12" />

        {/* Reviews Section */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold mb-6 text-gray-800">Reviews & Ratings</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            {/* Overall Rating */}
            <Card className="p-6 text-center">
              <div className="text-5xl font-bold text-gray-800 mb-2">{restaurant.rating}</div>
              <div className="flex items-center justify-center mb-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`w-5 h-5 ${
                      star <= restaurant.rating
                        ? 'fill-yellow-400 stroke-yellow-400'
                        : 'stroke-gray-300'
                    }`}
                  />
                ))}
              </div>
              <p className="text-sm text-gray-600">Based on 195 reviews</p>
            </Card>

            {/* Rating Breakdown */}
            <Card className="p-6 md:col-span-2">
              <div className="space-y-3">
                {ratingBreakdown.map((rating) => (
                  <div key={rating.stars} className="flex items-center gap-3">
                    <div className="flex items-center gap-1 w-12">
                      <span className="text-sm font-medium">{rating.stars}</span>
                      <Star className="w-3 h-3 fill-yellow-400 stroke-yellow-400" />
                    </div>
                    <Progress value={rating.percentage} className="flex-1" />
                    <span className="text-sm text-gray-600 w-12 text-right">
                      {rating.count}
                    </span>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Individual Reviews */}
          <div className="space-y-4">
            {mockReviews.map((review) => (
              <Card key={review.id} className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-orange-500 to-pink-500 flex items-center justify-center">
                    <User className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <p className="font-semibold">{review.userName}</p>
                      <p className="text-sm text-gray-500">{review.date}</p>
                    </div>
                    <div className="flex items-center mb-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className={`w-4 h-4 ${
                            star <= review.rating
                              ? 'fill-yellow-400 stroke-yellow-400'
                              : 'stroke-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    <p className="text-gray-700">{review.comment}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Floating Cart Summary */}
      {totalItems > 0 && (
        <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50 w-full max-w-md px-4">
          <motion.div
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            <Card className="bg-gradient-to-r from-orange-500 to-pink-500 text-white shadow-2xl border-0 rounded-2xl">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <ShoppingCart className="w-6 h-6 mr-3" />
                    <div>
                      <p className="font-bold text-lg">{totalItems} items</p>
                      <p className="text-sm opacity-90">{formatPrice(totalPrice)}</p>
                    </div>
                  </div>
                  <Button asChild variant="secondary" size="lg" className="bg-white text-orange-600 hover:bg-orange-50">
                    <Link to="/cart">
                      View Cart
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      )}

      {/* Customization Modal */}
      <ItemCustomizationModal
        item={customizingItem}
        open={!!customizingItem}
        onOpenChange={(open) => !open && setCustomizingItem(null)}
        onAddToCart={handleAddToCart}
      />
    </div>
  );
}
