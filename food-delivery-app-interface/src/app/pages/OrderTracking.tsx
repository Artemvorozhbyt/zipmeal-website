import { useState, useEffect } from "react";
import { useParams, Link } from "react-router";
import { ArrowLeft, MapPin, Phone, MessageSquare, Clock, CheckCircle2, Package, Bike, Home as HomeIcon } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { Avatar, AvatarFallback } from "../components/ui/avatar";
import { Progress } from "../components/ui/progress";
import { Badge } from "../components/ui/badge";
import { motion } from "motion/react";

type OrderStatus = 'confirmed' | 'preparing' | 'on_the_way' | 'delivered';

const statusSteps: { status: OrderStatus; label: string; icon: any }[] = [
  { status: 'confirmed', label: 'Order Confirmed', icon: CheckCircle2 },
  { status: 'preparing', label: 'Preparing Food', icon: Package },
  { status: 'on_the_way', label: 'On the Way', icon: Bike },
  { status: 'delivered', label: 'Delivered', icon: HomeIcon },
];

export function OrderTracking() {
  const { orderId } = useParams();
  const [currentStatus, setCurrentStatus] = useState<OrderStatus>('confirmed');
  const [eta, setEta] = useState(28);

  useEffect(() => {
    const timer1 = setTimeout(() => setCurrentStatus('preparing'), 3000);
    const timer2 = setTimeout(() => setCurrentStatus('on_the_way'), 8000);

    const etaInterval = setInterval(() => {
      setEta(prev => Math.max(0, prev - 1));
    }, 60000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearInterval(etaInterval);
    };
  }, []);

  const currentStepIndex = statusSteps.findIndex(s => s.status === currentStatus);
  const progress = ((currentStepIndex + 1) / statusSteps.length) * 100;

  const mockOrder = {
    id: orderId,
    restaurantName: 'Pizza Paradise',
    items: [
      { name: 'Margherita Pizza', quantity: 1, price: 12.99 },
      { name: 'Garlic Bread', quantity: 1, price: 5.99 }
    ],
    total: 21.97,
    address: '123 Main St, Apt 4B, New York, NY 10001',
  };

  const courier = {
    name: 'Alex Johnson',
    rating: 4.9,
    deliveries: 1247,
    phone: '+1 (555) 123-4567',
    vehicle: 'Bike',
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link to="/profile">
        <Button variant="ghost" size="sm" className="mb-6">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Orders
        </Button>
      </Link>

      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Track Your Order</h1>
        <p className="text-gray-600">Order ID: {orderId}</p>
      </div>

      {/* ETA Card */}
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        <Card className="mb-6 bg-gradient-to-br from-orange-500 to-pink-500 text-white border-0 rounded-3xl">
          <CardContent className="p-8 text-center">
            <Clock className="w-16 h-16 mx-auto mb-4" />
            <h2 className="text-4xl font-bold mb-2">{eta} min</h2>
            <p className="text-lg opacity-90">Estimated delivery time</p>
            {currentStatus === 'on_the_way' && (
              <Badge className="mt-4 bg-white text-orange-600">
                Your order is on the way!
              </Badge>
            )}
          </CardContent>
        </Card>
      </motion.div>

      {/* Progress Tracker */}
      <Card className="mb-6 rounded-3xl overflow-hidden">
        <CardContent className="p-6">
          <div className="mb-6">
            <Progress value={progress} className="h-2" />
          </div>

          <div className="grid grid-cols-4 gap-2">
            {statusSteps.map((step, index) => {
              const Icon = step.icon;
              const isCompleted = index <= currentStepIndex;
              const isActive = index === currentStepIndex;

              return (
                <motion.div
                  key={step.status}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <div
                    className={`w-16 h-16 rounded-full mx-auto mb-3 flex items-center justify-center transition-all ${
                      isCompleted
                        ? 'bg-gradient-to-br from-green-400 to-emerald-500 text-white shadow-lg'
                        : isActive
                        ? 'bg-gradient-to-br from-orange-500 to-pink-500 text-white shadow-lg animate-pulse'
                        : 'bg-gray-200 text-gray-400'
                    }`}
                  >
                    <Icon className="w-8 h-8" />
                  </div>
                  <p className={`text-xs sm:text-sm font-medium ${isCompleted || isActive ? 'text-gray-800' : 'text-gray-400'}`}>
                    {step.label}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Courier Card */}
      {currentStatus === 'on_the_way' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="mb-6 rounded-3xl border-2 border-orange-200">
            <CardContent className="p-6">
              <h3 className="text-xl font-bold mb-4">Your Courier</h3>
              <div className="flex items-center gap-4 mb-4">
                <Avatar className="w-16 h-16 bg-gradient-to-br from-orange-500 to-pink-500">
                  <AvatarFallback className="text-white text-xl">
                    {courier.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <p className="font-bold text-lg">{courier.name}</p>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <span>⭐ {courier.rating}</span>
                    <span>•</span>
                    <span>{courier.deliveries} deliveries</span>
                  </div>
                  <Badge variant="secondary" className="mt-1">
                    {courier.vehicle}
                  </Badge>
                </div>
              </div>

              <div className="flex gap-2">
                <Button className="flex-1 bg-gradient-to-r from-orange-500 to-pink-500">
                  <Phone className="w-4 h-4 mr-2" />
                  Call
                </Button>
                <Button variant="outline" className="flex-1">
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Message
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Map Preview (Mock) */}
      {currentStatus === 'on_the_way' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="mb-6 rounded-3xl overflow-hidden">
            <div className="h-64 bg-gradient-to-br from-blue-100 to-purple-100 relative flex items-center justify-center">
              <div className="absolute inset-0 opacity-20">
                <svg className="w-full h-full">
                  <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="gray" strokeWidth="1" />
                  </pattern>
                  <rect width="100%" height="100%" fill="url(#grid)" />
                </svg>
              </div>
              <motion.div
                animate={{
                  y: [0, -10, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="relative z-10"
              >
                <Bike className="w-16 h-16 text-orange-500" />
              </motion.div>
              <div className="absolute top-4 left-4 bg-white rounded-full px-4 py-2 shadow-lg">
                <MapPin className="w-5 h-5 text-red-500 inline mr-2" />
                <span className="font-semibold">Live Tracking</span>
              </div>
            </div>
          </Card>
        </motion.div>
      )}

      {/* Order Details */}
      <Card className="rounded-3xl">
        <CardContent className="p-6">
          <h3 className="text-xl font-bold mb-4">Order Details</h3>

          <div className="mb-4">
            <p className="text-sm text-gray-600 mb-1">From</p>
            <p className="font-semibold">{mockOrder.restaurantName}</p>
          </div>

          <div className="mb-4">
            <p className="text-sm text-gray-600 mb-1">Delivering to</p>
            <div className="flex gap-2">
              <MapPin className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" />
              <p className="font-semibold">{mockOrder.address}</p>
            </div>
          </div>

          <div className="border-t pt-4">
            <p className="text-sm text-gray-600 mb-3">Items</p>
            {mockOrder.items.map((item, index) => (
              <div key={index} className="flex justify-between mb-2">
                <span className="text-gray-700">{item.quantity}x {item.name}</span>
                <span className="font-semibold">${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
            <div className="border-t mt-3 pt-3 flex justify-between font-bold text-lg">
              <span>Total</span>
              <span className="text-orange-600">${mockOrder.total.toFixed(2)}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Delivered State */}
      {currentStatus === 'delivered' && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4"
        >
          <Card className="max-w-md w-full rounded-3xl p-8 text-center">
            <div className="w-24 h-24 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-12 h-12 text-white" />
            </div>
            <h2 className="text-3xl font-bold mb-3">Delivered!</h2>
            <p className="text-gray-600 mb-6">
              Your order has been delivered. Enjoy your meal!
            </p>
            <Link to="/profile">
              <Button className="w-full bg-gradient-to-r from-orange-500 to-pink-500">
                View Order History
              </Button>
            </Link>
          </Card>
        </motion.div>
      )}
    </div>
  );
}
