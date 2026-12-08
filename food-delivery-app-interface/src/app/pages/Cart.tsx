import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { Trash2, Plus, Minus, ShoppingBag, ArrowLeft, MapPin, CreditCard, Wallet, DollarSign, Tag, Check } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Separator } from "../components/ui/separator";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "../components/ui/radio-group";
import { useCart } from "../context/CartContext";
import { useAddress } from "../context/AddressContext";
import { useNotifications } from "../context/NotificationsContext";
import { AddressModal } from "../components/AddressModal";
import { toast } from "sonner";
import confetti from "canvas-confetti";
import { motion, AnimatePresence } from "motion/react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { formatPrice } from "../lib/formatPrice";

type CheckoutStep = 'cart' | 'address' | 'payment' | 'review';

const paymentMethods = [
  { id: 'card', label: 'Credit/Debit Card', icon: CreditCard },
  { id: 'apple-pay', label: 'Apple Pay', icon: Wallet },
  { id: 'google-pay', label: 'Google Pay', icon: Wallet },
  { id: 'cash', label: 'Cash on Delivery', icon: DollarSign },
];

const tipOptions = [
  { id: '0', label: 'No Tip', amount: 0 },
  { id: '10', label: '10%', percentage: 10 },
  { id: '15', label: '15%', percentage: 15 },
  { id: '20', label: '20%', percentage: 20 },
  { id: 'custom', label: 'Custom', amount: 0 },
];

export function Cart() {
  const { items, removeItem, updateQuantity, clearCart, totalPrice } = useCart();
  const { currentAddress } = useAddress();
  const { addNotification } = useNotifications();
  const navigate = useNavigate();

  const [step, setStep] = useState<CheckoutStep>('cart');
  const [showAddressModal, setShowAddressModal] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [promoCode, setPromoCode] = useState('');
  const [promoDiscount, setPromoDiscount] = useState(0);
  const [selectedTip, setSelectedTip] = useState('10');
  const [customTip, setCustomTip] = useState('');
  const [orderNotes, setOrderNotes] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);

  const subtotal = totalPrice;
  const deliveryFee = items.length > 0 ? 7.99 : 0;
  const tax = subtotal * 0.08;

  const tipAmount = selectedTip === 'custom'
    ? parseFloat(customTip) || 0
    : tipOptions.find(t => t.id === selectedTip)?.percentage
    ? (subtotal * (tipOptions.find(t => t.id === selectedTip)!.percentage! / 100))
    : 0;

  const total = subtotal + deliveryFee + tax + tipAmount - promoDiscount;

  const handleApplyPromo = () => {
    if (promoCode.toUpperCase() === 'WELCOME20') {
      const discount = subtotal * 0.2;
      setPromoDiscount(discount);
      toast.success(`Promo code applied! You saved ${formatPrice(discount)}`);
    } else if (promoCode.toUpperCase() === 'WEEKEND20') {
      const discount = subtotal * 0.2;
      setPromoDiscount(discount);
      toast.success(`Promo code applied! You saved ${formatPrice(discount)}`);
    } else {
      toast.error('Invalid promo code');
    }
  };

  const handlePlaceOrder = () => {
    if (items.length === 0) {
      toast.error("Your cart is empty!");
      return;
    }

    setShowSuccess(true);

    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });

    const orderId = `ORD-${Date.now()}`;

    addNotification({
      type: 'order',
      title: 'Order Confirmed!',
      message: `Your order #${orderId} has been placed successfully`,
    });

    setTimeout(() => {
      clearCart();
      navigate(`/order/${orderId}`);
    }, 3000);
  };

  const canProceed = () => {
    switch (step) {
      case 'cart':
        return items.length > 0;
      case 'address':
        return !!currentAddress;
      case 'payment':
        return !!paymentMethod;
      case 'review':
        return true;
      default:
        return false;
    }
  };

  const nextStep = () => {
    if (step === 'cart') setStep('address');
    else if (step === 'address') setStep('payment');
    else if (step === 'payment') setStep('review');
  };

  const prevStep = () => {
    if (step === 'review') setStep('payment');
    else if (step === 'payment') setStep('address');
    else if (step === 'address') setStep('cart');
  };

  const stepNumber = { cart: 1, address: 2, payment: 3, review: 4 }[step];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-32">
      <Link to="/">
        <Button variant="ghost" size="sm" className="mb-6">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Continue Shopping
        </Button>
      </Link>

      <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-orange-600 to-pink-600 bg-clip-text text-transparent">
        {step === 'cart' ? 'Shopping Cart' : 'Checkout'}
      </h1>

      {/* Progress Steps */}
      {step !== 'cart' && (
        <div className="flex items-center gap-2 mb-8">
          {['Address', 'Payment', 'Review'].map((label, index) => {
            const stepNum = index + 2;
            const isActive = stepNumber === stepNum;
            const isCompleted = stepNumber > stepNum;

            return (
              <div key={label} className="flex items-center flex-1">
                <div className="flex items-center gap-2 flex-1">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold ${
                      isCompleted
                        ? 'bg-green-500 text-white'
                        : isActive
                        ? 'bg-gradient-to-r from-orange-500 to-pink-500 text-white'
                        : 'bg-gray-200 text-gray-500'
                    }`}
                  >
                    {isCompleted ? <Check className="w-5 h-5" /> : stepNum}
                  </div>
                  <span className={`text-sm font-medium ${isActive ? 'text-orange-600' : 'text-gray-500'}`}>
                    {label}
                  </span>
                </div>
                {index < 2 && (
                  <div className={`h-0.5 flex-1 ${isCompleted ? 'bg-green-500' : 'bg-gray-200'}`} />
                )}
              </div>
            );
          })}
        </div>
      )}

      {items.length === 0 && !showSuccess ? (
        <Card className="p-12 text-center rounded-2xl">
          <ShoppingBag className="w-24 h-24 mx-auto mb-4 text-gray-300" />
          <h2 className="text-2xl font-bold text-gray-700 mb-2">Your cart is empty</h2>
          <p className="text-gray-500 mb-6">Add some delicious items to get started!</p>
          <Link to="/">
            <Button className="bg-gradient-to-r from-orange-500 to-pink-500">
              Browse Restaurants
            </Button>
          </Link>
        </Card>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            <AnimatePresence mode="wait">
              {/* Cart Items */}
              {step === 'cart' && (
                <motion.div
                  key="cart"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="space-y-4"
                >
                  {items.map((item) => (
                    <Card key={item.id} className="overflow-hidden rounded-2xl border-2 hover:border-orange-300 transition-all">
                      <CardContent className="p-4">
                        <div className="flex gap-4">
                          <ImageWithFallback
                            src={item.image}
                            alt={item.name}
                            loading="eager"
                            className="w-24 h-24 object-cover rounded-xl bg-orange-100 dark:bg-zinc-800"
                          />
                          <div className="flex-1">
                            <div className="flex justify-between items-start mb-2">
                              <div>
                                <h3 className="font-bold text-lg text-gray-800">{item.name}</h3>
                                <p className="text-sm text-gray-600">{item.description}</p>
                                {item.customizations && (
                                  <div className="text-xs text-gray-500 mt-1">
                                    {item.customizations.size && `Size: ${item.customizations.size}, `}
                                    {item.customizations.extras && item.customizations.extras.length > 0 &&
                                      `Extras: ${item.customizations.extras.join(', ')}`}
                                  </div>
                                )}
                              </div>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => removeItem(item.id)}
                                className="text-red-500 hover:text-red-700 hover:bg-red-50"
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                            <div className="flex items-center justify-between mt-4">
                              <div className="flex items-center gap-3 bg-gray-100 rounded-full px-2 py-1">
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                  className="h-8 w-8 rounded-full p-0 hover:bg-orange-200"
                                >
                                  <Minus className="w-4 h-4" />
                                </Button>
                                <span className="font-semibold w-8 text-center">{item.quantity}</span>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                  className="h-8 w-8 rounded-full p-0 hover:bg-orange-200"
                                >
                                  <Plus className="w-4 h-4" />
                                </Button>
                              </div>
                              <span className="text-xl font-bold text-orange-600">
                                {formatPrice(item.price * item.quantity)}
                              </span>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </motion.div>
              )}

              {/* Address Selection */}
              {step === 'address' && (
                <motion.div
                  key="address"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                >
                  <Card className="p-6 rounded-2xl">
                    <h2 className="text-2xl font-bold mb-4">Delivery Address</h2>
                    {currentAddress ? (
                      <div className="p-4 border-2 border-orange-300 rounded-xl bg-orange-50 mb-4">
                        <div className="flex items-start gap-3">
                          <MapPin className="w-5 h-5 text-orange-600 mt-1" />
                          <div className="flex-1">
                            <p className="font-semibold text-lg">{currentAddress.label}</p>
                            <p className="text-gray-700">{currentAddress.street}</p>
                            <p className="text-gray-700">{currentAddress.city} {currentAddress.zipCode}</p>
                            <div className="mt-2 text-sm text-orange-600">
                              Estimated delivery: 25-35 min
                            </div>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <p className="text-gray-600 mb-4">No address selected</p>
                    )}
                    <Button
                      variant="outline"
                      onClick={() => setShowAddressModal(true)}
                      className="w-full border-2 border-dashed hover:border-orange-300"
                    >
                      {currentAddress ? 'Change Address' : 'Select Delivery Address'}
                    </Button>
                  </Card>
                </motion.div>
              )}

              {/* Payment Method */}
              {step === 'payment' && (
                <motion.div
                  key="payment"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="space-y-6"
                >
                  <Card className="p-6 rounded-2xl">
                    <h2 className="text-2xl font-bold mb-4">Payment Method</h2>
                    <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
                      <div className="space-y-3">
                        {paymentMethods.map((method) => {
                          const Icon = method.icon;
                          return (
                            <div
                              key={method.id}
                              className={`p-4 border-2 rounded-xl cursor-pointer transition-all ${
                                paymentMethod === method.id
                                  ? 'border-orange-500 bg-orange-50'
                                  : 'border-gray-200 hover:border-orange-300'
                              }`}
                              onClick={() => setPaymentMethod(method.id)}
                            >
                              <div className="flex items-center gap-3">
                                <RadioGroupItem value={method.id} id={method.id} />
                                <Icon className="w-5 h-5 text-gray-600" />
                                <Label htmlFor={method.id} className="cursor-pointer flex-1">
                                  {method.label}
                                </Label>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </RadioGroup>
                  </Card>

                  <Card className="p-6 rounded-2xl">
                    <h2 className="text-2xl font-bold mb-4">Tip for Courier</h2>
                    <div className="grid grid-cols-5 gap-2 mb-4">
                      {tipOptions.map((option) => (
                        <Button
                          key={option.id}
                          variant={selectedTip === option.id ? "default" : "outline"}
                          onClick={() => setSelectedTip(option.id)}
                          className={selectedTip === option.id ? "bg-gradient-to-r from-orange-500 to-pink-500" : ""}
                        >
                          {option.label}
                        </Button>
                      ))}
                    </div>
                    {selectedTip === 'custom' && (
                      <Input
                        type="number"
                        placeholder="Enter tip amount"
                        value={customTip}
                        onChange={(e) => setCustomTip(e.target.value)}
                        className="mb-2"
                      />
                    )}
                    <p className="text-sm text-gray-600">
                      Tip amount: {formatPrice(tipAmount)}
                    </p>
                  </Card>
                </motion.div>
              )}

              {/* Review Order */}
              {step === 'review' && (
                <motion.div
                  key="review"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="space-y-6"
                >
                  <Card className="p-6 rounded-2xl">
                    <h2 className="text-2xl font-bold mb-4">Order Notes (Optional)</h2>
                    <Textarea
                      placeholder="Any special instructions for the restaurant or courier?"
                      value={orderNotes}
                      onChange={(e) => setOrderNotes(e.target.value)}
                      rows={4}
                    />
                  </Card>

                  <Card className="p-6 rounded-2xl">
                    <h2 className="text-2xl font-bold mb-4">Order Summary</h2>
                    <div className="space-y-4">
                      {items.map((item) => (
                        <div key={item.id} className="flex justify-between text-sm">
                          <span>{item.quantity}x {item.name}</span>
                          <span className="font-semibold">{formatPrice(item.price * item.quantity)}</span>
                        </div>
                      ))}
                    </div>
                  </Card>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24 rounded-2xl border-2 border-orange-200">
              <CardHeader>
                <CardTitle className="text-2xl">Order Total</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Promo Code */}
                <div>
                  <Label className="mb-2 block">Promo Code</Label>
                  <div className="flex gap-2">
                    <Input
                      placeholder="Enter code"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      className="flex-1"
                    />
                    <Button
                      variant="outline"
                      onClick={handleApplyPromo}
                      disabled={!promoCode}
                    >
                      <Tag className="w-4 h-4" />
                    </Button>
                  </div>
                  {promoDiscount > 0 && (
                    <p className="text-sm text-green-600 mt-1">
                      Code applied! −{formatPrice(promoDiscount)}
                    </p>
                  )}
                </div>

                <Separator />

                <div className="flex justify-between text-gray-700">
                  <span>Subtotal</span>
                  <span className="font-semibold">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-gray-700">
                  <span>Delivery Fee</span>
                  <span className="font-semibold">{formatPrice(deliveryFee)}</span>
                </div>
                <div className="flex justify-between text-gray-700">
                  <span>Tax (8%)</span>
                  <span className="font-semibold">{formatPrice(tax)}</span>
                </div>
                {tipAmount > 0 && (
                  <div className="flex justify-between text-gray-700">
                    <span>Courier Tip</span>
                    <span className="font-semibold">{formatPrice(tipAmount)}</span>
                  </div>
                )}
                {promoDiscount > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>Discount</span>
                    <span className="font-semibold">−{formatPrice(promoDiscount)}</span>
                  </div>
                )}
                <Separator />
                <div className="flex justify-between text-xl font-bold text-gray-900">
                  <span>Total</span>
                  <span className="text-orange-600">{formatPrice(total)}</span>
                </div>

                {step === 'review' ? (
                  <Button
                    className="w-full h-14 text-lg bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 rounded-xl"
                    onClick={handlePlaceOrder}
                  >
                    Place Order
                  </Button>
                ) : step !== 'cart' ? (
                  <div className="space-y-2">
                    <Button
                      className="w-full h-12 bg-gradient-to-r from-orange-500 to-pink-500"
                      onClick={nextStep}
                      disabled={!canProceed()}
                    >
                      Continue
                    </Button>
                    <Button
                      variant="outline"
                      className="w-full"
                      onClick={prevStep}
                    >
                      Back
                    </Button>
                  </div>
                ) : (
                  <Button
                    className="w-full h-14 text-lg bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 rounded-xl"
                    onClick={nextStep}
                    disabled={!canProceed()}
                  >
                    Proceed to Checkout
                  </Button>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      {/* Success Modal */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4"
          >
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              className="bg-white rounded-3xl p-8 max-w-md text-center"
            >
              <div className="w-24 h-24 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <Check className="w-12 h-12 text-white" />
              </div>
              <h2 className="text-3xl font-bold mb-3 text-gray-800">Order Placed!</h2>
              <p className="text-gray-600 mb-2">Your order has been confirmed</p>
              <p className="text-sm text-gray-500">Redirecting to order tracking...</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AddressModal open={showAddressModal} onOpenChange={setShowAddressModal} />
    </div>
  );
}
