import { ScrollArea, ScrollBar } from "./ui/scroll-area";
import { RestaurantCard } from "./RestaurantCard";
import { Restaurant } from "../data/mockData";

interface HorizontalRestaurantListProps {
  title: string;
  restaurants: Restaurant[];
  featured?: boolean;
}

export function HorizontalRestaurantList({ title, restaurants, featured }: HorizontalRestaurantListProps) {
  if (restaurants.length === 0) return null;

  return (
    <div className="mb-10">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">{title}</h2>
      <ScrollArea className="w-full whitespace-nowrap">
        <div className="flex gap-4 pb-4">
          {restaurants.map(restaurant => (
            <div key={restaurant.id} className={featured ? "w-[380px]" : "w-[320px]"} style={{ flexShrink: 0 }}>
              <RestaurantCard restaurant={restaurant} featured={featured} />
            </div>
          ))}
        </div>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
    </div>
  );
}
