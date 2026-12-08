import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "./ui/dialog";
import { Button } from "./ui/button";
import { Label } from "./ui/label";
import { Checkbox } from "./ui/checkbox";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Textarea } from "./ui/textarea";
import { MenuItem } from "../data/mockData";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { formatPrice } from "../lib/formatPrice";

interface ItemCustomizationModalProps {
  item: MenuItem | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAddToCart: (item: MenuItem, customizations: any, quantity: number) => void;
}

const sizeOptions = [
  { id: 'small', label: 'Small', price: 0 },
  { id: 'medium', label: 'Medium', price: 2 },
  { id: 'large', label: 'Large', price: 4 },
];

const extraOptions = [
  { id: 'extra-cheese', label: 'Extra Cheese', price: 1.5 },
  { id: 'bacon', label: 'Bacon', price: 2 },
  { id: 'avocado', label: 'Avocado', price: 1.5 },
  { id: 'extra-sauce', label: 'Extra Sauce', price: 0.5 },
];

export function ItemCustomizationModal({ item, open, onOpenChange, onAddToCart }: ItemCustomizationModalProps) {
  const [quantity, setQuantity] = useState(1);
  const [size, setSize] = useState('medium');
  const [extras, setExtras] = useState<string[]>([]);
  const [notes, setNotes] = useState('');

  if (!item) return null;

  const handleReset = () => {
    setQuantity(1);
    setSize('medium');
    setExtras([]);
    setNotes('');
  };

  const handleClose = () => {
    handleReset();
    onOpenChange(false);
  };

  const handleAddToCart = () => {
    const customizations = {
      size,
      extras,
      notes: notes || undefined,
    };
    onAddToCart(item, customizations, quantity);
    handleClose();
  };

  const sizePrice = sizeOptions.find(s => s.id === size)?.price || 0;
  const extrasPrice = extras.reduce((sum, extraId) => {
    const extra = extraOptions.find(e => e.id === extraId);
    return sum + (extra?.price || 0);
  }, 0);

  const totalPrice = (item.price + sizePrice + extrasPrice) * quantity;

  const toggleExtra = (extraId: string) => {
    setExtras(prev =>
      prev.includes(extraId)
        ? prev.filter(id => id !== extraId)
        : [...prev, extraId]
    );
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[500px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">{item.name}</DialogTitle>
          <DialogDescription>{item.description}</DialogDescription>
        </DialogHeader>

        <div className="space-y-6 my-4">
          {/* Item Image */}
          <ImageWithFallback
            src={item.image}
            alt={item.name}
            className="w-full h-48 object-cover rounded-xl bg-orange-100 dark:bg-zinc-800"
          />

          {/* Size Selection */}
          <div>
            <Label className="text-base font-semibold mb-3 block">Size</Label>
            <RadioGroup value={size} onValueChange={setSize}>
              {sizeOptions.map((option) => (
                <div key={option.id} className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50 cursor-pointer">
                  <div className="flex items-center space-x-3">
                    <RadioGroupItem value={option.id} id={option.id} />
                    <Label htmlFor={option.id} className="cursor-pointer">
                      {option.label}
                    </Label>
                  </div>
                  {option.price > 0 && (
                    <span className="text-sm text-gray-600">+{formatPrice(option.price)}</span>
                  )}
                </div>
              ))}
            </RadioGroup>
          </div>

          {/* Extras */}
          <div>
            <Label className="text-base font-semibold mb-3 block">Add Extras</Label>
            <div className="space-y-2">
              {extraOptions.map((option) => (
                <div
                  key={option.id}
                  className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50 cursor-pointer"
                  onClick={() => toggleExtra(option.id)}
                >
                  <div className="flex items-center space-x-3">
                    <Checkbox
                      id={option.id}
                      checked={extras.includes(option.id)}
                      onCheckedChange={() => toggleExtra(option.id)}
                    />
                    <Label htmlFor={option.id} className="cursor-pointer">
                      {option.label}
                    </Label>
                  </div>
                  <span className="text-sm text-gray-600">+{formatPrice(option.price)}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Special Instructions */}
          <div>
            <Label htmlFor="notes" className="text-base font-semibold mb-3 block">
              Special Instructions (Optional)
            </Label>
            <Textarea
              id="notes"
              placeholder="e.g., No onions, extra sauce on the side..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
            />
          </div>

          {/* Quantity Selector */}
          <div>
            <Label className="text-base font-semibold mb-3 block">Quantity</Label>
            <div className="flex items-center gap-4">
              <Button
                variant="outline"
                size="icon"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                disabled={quantity <= 1}
              >
                <Minus className="w-4 h-4" />
              </Button>
              <span className="text-xl font-bold w-12 text-center">{quantity}</span>
              <Button
                variant="outline"
                size="icon"
                onClick={() => setQuantity(quantity + 1)}
              >
                <Plus className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button
            onClick={handleAddToCart}
            className="w-full bg-gradient-to-r from-orange-500 to-pink-500 text-lg h-12"
          >
            Add to Cart · {formatPrice(totalPrice)}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
