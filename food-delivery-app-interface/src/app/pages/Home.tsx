import { useMemo, useRef, useState, type FormEvent } from "react";
import { Link } from "react-router";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Bike,
  Beef,
  Check,
  ChefHat,
  ChevronDown,
  Clock3,
  Coffee,
  Fish,
  Heart,
  IceCream,
  MapPin,
  Pizza,
  Plus,
  Salad,
  Search,
  Sparkles,
  Star,
  UtensilsCrossed,
  type LucideIcon,
} from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { toast } from "sonner";
import { AddressModal } from "../components/AddressModal";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { RestaurantCard } from "../components/RestaurantCard";
import { Button } from "../components/ui/button";
import { useAddress } from "../context/AddressContext";
import { useCart } from "../context/CartContext";
import { useFavorites } from "../context/FavoritesContext";
import { menuItems, restaurants } from "../data/mockData";
import { formatPrice } from "../lib/formatPrice";
import "../../styles/home.css";

const categories: { label: string; icon: LucideIcon }[] = [
  { label: "All", icon: Sparkles },
  { label: "Italian", icon: Pizza },
  { label: "American", icon: Beef },
  { label: "Japanese", icon: Fish },
  { label: "Mexican", icon: UtensilsCrossed },
  { label: "Chinese", icon: UtensilsCrossed },
  { label: "Healthy", icon: Salad },
  { label: "Desserts", icon: IceCream },
  { label: "Indian", icon: UtensilsCrossed },
  { label: "Thai", icon: UtensilsCrossed },
  { label: "Steakhouse", icon: Beef },
  { label: "Cafe", icon: Coffee },
];

const promotions = [
  {
    number: "01",
    eyebrow: "A little welcome",
    title: "Your first bite is on us.",
    description: "Enjoy 20% off your first order over $30.",
    code: "WELCOME20",
  },
  {
    number: "02",
    eyebrow: "The long lunch",
    title: "Delivery, on the house.",
    description: "A little extra time to enjoy the good things.",
    code: "FREEDEL",
  },
  {
    number: "03",
    eyebrow: "From our chefs",
    title: "Something worth sharing.",
    description: "Discover a new chef-loved dish every week.",
    code: "CHEF15",
  },
];

const reviews = [
  {
    quote: "It feels like finding the restaurant you didn’t know you were looking for.",
    name: "Olivia R.",
    detail: "ZipMeal diner · Brooklyn",
  },
  {
    quote: "Beautiful food, still warm, and exactly when they said it would be here.",
    name: "Marcus T.",
    detail: "ZipMeal diner · Manhattan",
  },
  {
    quote: "My weeknight ritual now has a much better table.",
    name: "Nina L.",
    detail: "ZipMeal diner · Queens",
  },
];

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="home-section-heading">
      <p className="home-eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {description && <p className="home-section-description">{description}</p>}
    </div>
  );
}

export function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [showAllRestaurants, setShowAllRestaurants] = useState(false);
  const [showAddressModal, setShowAddressModal] = useState(false);
  const { currentAddress } = useAddress();
  const { addItem } = useCart();
  const { isFavoriteItem, toggleItem } = useFavorites();
  const shouldReduceMotion = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [0, shouldReduceMotion ? 0 : 52]);
  const imageScale = useTransform(
    scrollYProgress,
    [0, 1],
    [1, shouldReduceMotion ? 1 : 1.07],
  );

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const matchingItems = useMemo(
    () =>
      menuItems.filter((item) => {
        const restaurant = restaurants.find((entry) => entry.id === item.restaurantId);
        const matchesCategory =
          selectedCategory === "All" ||
          restaurant?.category === selectedCategory ||
          item.category.toLowerCase() === selectedCategory.toLowerCase();
        const matchesSearch =
          !normalizedQuery ||
          [
            item.name,
            item.description,
            item.category,
            restaurant?.name,
            restaurant?.category,
            ...(restaurant?.tags ?? []),
          ]
            .filter(Boolean)
            .some((value) => value!.toLowerCase().includes(normalizedQuery));

        return matchesCategory && matchesSearch;
      }),
    [normalizedQuery, selectedCategory],
  );
  const filteredRestaurants = useMemo(
    () =>
      restaurants.filter((restaurant) => {
        const matchesCategory =
          selectedCategory === "All" || restaurant.category === selectedCategory;
        const matchesRestaurant =
          !normalizedQuery ||
          [
            restaurant.name,
            restaurant.description,
            restaurant.category,
            ...(restaurant.tags ?? []),
          ].some((value) => value.toLowerCase().includes(normalizedQuery));
        const matchesDish = matchingItems.some(
          (item) => item.restaurantId === restaurant.id,
        );

        return matchesCategory && (matchesRestaurant || matchesDish);
      }),
    [matchingItems, normalizedQuery, selectedCategory],
  );
  const featuredRestaurants = useMemo(
    () => [...restaurants].sort((a, b) => b.rating - a.rating).slice(0, 4),
    [],
  );
  const popularDishes = useMemo(
    () =>
      matchingItems
        .filter((item) => item.popular)
        .slice(0, 4),
    [matchingItems],
  );

  const scrollToRestaurants = () => {
    document.getElementById("restaurants")?.scrollIntoView({
      behavior: shouldReduceMotion ? "auto" : "smooth",
      block: "start",
    });
  };

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    scrollToRestaurants();
  };

  const reveal = {
    initial: shouldReduceMotion ? false : { opacity: 0, y: 28, rotateX: -3 },
    whileInView: { opacity: 1, y: 0, rotateX: 0 },
    viewport: { once: true, amount: 0.18 },
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  };

  return (
    <div className="zipmeal-home">
      <section ref={heroRef} className="home-hero">
        <div className="home-hero-copy">
          <motion.p
            className="home-eyebrow"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            GOOD FOOD, RIGHT ON TIME
          </motion.p>
          <motion.h1
            initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: shouldReduceMotion ? 0 : 0.08 }}
          >
            A better kind
            <br />
            of <em>everyday.</em>
          </motion.h1>
          <motion.p
            className="home-hero-intro"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: shouldReduceMotion ? 0 : 0.16 }}
          >
            The neighborhood tables you love, and the ones you haven’t found yet.
            Delivered with care.
          </motion.p>

          <motion.form
            className="home-search"
            onSubmit={handleSearch}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: shouldReduceMotion ? 0 : 0.24 }}
          >
            <button
              type="button"
              className="home-address-button"
              onClick={() => setShowAddressModal(true)}
              aria-label="Choose delivery address"
            >
              <MapPin aria-hidden="true" size={18} />
              <span>
                <small>DELIVERING TO</small>
                <strong>
                  {currentAddress?.street.split(",")[0] || "Choose an address"}
                </strong>
              </span>
              <ChevronDown aria-hidden="true" size={16} />
            </button>
            <label className="home-search-field">
              <Search aria-hidden="true" size={19} />
              <input
                type="search"
                placeholder="Dish, restaurant, or cuisine"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                aria-label="Search dishes, restaurants, or cuisines"
              />
            </label>
            <Button className="home-search-submit" type="submit" aria-label="Search">
              <ArrowRight size={19} />
            </Button>
          </motion.form>

          <div className="home-hero-footnote">
            <span className="home-live-dot" />
            Thoughtfully picked. Lovingly delivered.
          </div>
        </div>

        <div className="home-hero-visual">
          <motion.div
            className="home-hero-photo"
            style={{
              y: imageY,
              scale: imageScale,
              transformPerspective: 1100,
              rotateY: shouldReduceMotion ? 0 : -3,
            }}
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96, rotateY: -7 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1473093226795-af9932fe5856?w=1400&h=1600&fit=crop&auto=format&q=88"
              alt="Freshly made pasta with herbs, served at a neighborhood restaurant"
              className="home-hero-image"
            />
            <div className="home-photo-caption">
              <span>THE GOOD STUFF, CLOSE BY</span>
              <span>EST. FOR YOUR TABLE</span>
            </div>
          </motion.div>
          <motion.div
            className="home-hero-note"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18, rotate: 2 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ duration: 0.7, delay: shouldReduceMotion ? 0 : 0.45 }}
          >
            <span className="home-note-icon"><ChefHat size={17} /></span>
            <span><strong>Picked with purpose</strong><small>Local kitchens, lovely plates</small></span>
            <ArrowUpRight size={16} />
          </motion.div>
          <div className="home-hero-index" aria-hidden="true">01 / 04</div>
        </div>
      </section>

      <section className="home-category-strip" aria-label="Browse food categories">
        <div className="home-category-intro">
          <span className="home-eyebrow">A CRAVING, CATERED TO</span>
          <span>Where to begin?</span>
        </div>
        <div className="home-category-list">
          {categories.map(({ label, icon: Icon }) => (
            <button
              className={`home-category-chip ${selectedCategory === label ? "is-active" : ""}`}
              key={label}
              type="button"
              aria-pressed={selectedCategory === label}
              onClick={() => {
                setSelectedCategory(label);
                window.setTimeout(scrollToRestaurants, 0);
              }}
            >
              <Icon size={16} aria-hidden="true" />
              {label}
            </button>
          ))}
        </div>
      </section>

      {(selectedCategory !== "All" || normalizedQuery) ? (
        <section className="home-results home-section-shell" id="restaurants">
          <motion.div {...reveal}>
            <SectionHeading
              eyebrow={normalizedQuery ? "YOUR SEARCH, SERVED" : "EXPLORE THE MENU"}
              title={normalizedQuery ? `A taste of “${searchQuery.trim()}”` : `${selectedCategory}, made local`}
              description={`${filteredRestaurants.length} ${filteredRestaurants.length === 1 ? "restaurant" : "restaurants"} and ${matchingItems.length} dishes to explore.`}
            />
          </motion.div>
          {filteredRestaurants.length > 0 ? (
            <div className="home-restaurant-grid">
              {filteredRestaurants.map((restaurant, index) => (
                <motion.div
                  key={restaurant.id}
                  {...reveal}
                  transition={{ ...reveal.transition, delay: shouldReduceMotion ? 0 : index * 0.07 }}
                >
                  <RestaurantCard restaurant={restaurant} featured={index === 0} />
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="home-empty-state">
              <Search size={28} />
              <h3>Nothing on the menu just yet.</h3>
              <p>Try another dish or cuisine and we’ll find something lovely.</p>
              <Button
                variant="outline"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("All");
                }}
              >
                Clear filters
              </Button>
            </div>
          )}
          {matchingItems.length > 0 && (
            <div className="home-dish-grid home-results-dishes">
              {matchingItems.slice(0, 8).map((dish, index) => {
                const restaurant = restaurants.find((entry) => entry.id === dish.restaurantId);
                const isFavorite = isFavoriteItem(dish.id);

                return (
                  <motion.article
                    className="home-dish-card"
                    key={dish.id}
                    {...reveal}
                    transition={{ ...reveal.transition, delay: shouldReduceMotion ? 0 : index * 0.045 }}
                  >
                    <Link
                      className="home-dish-image-link"
                      to={`/restaurant/${dish.restaurantId}`}
                      aria-label={`View ${dish.name} at ${restaurant?.name ?? "restaurant"}`}
                    >
                      <ImageWithFallback
                        src={dish.image}
                        alt={dish.name}
                        loading="lazy"
                        className="home-dish-image"
                      />
                    </Link>
                    <button
                      type="button"
                      className={`home-dish-favorite ${isFavorite ? "is-favorite" : ""}`}
                      aria-label={isFavorite ? `Remove ${dish.name} from favorites` : `Add ${dish.name} to favorites`}
                      aria-pressed={isFavorite}
                      onClick={() => toggleItem(dish.id)}
                    >
                      <Heart size={17} />
                    </button>
                    <div className="home-dish-info">
                      <div className="home-dish-title-row">
                        <Link to={`/restaurant/${dish.restaurantId}`} className="home-dish-name">
                          {dish.name}
                        </Link>
                        <span className="home-dish-price">{formatPrice(dish.price)}</span>
                      </div>
                      <p>{dish.description}</p>
                      <div className="home-dish-meta">
                        <Link to={`/restaurant/${dish.restaurantId}`}>{restaurant?.name}</Link>
                        <button
                          type="button"
                          className="home-add-button"
                          aria-label={`Add ${dish.name} to cart`}
                          onClick={() => {
                            addItem(dish);
                            toast.success(`${dish.name} added to your cart`);
                          }}
                        >
                          <Plus size={17} />
                        </button>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          )}
        </section>
      ) : (
        <>
          <section className="home-featured home-section-shell" id="restaurants">
            <motion.div {...reveal}>
              <SectionHeading
                eyebrow="GOOD TASTE, CLOSE TO HOME"
                title="The neighborhood, on a plate."
                description="A few local favorites we think you’ll love."
              />
            </motion.div>
            <div className="home-restaurant-grid">
              {featuredRestaurants.map((restaurant, index) => (
                <motion.div
                  key={restaurant.id}
                  {...reveal}
                  transition={{ ...reveal.transition, delay: shouldReduceMotion ? 0 : index * 0.08 }}
                >
                  <RestaurantCard restaurant={restaurant} featured={index === 0} />
                </motion.div>
              ))}
            </div>
            <button
              className="home-text-link border-0 bg-transparent p-0"
              type="button"
              aria-expanded={showAllRestaurants}
              onClick={() => setShowAllRestaurants((current) => !current)}
            >
              {showAllRestaurants ? "Show fewer restaurants" : "Meet all our restaurants"}
              <ArrowRight size={17} />
            </button>
            {showAllRestaurants && (
              <motion.div
                id="all-restaurants"
                className="home-all-restaurants"
                {...reveal}
              >
                <div className="home-restaurant-grid">
                  {restaurants.map((restaurant, index) => (
                    <motion.div
                      key={restaurant.id}
                      {...reveal}
                      transition={{ ...reveal.transition, delay: shouldReduceMotion ? 0 : (index % 8) * 0.035 }}
                    >
                      <RestaurantCard restaurant={restaurant} />
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </section>

          <section className="home-dishes home-section-shell" id="dishes">
            <motion.div className="home-dishes-heading-row" {...reveal}>
              <SectionHeading
                eyebrow="A FEW THINGS WE CAN’T STOP THINKING ABOUT"
                title="Worth the first bite."
                description="Beloved dishes, made by the kitchens around the corner."
              />
              <span className="home-handwritten-note">Good things<br />are cooking <ArrowDownRight size={18} /></span>
            </motion.div>
            <div className="home-dish-grid">
              {popularDishes.map((dish, index) => {
                const restaurant = restaurants.find((entry) => entry.id === dish.restaurantId);
                const isFavorite = isFavoriteItem(dish.id);

                return (
                  <motion.article
                    className="home-dish-card"
                    key={dish.id}
                    {...reveal}
                    transition={{ ...reveal.transition, delay: shouldReduceMotion ? 0 : index * 0.07 }}
                  >
                    <Link
                      className="home-dish-image-link"
                      to={`/restaurant/${dish.restaurantId}`}
                      aria-label={`View ${dish.name} at ${restaurant?.name ?? "restaurant"}`}
                    >
                      <ImageWithFallback
                        src={dish.image}
                        alt={dish.name}
                        loading="lazy"
                        className="home-dish-image"
                      />
                      {dish.prepTime && <span className="home-dish-time"><Clock3 size={13} /> {dish.prepTime}</span>}
                    </Link>
                    <button
                      type="button"
                      className={`home-dish-favorite ${isFavorite ? "is-favorite" : ""}`}
                      aria-label={isFavorite ? `Remove ${dish.name} from favorites` : `Add ${dish.name} to favorites`}
                      aria-pressed={isFavorite}
                      onClick={() => toggleItem(dish.id)}
                    >
                      <Heart size={17} />
                    </button>
                    <div className="home-dish-info">
                      <div className="home-dish-title-row">
                        <Link to={`/restaurant/${dish.restaurantId}`} className="home-dish-name">
                          {dish.name}
                        </Link>
                        <span className="home-dish-price">{formatPrice(dish.price)}</span>
                      </div>
                      <p>{dish.description}</p>
                      <div className="home-dish-meta">
                        <Link to={`/restaurant/${dish.restaurantId}`}>{restaurant?.name}</Link>
                        <button
                          type="button"
                          className="home-add-button"
                          aria-label={`Add ${dish.name} to cart`}
                          onClick={() => {
                            addItem(dish);
                            toast.success(`${dish.name} added to your cart`);
                          }}
                        >
                          <Plus size={17} />
                        </button>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
            <Link className="home-text-link" to={`/restaurant/${popularDishes[0]?.restaurantId ?? "1"}`}>
              Browse the full menu <ArrowRight size={17} />
            </Link>
          </section>

          <section className="home-promotions home-section-shell" id="offers">
            <motion.div className="home-promo-intro" {...reveal}>
              <p className="home-eyebrow">A LITTLE SOMETHING EXTRA</p>
              <h2>Good things<br /><em>come around.</em></h2>
              <p>Because finding a new favorite should feel like a treat.</p>
            </motion.div>
            <div className="home-promo-list">
              {promotions.map((promo, index) => (
                <motion.article
                  className="home-promo-row"
                  key={promo.code}
                  {...reveal}
                  transition={{ ...reveal.transition, delay: shouldReduceMotion ? 0 : index * 0.09 }}
                >
                  <span className="home-promo-number">{promo.number}</span>
                  <div className="home-promo-copy">
                    <span className="home-promo-eyebrow">{promo.eyebrow}</span>
                    <h3>{promo.title}</h3>
                    <p>{promo.description}</p>
                  </div>
                  <span className="home-promo-code">{promo.code}</span>
                </motion.article>
              ))}
            </div>
          </section>

          <section className="home-story" id="story">
            <motion.div className="home-story-image" {...reveal}>
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1400&h=1100&fit=crop&auto=format&q=86"
                alt="A chef finishing a dish in a warm neighborhood restaurant"
                loading="lazy"
                className="home-story-photo"
              />
              <span className="home-story-image-caption">FROM THE HANDS THAT MAKE IT</span>
            </motion.div>
            <motion.div className="home-story-copy" {...reveal}>
              <p className="home-eyebrow">A LITTLE MORE THAN DELIVERY</p>
              <h2>Good food has a way of bringing us <em>closer.</em></h2>
              <p>
                Behind every dish is a person, a place, and a little bit of pride.
                We bring the neighborhood’s best kitchens to your table—with the
                same care they put into every plate.
              </p>
              <Link to="/#restaurants" className="home-story-link">
                Find your neighborhood favorites <ArrowUpRight size={17} />
              </Link>
              <div className="home-story-signoff">
                <span className="home-story-mark">Z</span>
                <span>Made for good meals<br /><strong>and the people around them.</strong></span>
              </div>
            </motion.div>
          </section>

          <section className="home-reviews home-section-shell" id="reviews">
            <motion.div {...reveal}>
              <SectionHeading
                eyebrow="KIND WORDS, SHARED AROUND THE TABLE"
                title="A good meal stays with you."
              />
            </motion.div>
            <div className="home-review-grid">
              {reviews.map((review, index) => (
                <motion.figure
                  className="home-review-card"
                  key={review.name}
                  {...reveal}
                  transition={{ ...reveal.transition, delay: shouldReduceMotion ? 0 : index * 0.08 }}
                >
                  <div className="home-review-stars" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }, (_, starIndex) => (
                      <Star key={starIndex} size={15} fill="currentColor" />
                    ))}
                  </div>
                  <blockquote>“{review.quote}”</blockquote>
                  <figcaption>
                    <span className="home-review-avatar">{review.name.charAt(0)}</span>
                    <span><strong>{review.name}</strong><small>{review.detail}</small></span>
                    <Check size={16} aria-label="Verified diner" />
                  </figcaption>
                </motion.figure>
              ))}
            </div>
          </section>

          <section className="home-closing">
            <div className="home-closing-mark" aria-hidden="true">Z</div>
            <p className="home-eyebrow">A GOOD DAY CAN START WITH DINNER</p>
            <h2>Let’s find your<br /><em>next favorite.</em></h2>
            <Button className="home-closing-button" onClick={scrollToRestaurants}>
              Explore the neighborhood <ArrowRight size={17} />
            </Button>
            <span className="home-closing-note"><Bike size={15} /> Made for the way you eat.</span>
          </section>
        </>
      )}

      <AddressModal open={showAddressModal} onOpenChange={setShowAddressModal} />
    </div>
  );
}
