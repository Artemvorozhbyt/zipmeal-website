import { Link } from "react-router";
import { User, MapPin, Phone, Mail, Package, Clock, CheckCircle, XCircle, Truck, Heart, ShoppingBag, Edit } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Separator } from "../components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { sampleOrders } from "../data/mockData";
import { useAuth } from "../context/AuthContext";
import { useFavorites } from "../context/FavoritesContext";

export function Profile() {
  const { user } = useAuth();
  const { favoriteRestaurants, favoriteItems } = useFavorites();

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered':
        return 'bg-green-500';
      case 'delivering':
        return 'bg-blue-500';
      case 'preparing':
        return 'bg-yellow-500';
      case 'cancelled':
        return 'bg-red-500';
      default:
        return 'bg-gray-500';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'delivered':
        return <CheckCircle className="w-4 h-4" />;
      case 'delivering':
        return <Truck className="w-4 h-4" />;
      case 'preparing':
        return <Clock className="w-4 h-4" />;
      case 'cancelled':
        return <XCircle className="w-4 h-4" />;
      default:
        return <Package className="w-4 h-4" />;
    }
  };

  const totalSpent = sampleOrders.reduce((sum, order) => sum + order.total, 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-orange-600 to-pink-600 bg-clip-text text-transparent">
          My Profile
        </h1>
      </div>

      <Tabs defaultValue="profile" className="space-y-6">
        <TabsList className="grid w-full max-w-md grid-cols-2">
          <TabsTrigger value="profile">Profile Info</TabsTrigger>
          <TabsTrigger value="orders">Order History</TabsTrigger>
        </TabsList>

        <TabsContent value="profile">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Profile Card */}
            <Card className="lg:col-span-1 rounded-2xl border-2 border-orange-200">
              <CardHeader>
                <div className="flex flex-col items-center">
                  <div className="w-24 h-24 bg-gradient-to-br from-orange-500 to-pink-500 rounded-full flex items-center justify-center mb-4">
                    <span className="text-white text-4xl font-bold">
                      {user?.name.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <CardTitle className="text-2xl text-center">{user?.name}</CardTitle>
                  <Badge className="mt-2 bg-gradient-to-r from-orange-500 to-pink-500 capitalize">
                    {user?.role} Account
                  </Badge>
                </div>
              </CardHeader>
            </Card>

            {/* Contact Information */}
            <Card className="lg:col-span-2 rounded-2xl border-2 border-orange-200">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Contact Information</CardTitle>
                <Button variant="ghost" size="sm">
                  <Edit className="w-4 h-4 mr-2" />
                  Edit
                </Button>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-orange-100 dark:bg-orange-950 rounded-full flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-orange-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Email Address</p>
                    <p className="font-semibold text-gray-900 dark:text-gray-100">{user?.email}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-pink-100 dark:bg-pink-950 rounded-full flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-pink-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Phone Number</p>
                    <p className="font-semibold text-gray-900 dark:text-gray-100">+1 (555) 123-4567</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-purple-100 dark:bg-purple-950 rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Delivery Address</p>
                    <p className="font-semibold text-gray-900 dark:text-gray-100">123 Main St, Apt 4B, New York, NY 10001</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-6">
            <Card className="rounded-2xl border-2 border-green-200 dark:border-green-800">
              <CardContent className="pt-6">
                <div className="text-center">
                  <Package className="w-8 h-8 mx-auto mb-2 text-green-600" />
                  <p className="text-3xl font-bold text-green-600">{sampleOrders.length}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Total Orders</p>
                </div>
              </CardContent>
            </Card>
            <Card className="rounded-2xl border-2 border-blue-200 dark:border-blue-800">
              <CardContent className="pt-6">
                <div className="text-center">
                  <ShoppingBag className="w-8 h-8 mx-auto mb-2 text-blue-600" />
                  <p className="text-3xl font-bold text-blue-600">${totalSpent.toFixed(2)}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Total Spent</p>
                </div>
              </CardContent>
            </Card>
            <Card className="rounded-2xl border-2 border-purple-200 dark:border-purple-800">
              <CardContent className="pt-6">
                <div className="text-center">
                  <Heart className="w-8 h-8 mx-auto mb-2 text-purple-600" />
                  <p className="text-3xl font-bold text-purple-600">
                    {favoriteRestaurants.size + favoriteItems.size}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Favorites</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="orders">
          {sampleOrders.length === 0 ? (
            <Card className="p-12 text-center rounded-2xl">
              <div className="w-24 h-24 bg-gradient-to-br from-orange-100 to-pink-100 dark:from-orange-950 dark:to-pink-950 rounded-full flex items-center justify-center mx-auto mb-6">
                <Package className="w-12 h-12 text-orange-500" />
              </div>
              <h2 className="text-2xl font-bold text-gray-700 dark:text-gray-300 mb-2">No orders yet</h2>
              <p className="text-gray-500 dark:text-gray-400 mb-6">
                Start exploring restaurants and place your first order!
              </p>
              <Link to="/">
                <Button className="bg-gradient-to-r from-orange-500 to-pink-500">
                  Browse Restaurants
                </Button>
              </Link>
            </Card>
          ) : (
            <div className="space-y-4">
              {sampleOrders.map((order) => (
                <Card key={order.id} className="rounded-2xl border-2 hover:border-orange-300 transition-all cursor-pointer">
                  <CardContent className="p-6">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                      <div>
                        <h3 className="font-bold text-xl text-gray-800 dark:text-gray-200 mb-1">
                          {order.restaurantName}
                        </h3>
                        <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                          <MapPin className="w-4 h-4" />
                          {order.address}
                        </div>
                      </div>
                      <div className="flex flex-col sm:flex-row gap-2">
                        <Badge className={`${getStatusColor(order.status)} text-white flex items-center gap-1 px-3 py-1`}>
                          {getStatusIcon(order.status)}
                          {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                        </Badge>
                        {order.status === 'delivering' && (
                          <Link to={`/order/${order.id}`}>
                            <Button size="sm" variant="outline">
                              Track Order
                            </Button>
                          </Link>
                        )}
                      </div>
                    </div>

                    <Separator className="my-4" />

                    <div className="space-y-2 mb-4">
                      {order.items.map((item, index) => (
                        <div key={index} className="flex justify-between text-sm">
                          <span className="text-gray-700 dark:text-gray-300">
                            {item.quantity}x {item.name}
                          </span>
                          <span className="font-semibold text-gray-900 dark:text-gray-100">
                            ${item.price.toFixed(2)}
                          </span>
                        </div>
                      ))}
                    </div>

                    <Separator className="my-4" />

                    <div className="flex justify-between items-center">
                      <div className="text-sm text-gray-600 dark:text-gray-400">
                        <Clock className="w-4 h-4 inline mr-1" />
                        {order.date}
                      </div>
                      <div className="text-xl font-bold text-orange-600">
                        Total: ${order.total.toFixed(2)}
                      </div>
                    </div>

                    <div className="mt-4 flex gap-2">
                      <Button variant="outline" className="flex-1" size="sm">
                        Reorder
                      </Button>
                      <Button variant="outline" className="flex-1" size="sm">
                        Leave Review
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
