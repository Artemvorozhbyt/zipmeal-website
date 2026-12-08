import { useState } from "react";
import { Settings, Plus, Edit, Trash2, Store, UtensilsCrossed, ShoppingBag } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/ui/table";
import { Badge } from "../components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "../components/ui/dialog";
import { restaurants, menuItems, sampleOrders } from "../data/mockData";
import { toast } from "sonner";

export function AdminPanel() {
  const [restaurantList, setRestaurantList] = useState(restaurants);
  const [menuList, setMenuList] = useState(menuItems);
  const [orderList, setOrderList] = useState(sampleOrders);

  const handleDeleteRestaurant = (id: string) => {
    setRestaurantList(restaurantList.filter(r => r.id !== id));
    toast.success("Restaurant deleted successfully");
  };

  const handleDeleteMenuItem = (id: string) => {
    setMenuList(menuList.filter(m => m.id !== id));
    toast.success("Menu item deleted successfully");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-pink-500 rounded-full flex items-center justify-center">
          <Settings className="w-6 h-6 text-white" />
        </div>
        <h1 className="text-4xl font-bold bg-gradient-to-r from-orange-600 to-pink-600 bg-clip-text text-transparent">
          Admin Panel
        </h1>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-8">
        <Card className="rounded-2xl border-2 border-orange-200">
          <CardContent className="pt-6">
            <div className="text-center">
              <Store className="w-8 h-8 mx-auto mb-2 text-orange-600" />
              <p className="text-2xl font-bold text-gray-900">{restaurantList.length}</p>
              <p className="text-sm text-gray-600">Restaurants</p>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-2 border-pink-200">
          <CardContent className="pt-6">
            <div className="text-center">
              <UtensilsCrossed className="w-8 h-8 mx-auto mb-2 text-pink-600" />
              <p className="text-2xl font-bold text-gray-900">{menuList.length}</p>
              <p className="text-sm text-gray-600">Menu Items</p>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-2 border-blue-200">
          <CardContent className="pt-6">
            <div className="text-center">
              <ShoppingBag className="w-8 h-8 mx-auto mb-2 text-blue-600" />
              <p className="text-2xl font-bold text-gray-900">{orderList.length}</p>
              <p className="text-sm text-gray-600">Active Orders</p>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-2 border-green-200">
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-2xl font-bold text-green-600">$1,247</p>
              <p className="text-sm text-gray-600">Today's Revenue</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Management Tabs */}
      <Tabs defaultValue="restaurants" className="space-y-6">
        <TabsList className="grid w-full max-w-2xl grid-cols-3">
          <TabsTrigger value="restaurants">Restaurants</TabsTrigger>
          <TabsTrigger value="menu">Menu Items</TabsTrigger>
          <TabsTrigger value="orders">Orders</TabsTrigger>
        </TabsList>

        {/* Restaurants Tab */}
        <TabsContent value="restaurants">
          <Card className="rounded-2xl border-2 border-orange-200">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-2xl">Restaurant Management</CardTitle>
              <Dialog>
                <DialogTrigger asChild>
                  <Button className="bg-gradient-to-r from-orange-500 to-pink-500">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Restaurant
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-md">
                  <DialogHeader>
                    <DialogTitle>Add New Restaurant</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4 py-4">
                    <div>
                      <Label htmlFor="name">Restaurant Name</Label>
                      <Input id="name" placeholder="Enter restaurant name" />
                    </div>
                    <div>
                      <Label htmlFor="category">Category</Label>
                      <Input id="category" placeholder="e.g., Italian, Mexican" />
                    </div>
                    <div>
                      <Label htmlFor="description">Description</Label>
                      <Input id="description" placeholder="Brief description" />
                    </div>
                    <Button className="w-full bg-gradient-to-r from-orange-500 to-pink-500">
                      Create Restaurant
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Image</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Rating</TableHead>
                      <TableHead>Delivery Fee</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {restaurantList.map((restaurant) => (
                      <TableRow key={restaurant.id}>
                        <TableCell>
                          <img
                            src={restaurant.image}
                            alt={restaurant.name}
                            className="w-12 h-12 object-cover rounded-lg"
                          />
                        </TableCell>
                        <TableCell className="font-semibold">{restaurant.name}</TableCell>
                        <TableCell>
                          <Badge variant="secondary">{restaurant.category}</Badge>
                        </TableCell>
                        <TableCell>{restaurant.rating}</TableCell>
                        <TableCell>${restaurant.deliveryFee}</TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button variant="ghost" size="sm">
                              <Edit className="w-4 h-4 text-blue-600" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleDeleteRestaurant(restaurant.id)}
                            >
                              <Trash2 className="w-4 h-4 text-red-600" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Menu Items Tab */}
        <TabsContent value="menu">
          <Card className="rounded-2xl border-2 border-pink-200">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-2xl">Menu Item Management</CardTitle>
              <Dialog>
                <DialogTrigger asChild>
                  <Button className="bg-gradient-to-r from-orange-500 to-pink-500">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Menu Item
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-md">
                  <DialogHeader>
                    <DialogTitle>Add New Menu Item</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4 py-4">
                    <div>
                      <Label htmlFor="itemName">Item Name</Label>
                      <Input id="itemName" placeholder="Enter item name" />
                    </div>
                    <div>
                      <Label htmlFor="price">Price</Label>
                      <Input id="price" type="number" placeholder="0.00" />
                    </div>
                    <div>
                      <Label htmlFor="itemCategory">Category</Label>
                      <Input id="itemCategory" placeholder="e.g., Pizza, Burger" />
                    </div>
                    <Button className="w-full bg-gradient-to-r from-orange-500 to-pink-500">
                      Create Item
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Image</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Price</TableHead>
                      <TableHead>Restaurant</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {menuList.slice(0, 8).map((item) => {
                      const restaurant = restaurants.find(r => r.id === item.restaurantId);
                      return (
                        <TableRow key={item.id}>
                          <TableCell>
                            <img
                              src={item.image}
                              alt={item.name}
                              className="w-12 h-12 object-cover rounded-lg"
                            />
                          </TableCell>
                          <TableCell className="font-semibold">{item.name}</TableCell>
                          <TableCell>
                            <Badge variant="secondary">{item.category}</Badge>
                          </TableCell>
                          <TableCell className="font-semibold text-orange-600">
                            ${item.price.toFixed(2)}
                          </TableCell>
                          <TableCell className="text-sm text-gray-600">
                            {restaurant?.name}
                          </TableCell>
                          <TableCell>
                            <div className="flex gap-2">
                              <Button variant="ghost" size="sm">
                                <Edit className="w-4 h-4 text-blue-600" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleDeleteMenuItem(item.id)}
                              >
                                <Trash2 className="w-4 h-4 text-red-600" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Orders Tab */}
        <TabsContent value="orders">
          <Card className="rounded-2xl border-2 border-blue-200">
            <CardHeader>
              <CardTitle className="text-2xl">Order Management</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Order ID</TableHead>
                      <TableHead>Restaurant</TableHead>
                      <TableHead>Items</TableHead>
                      <TableHead>Total</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {orderList.map((order) => (
                      <TableRow key={order.id}>
                        <TableCell className="font-mono text-sm">
                          #{order.id.toUpperCase()}
                        </TableCell>
                        <TableCell className="font-semibold">{order.restaurantName}</TableCell>
                        <TableCell>{order.items.length} items</TableCell>
                        <TableCell className="font-semibold text-orange-600">
                          ${order.total.toFixed(2)}
                        </TableCell>
                        <TableCell>
                          <Badge
                            className={
                              order.status === 'delivered'
                                ? 'bg-green-500'
                                : order.status === 'delivering'
                                ? 'bg-blue-500'
                                : order.status === 'preparing'
                                ? 'bg-yellow-500'
                                : 'bg-gray-500'
                            }
                          >
                            {order.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-sm text-gray-600">{order.date}</TableCell>
                        <TableCell>
                          <Button variant="ghost" size="sm">
                            <Edit className="w-4 h-4 text-blue-600" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
