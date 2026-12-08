import { useState } from "react";
import { Truck, MapPin, Clock, DollarSign, CheckCircle, Package } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Separator } from "../components/ui/separator";
import { deliveryOrders, DeliveryOrder } from "../data/mockData";
import { toast } from "sonner";

export function CourierDashboard() {
  const [orders, setOrders] = useState<DeliveryOrder[]>(deliveryOrders);

  const updateOrderStatus = (orderId: string, newStatus: DeliveryOrder['status']) => {
    setOrders(orders.map(order =>
      order.id === orderId ? { ...order, status: newStatus } : order
    ));
    toast.success("Order status updated!");
  };

  const getStatusColor = (status: DeliveryOrder['status']) => {
    switch (status) {
      case 'assigned':
        return 'bg-yellow-500';
      case 'picked_up':
        return 'bg-blue-500';
      case 'in_transit':
        return 'bg-purple-500';
      case 'delivered':
        return 'bg-green-500';
      default:
        return 'bg-gray-500';
    }
  };

  const getNextStatus = (currentStatus: DeliveryOrder['status']): DeliveryOrder['status'] | null => {
    switch (currentStatus) {
      case 'assigned':
        return 'picked_up';
      case 'picked_up':
        return 'in_transit';
      case 'in_transit':
        return 'delivered';
      default:
        return null;
    }
  };

  const getStatusLabel = (status: DeliveryOrder['status']) => {
    return status.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
  };

  const activeOrders = orders.filter(o => o.status !== 'delivered');
  const completedOrders = orders.filter(o => o.status === 'delivered');
  const totalEarnings = completedOrders.reduce((sum, order) => sum + (order.total * 0.15), 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-pink-500 rounded-full flex items-center justify-center">
          <Truck className="w-6 h-6 text-white" />
        </div>
        <h1 className="text-4xl font-bold bg-gradient-to-r from-orange-600 to-pink-600 bg-clip-text text-transparent">
          Courier Dashboard
        </h1>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-8">
        <Card className="rounded-2xl border-2 border-orange-200">
          <CardContent className="pt-6">
            <div className="text-center">
              <Package className="w-8 h-8 mx-auto mb-2 text-orange-600" />
              <p className="text-2xl font-bold text-gray-900">{activeOrders.length}</p>
              <p className="text-sm text-gray-600">Active Deliveries</p>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-2 border-green-200">
          <CardContent className="pt-6">
            <div className="text-center">
              <CheckCircle className="w-8 h-8 mx-auto mb-2 text-green-600" />
              <p className="text-2xl font-bold text-gray-900">{completedOrders.length}</p>
              <p className="text-sm text-gray-600">Completed Today</p>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-2 border-blue-200">
          <CardContent className="pt-6">
            <div className="text-center">
              <DollarSign className="w-8 h-8 mx-auto mb-2 text-blue-600" />
              <p className="text-2xl font-bold text-gray-900">${totalEarnings.toFixed(2)}</p>
              <p className="text-sm text-gray-600">Today's Earnings</p>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-2 border-purple-200">
          <CardContent className="pt-6">
            <div className="text-center">
              <Clock className="w-8 h-8 mx-auto mb-2 text-purple-600" />
              <p className="text-2xl font-bold text-gray-900">4.8</p>
              <p className="text-sm text-gray-600">Avg. Rating</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Active Deliveries */}
      <Card className="mb-8 rounded-2xl border-2 border-orange-200">
        <CardHeader>
          <CardTitle className="text-2xl">Active Deliveries</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {activeOrders.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <Package className="w-16 h-16 mx-auto mb-4 opacity-50" />
              <p>No active deliveries at the moment</p>
            </div>
          ) : (
            activeOrders.map((order) => (
              <Card key={order.id} className="border-2 hover:border-orange-300 transition-all rounded-xl">
                <CardContent className="p-6">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="font-bold text-lg text-gray-800 mb-1">
                            Order #{order.id.toUpperCase()}
                          </h3>
                          <p className="text-sm text-gray-600">{order.restaurantName}</p>
                        </div>
                        <Badge className={`${getStatusColor(order.status)} text-white`}>
                          {getStatusLabel(order.status)}
                        </Badge>
                      </div>

                      <Separator className="my-3" />

                      <div className="space-y-2 text-sm">
                        <div className="flex items-start gap-2">
                          <MapPin className="w-4 h-4 text-orange-500 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-700">{order.address}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4 text-blue-500 flex-shrink-0" />
                          <span className="text-gray-700">Order time: {order.orderTime}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <DollarSign className="w-4 h-4 text-green-500 flex-shrink-0" />
                          <span className="text-gray-700">
                            Total: ${order.total.toFixed(2)} (You earn: ${(order.total * 0.15).toFixed(2)})
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col gap-2 lg:ml-4">
                      {getNextStatus(order.status) && (
                        <Button
                          onClick={() => updateOrderStatus(order.id, getNextStatus(order.status)!)}
                          className="bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600"
                        >
                          {order.status === 'assigned' && 'Pick Up Order'}
                          {order.status === 'picked_up' && 'Start Delivery'}
                          {order.status === 'in_transit' && 'Mark as Delivered'}
                        </Button>
                      )}
                      <Button variant="outline" className="border-orange-300">
                        View Map
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </CardContent>
      </Card>

      {/* Completed Deliveries */}
      <Card className="rounded-2xl border-2 border-green-200">
        <CardHeader>
          <CardTitle className="text-2xl flex items-center gap-2">
            <CheckCircle className="w-6 h-6 text-green-600" />
            Completed Deliveries Today
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {completedOrders.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <p>No completed deliveries yet today</p>
            </div>
          ) : (
            completedOrders.map((order) => (
              <div key={order.id} className="flex items-center justify-between p-4 bg-green-50 rounded-xl border border-green-200">
                <div>
                  <p className="font-semibold text-gray-800">{order.restaurantName}</p>
                  <p className="text-sm text-gray-600">{order.address}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-green-600">+${(order.total * 0.15).toFixed(2)}</p>
                  <p className="text-xs text-gray-500">{order.orderTime}</p>
                </div>
              </div>
            ))
          )}
        </CardContent>
      </Card>
    </div>
  );
}
