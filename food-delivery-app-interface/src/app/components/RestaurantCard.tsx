import { Link } from "react-router";
import { ArrowUpRight, Bike, Clock, Heart, Star } from "lucide-react";
import { motion } from "motion/react";
import { Restaurant } from "../data/mockData";
import { useFavorites } from "../context/FavoritesContext";
import { formatPrice } from "../lib/formatPrice";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";

interface RestaurantCardProps {
  restaurant: Restaurant;
  featured?: boolean;
}

export function RestaurantCard({ restaurant, featured }: RestaurantCardProps) {
  const { isFavoriteRestaurant, toggleRestaurant } = useFavorites();
  const isFavorite = isFavoriteRestaurant(restaurant.id);

  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ duration: 0.28, ease: "easeOut" }}
      className="h-full"
    >
      <Card className="group relative h-full overflow-hidden rounded-md border border-black/[0.09] bg-white shadow-[0_12px_30px_-28px_rgba(36,36,36,0.48)] transition-shadow duration-300 hover:shadow-[0_24px_48px_-30px_rgba(36,36,36,0.55)] dark:border-white/10 dark:bg-[#282623]">
        <Link to={`/restaurant/${restaurant.id}`} className="block h-full">
          <div className={`relative aspect-[1.55/1] overflow-hidden bg-[#ede7df] dark:bg-[#38342f] ${featured ? "max-h-64" : ""}`}>
            <ImageWithFallback
              src={restaurant.image}
              alt={restaurant.name}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/5" />
            <Badge className="absolute bottom-3 left-3 rounded-sm border-0 bg-white px-2 py-1 text-[#242424] shadow-none">
              <Star className="mr-1 h-3.5 w-3.5 fill-[#FF6B35] stroke-[#FF6B35]" />
              {restaurant.rating}
            </Badge>
            {restaurant.deliveryTime.includes("15-25") && (
              <Badge className="absolute bottom-3 right-3 rounded-sm border-0 bg-black/55 text-white shadow-none backdrop-blur-sm">
                <Bike className="mr-1 h-3.5 w-3.5" />
                Under 25 min
              </Badge>
            )}
          </div>
          <CardContent className="p-4 sm:p-5">
            <div className="mb-2 flex items-start justify-between gap-3">
              <div>
                <p className="mb-1 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-[#c9542c] dark:text-[#ff9064]">
                  {restaurant.category}
                </p>
                <h3 className={`font-[Fraunces] font-medium leading-tight tracking-[-0.04em] text-[#242424] dark:text-[#F8F5F0] ${featured ? "text-[1.55rem]" : "text-[1.35rem]"}`}>
                  {restaurant.name}
                </h3>
              </div>
              <ArrowUpRight className="mt-1 h-5 w-5 text-[#b8afa4] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#FF6B35]" />
            </div>
            <p className="mb-4 line-clamp-2 min-h-10 text-[0.78rem] leading-5 text-[#77716a] dark:text-[#b8afa4]">
              {restaurant.description}
            </p>
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-black/[0.08] pt-3 text-xs text-[#625c56] dark:border-white/10 dark:text-[#d4cdc4]">
              <div className="flex items-center font-medium">
                <Clock className="mr-1.5 h-4 w-4 text-[#FF6B35]" />
                {restaurant.deliveryTime}
              </div>
              <div className="font-medium">
                {restaurant.deliveryFee === 0
                  ? "Free delivery"
                  : `${formatPrice(restaurant.deliveryFee)} delivery`}
              </div>
            </div>
          </CardContent>
        </Link>
        <Button
          type="button"
          size="icon"
          variant="secondary"
          aria-label={isFavorite ? `Remove ${restaurant.name} from favorites` : `Add ${restaurant.name} to favorites`}
          className="absolute right-3 top-3 z-10 h-9 w-9 rounded-full border border-white/70 bg-white/95 p-0 text-[#242424] shadow-sm backdrop-blur-md hover:bg-white"
          onClick={() => toggleRestaurant(restaurant.id)}
        >
          <Heart className={`h-4 w-4 ${isFavorite ? "fill-[#d94d3b] stroke-[#d94d3b]" : ""}`} />
        </Button>
      </Card>
    </motion.div>
  );
}
