import { Heart, ChefHat } from "lucide-react";
import { RestaurantCard } from "../components/RestaurantCard";
import { Card, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { useFavorites } from "../context/FavoritesContext";
import { restaurants, menuItems } from "../data/mockData";
import { Link } from "react-router";

export function Favorites() {
  const { favoriteRestaurants, favoriteItems } = useFavorites();

  const favoriteRestaurantsList = restaurants.filter(r =>
    favoriteRestaurants.has(r.id)
  );

  const favoriteItemsList = menuItems.filter(i =>
    favoriteItems.has(i.id)
  );

  const hasAnyFavorites = favoriteRestaurantsList.length > 0 || favoriteItemsList.length > 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-orange-600 to-pink-600 bg-clip-text text-transparent">
          Your Favorites
        </h1>
        <p className="text-gray-600">Restaurants and dishes you love</p>
      </div>

      {!hasAnyFavorites ? (
        <div className="text-center py-20">
          <div className="w-32 h-32 bg-gradient-to-br from-orange-100 to-pink-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Heart className="w-16 h-16 text-orange-500" />
          </div>
          <h2 className="text-3xl font-bold text-gray-800 mb-3">No favorites yet</h2>
          <p className="text-gray-600 mb-8 max-w-md mx-auto">
            Start exploring restaurants and dishes you love. Click the heart icon to add them to your favorites!
          </p>
          <Link to="/">
            <Button className="bg-gradient-to-r from-orange-500 to-pink-500">
              Explore Restaurants
            </Button>
          </Link>
        </div>
      ) : (
        <>
          {/* Favorite Restaurants */}
          {favoriteRestaurantsList.length > 0 && (
            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <Heart className="w-6 h-6 text-red-500 fill-red-500" />
                Favorite Restaurants ({favoriteRestaurantsList.length})
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {favoriteRestaurantsList.map(restaurant => (
                  <RestaurantCard key={restaurant.id} restaurant={restaurant} />
                ))}
              </div>
            </div>
          )}

          {/* Favorite Items */}
          {favoriteItemsList.length > 0 && (
            <div>
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <ChefHat className="w-6 h-6 text-orange-500" />
                Favorite Dishes ({favoriteItemsList.length})
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {favoriteItemsList.map(item => {
                  const restaurant = restaurants.find(r => r.id === item.restaurantId);
                  return (
                    <Link key={item.id} to={`/restaurant/${item.restaurantId}`}>
                      <Card className="overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer border-2 border-transparent hover:border-orange-300 rounded-2xl">
                        <div className="relative">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-48 object-cover"
                          />
                        </div>
                        <CardContent className="p-4">
                          <h3 className="text-xl font-bold mb-1 text-gray-800">{item.name}</h3>
                          <p className="text-sm text-gray-600 mb-2">{item.description}</p>
                          <div className="flex items-center justify-between">
                            <p className="text-lg font-bold text-orange-600">${item.price}</p>
                            <p className="text-sm text-gray-500">{restaurant?.name}</p>
                          </div>
                        </CardContent>
                      </Card>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
