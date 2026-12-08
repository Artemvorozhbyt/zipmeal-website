import { useEffect, useState } from "react";
import { Outlet, Link, useLocation } from "react-router";
import { ShoppingCart, User, Home, Package, Settings, Truck, LogOut, Heart, MapPin, Bell, Moon, Sun, Menu, X } from "lucide-react";
import { Button } from "./ui/button";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { useNotifications } from "../context/NotificationsContext";
import { useAddress } from "../context/AddressContext";
import { Badge } from "./ui/badge";
import { AddressModal } from "./AddressModal";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { ScrollArea } from "./ui/scroll-area";
import { Separator } from "./ui/separator";
import { Sheet, SheetContent, SheetTrigger } from "./ui/sheet";
import { useTheme } from "next-themes";

export function Layout() {
  const location = useLocation();
  const { user, logout, isAuthenticated } = useAuth();
  const { totalItems } = useCart();
  const { notifications, unreadCount, markAsRead, markAllAsRead, deleteNotification } = useNotifications();
  const { currentAddress } = useAddress();
  const { theme, setTheme } = useTheme();
  const [showAddressModal, setShowAddressModal] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  useEffect(() => {
    if (location.pathname !== "/" || !location.hash) return;

    const targetId = location.hash.slice(1);
    const frame = window.requestAnimationFrame(() => {
      document.getElementById(targetId)?.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "auto"
          : "smooth",
        block: "start",
      });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [location.hash, location.pathname]);

  const formatTimestamp = (timestamp: Date) => {
    const now = new Date();
    const diff = Math.floor((now.getTime() - new Date(timestamp).getTime()) / 1000);

    if (diff < 60) return 'Just now';
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
    return `${Math.floor(diff / 86400)}d ago`;
  };

  const NavLinks = () => (
    <>
      <Button
        asChild
        variant={isActive("/") ? "default" : "ghost"}
        size="sm"
        className={isActive("/") ? "bg-[#242424] text-white hover:bg-[#3a3835]" : ""}
      >
        <Link to="/" onClick={() => setMobileMenuOpen(false)}>
          <Home className="w-4 h-4 sm:mr-2" />
          <span className="hidden sm:inline">Home</span>
        </Link>
      </Button>

      <Button
        asChild
        variant={isActive("/favorites") ? "default" : "ghost"}
        size="sm"
        className={isActive("/favorites") ? "bg-[#242424] text-white hover:bg-[#3a3835]" : ""}
      >
        <Link to="/favorites" onClick={() => setMobileMenuOpen(false)}>
          <Heart className="w-4 h-4 sm:mr-2" />
          <span className="hidden sm:inline">Favorites</span>
        </Link>
      </Button>

      <Button
        asChild
        variant={isActive("/cart") ? "default" : "ghost"}
        size="sm"
        className={`relative ${isActive("/cart") ? "bg-[#242424] text-white hover:bg-[#3a3835]" : ""}`}
      >
        <Link to="/cart" onClick={() => setMobileMenuOpen(false)}>
          <ShoppingCart className="w-4 h-4 sm:mr-2" />
          <span className="hidden sm:inline">Cart</span>
          {totalItems > 0 && (
            <Badge className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 bg-red-500">
              {totalItems}
            </Badge>
          )}
        </Link>
      </Button>

      {isAuthenticated && (
        <>
          <Button
            asChild
            variant={isActive("/profile") ? "default" : "ghost"}
            size="sm"
            className={isActive("/profile") ? "bg-[#242424] text-white hover:bg-[#3a3835]" : ""}
          >
            <Link to="/profile" onClick={() => setMobileMenuOpen(false)}>
              <User className="w-4 h-4 sm:mr-2" />
              <span className="hidden sm:inline">Profile</span>
            </Link>
          </Button>

          {user?.role === 'courier' && (
            <Button
              asChild
              variant={isActive("/courier") ? "default" : "ghost"}
              size="sm"
              className={isActive("/courier") ? "bg-[#242424] text-white hover:bg-[#3a3835]" : ""}
            >
              <Link to="/courier" onClick={() => setMobileMenuOpen(false)}>
                <Truck className="w-4 h-4 sm:mr-2" />
                <span className="hidden sm:inline">Courier</span>
              </Link>
            </Button>
          )}

          {user?.role === 'admin' && (
            <Button
              asChild
              variant={isActive("/admin") ? "default" : "ghost"}
              size="sm"
              className={isActive("/admin") ? "bg-[#242424] text-white hover:bg-[#3a3835]" : ""}
            >
              <Link to="/admin" onClick={() => setMobileMenuOpen(false)}>
                <Settings className="w-4 h-4 sm:mr-2" />
                <span className="hidden sm:inline">Admin</span>
              </Link>
            </Button>
          )}
        </>
      )}
    </>
  );

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#242424] dark:bg-[#1D1C1A] dark:text-[#F8F5F0]">
      {/* Navigation Bar */}
      <nav className="sticky top-0 z-50 border-b border-black/[0.08] bg-[#FAF7F2]/95 backdrop-blur-xl dark:border-white/10 dark:bg-[#1D1C1A]/95">
        <div className="mx-auto max-w-[1500px] px-4 sm:px-6 lg:px-12">
          <div className="flex h-[72px] items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center bg-[#FF6B35]">
                <Package className="h-[18px] w-[18px] text-white" />
              </div>
              <span className="font-[Fraunces] text-[1.65rem] font-semibold tracking-[-0.06em] text-[#242424] dark:text-[#F8F5F0]">
                ZipMeal
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-1">
              <NavLinks />
            </div>

            {/* Right Side Icons */}
            <div className="flex items-center space-x-2">
              {/* Address Selector */}
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowAddressModal(true)}
                className="hidden max-w-[200px] text-[#5f5a54] hover:bg-[#ede7df] hover:text-[#242424] md:flex dark:text-[#d4cdc4] dark:hover:bg-[#38342f]"
              >
                <MapPin className="w-4 h-4 mr-2 flex-shrink-0" />
                <span className="truncate text-xs">
                  {currentAddress?.street.split(',')[0] || 'Select address'}
                </span>
              </Button>

              {/* Dark Mode Toggle */}
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className="text-[#5f5a54] hover:bg-[#ede7df] hover:text-[#242424] dark:text-[#d4cdc4] dark:hover:bg-[#38342f]"
              >
                <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
                <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
              </Button>

              {/* Notifications Dropdown */}
              {isAuthenticated && (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="relative">
                      <Bell className="w-5 h-5" />
                      {unreadCount > 0 && (
                        <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 bg-red-500">
                          {unreadCount}
                        </Badge>
                      )}
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-80">
                    <div className="flex items-center justify-between p-2">
                      <DropdownMenuLabel className="p-0">Notifications</DropdownMenuLabel>
                      {unreadCount > 0 && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={markAllAsRead}
                          className="h-auto p-1 text-xs text-orange-600"
                        >
                          Mark all read
                        </Button>
                      )}
                    </div>
                    <DropdownMenuSeparator />
                    {notifications.length === 0 ? (
                      <div className="p-8 text-center text-gray-500">
                        <Bell className="w-12 h-12 mx-auto mb-2 opacity-20" />
                        <p className="text-sm">No notifications</p>
                      </div>
                    ) : (
                      <ScrollArea className="h-[300px]">
                        {notifications.map((notification) => (
                          <div key={notification.id}>
                            <div
                              className={`p-3 hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer ${
                                !notification.read ? 'bg-orange-50 dark:bg-orange-950/20' : ''
                              }`}
                              onClick={() => markAsRead(notification.id)}
                            >
                              <div className="flex justify-between items-start mb-1">
                                <p className="font-semibold text-sm">{notification.title}</p>
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    deleteNotification(notification.id);
                                  }}
                                  className="text-gray-400 hover:text-red-500"
                                >
                                  <X className="w-4 h-4" />
                                </button>
                              </div>
                              <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">
                                {notification.message}
                              </p>
                              <p className="text-xs text-gray-400">
                                {formatTimestamp(notification.timestamp)}
                              </p>
                            </div>
                            <Separator />
                          </div>
                        ))}
                      </ScrollArea>
                    )}
                  </DropdownMenuContent>
                </DropdownMenu>
              )}

              {/* User Menu */}
              {isAuthenticated ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm" className="gap-2 hidden md:flex">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FF6B35]">
                        <span className="text-white text-sm font-semibold">
                          {user?.name.charAt(0).toUpperCase()}
                        </span>
                      </div>
                      <span className="hidden lg:inline">{user?.name}</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <DropdownMenuLabel>
                      <div>
                        <p className="font-semibold">{user?.name}</p>
                        <p className="text-xs text-gray-500">{user?.email}</p>
                      </div>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={logout} className="text-red-600 cursor-pointer">
                      <LogOut className="w-4 h-4 mr-2" />
                      Logout
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <Button asChild className="hidden bg-[#242424] text-white hover:bg-[#ff6b35] md:flex">
                  <Link to="/login">
                    Sign In
                  </Link>
                </Button>
              )}

              {/* Mobile Menu Toggle */}
              <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
                <SheetTrigger asChild className="lg:hidden">
                  <Button variant="ghost" size="icon">
                    <Menu className="w-5 h-5" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                  <div className="py-4">
                    <div className="mb-6">
                      <h2 className="font-[Fraunces] text-2xl font-semibold tracking-[-0.04em] text-[#242424] dark:text-[#F8F5F0]">
                        ZipMeal
                      </h2>
                    </div>

                    {isAuthenticated && (
                      <div className="mb-6 rounded-lg border border-black/10 bg-[#FAF7F2] p-4 dark:border-white/10 dark:bg-[#302e2a]">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FF6B35]">
                            <span className="text-white text-lg font-semibold">
                              {user?.name.charAt(0).toUpperCase()}
                            </span>
                          </div>
                          <div>
                            <p className="font-semibold">{user?.name}</p>
                            <p className="text-xs text-gray-500">{user?.email}</p>
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="flex flex-col space-y-2">
                      <NavLinks />

                      {!isAuthenticated && (
                        <Button asChild className="w-full bg-[#242424] text-white hover:bg-[#ff6b35]">
                          <Link to="/login" onClick={() => setMobileMenuOpen(false)}>
                            Sign In
                          </Link>
                        </Button>
                      )}

                      {isAuthenticated && (
                        <>
                          <Separator className="my-2" />
                          <Button
                            variant="ghost"
                            onClick={() => {
                              logout();
                              setMobileMenuOpen(false);
                            }}
                            className="justify-start text-red-600"
                          >
                            <LogOut className="w-4 h-4 mr-2" />
                            Logout
                          </Button>
                        </>
                      )}
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main>
        <Outlet />
      </main>

      {/* Mobile Bottom Navigation */}
      <div className="safe-bottom fixed bottom-0 left-0 right-0 z-40 border-t border-black/10 bg-[#FAF7F2]/95 backdrop-blur-xl dark:border-white/10 dark:bg-[#1D1C1A]/95 lg:hidden">
        <div className="grid grid-cols-4 gap-1 p-2">
          <Button
            asChild
            variant="ghost"
            size="sm"
            className={`w-full flex-col h-auto py-2 ${isActive("/") ? "text-orange-600" : ""}`}
          >
            <Link to="/">
              <Home className="w-5 h-5 mb-1" />
              <span className="text-xs">Home</span>
            </Link>
          </Button>

          <Button
            asChild
            variant="ghost"
            size="sm"
            className={`w-full flex-col h-auto py-2 ${isActive("/favorites") ? "text-orange-600" : ""}`}
          >
            <Link to="/favorites">
              <Heart className="w-5 h-5 mb-1" />
              <span className="text-xs">Favorites</span>
            </Link>
          </Button>

          <Button
            asChild
            variant="ghost"
            size="sm"
            className={`w-full flex-col h-auto py-2 relative ${isActive("/cart") ? "text-orange-600" : ""}`}
          >
            <Link to="/cart">
              <ShoppingCart className="w-5 h-5 mb-1" />
              <span className="text-xs">Cart</span>
              {totalItems > 0 && (
                <Badge className="absolute top-1 right-2 h-4 w-4 flex items-center justify-center p-0 text-[10px] bg-red-500">
                  {totalItems}
                </Badge>
              )}
            </Link>
          </Button>

          <Button
            asChild
            variant="ghost"
            size="sm"
            className={`w-full flex-col h-auto py-2 ${isActive("/profile") ? "text-orange-600" : ""}`}
          >
            <Link to={isAuthenticated ? "/profile" : "/login"}>
              <User className="w-5 h-5 mb-1" />
              <span className="text-xs">Profile</span>
            </Link>
          </Button>
        </div>
      </div>

      {/* Footer */}
      <footer className="mb-16 border-t border-black/10 bg-[#242424] text-white lg:mb-0 dark:border-white/10">
        <div className="mx-auto grid max-w-[1500px] gap-10 px-6 py-12 sm:grid-cols-2 sm:px-10 lg:grid-cols-[1.4fr_0.7fr_0.7fr] lg:px-16 lg:py-16">
          <div>
            <Link to="/" className="inline-flex items-center gap-2.5 text-white no-underline">
              <span className="flex h-9 w-9 items-center justify-center bg-[#FF6B35]">
                <Package className="h-[18px] w-[18px]" />
              </span>
              <span className="font-[Fraunces] text-2xl font-semibold tracking-[-0.06em]">ZipMeal</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-7 text-white/60">
              Good food from the neighborhood kitchens you love, delivered with care.
            </p>
            <p className="mt-8 text-xs text-white/45">© 2026 ZipMeal. Made for good meals.</p>
          </div>
          <div className="grid content-start gap-3 text-sm text-white/65">
            <p className="mb-1 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-white/90">Discover</p>
            <Link className="hover:text-[#ff9064]" to="/#restaurants">Restaurants</Link>
            <Link className="hover:text-[#ff9064]" to="/#dishes">Popular dishes</Link>
            <Link className="hover:text-[#ff9064]" to="/#offers">Offers</Link>
          </div>
          <div className="grid content-start gap-3 text-sm text-white/65">
            <p className="mb-1 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-white/90">Your ZipMeal</p>
            <Link className="hover:text-[#ff9064]" to="/favorites">Favorites</Link>
            <Link className="hover:text-[#ff9064]" to="/cart">Your cart</Link>
            <Link className="hover:text-[#ff9064]" to="/profile">Your account</Link>
          </div>
        </div>
      </footer>

      <AddressModal open={showAddressModal} onOpenChange={setShowAddressModal} />
    </div>
  );
}
