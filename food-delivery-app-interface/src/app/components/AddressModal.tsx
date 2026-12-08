import { useState } from "react";
import { MapPin, Plus, Home, Briefcase, Check, Trash2, Edit, Navigation } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { useAddress } from "../context/AddressContext";
import { toast } from "sonner";

interface AddressModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function AddressModal({ open, onOpenChange }: AddressModalProps) {
  const { addresses, currentAddress, setCurrentAddress, addAddress, deleteAddress, setDefaultAddress } = useAddress();
  const [showAddForm, setShowAddForm] = useState(false);
  const [newAddress, setNewAddress] = useState({
    label: "",
    street: "",
    city: "",
    zipCode: "",
    instructions: "",
  });

  const handleAddAddress = () => {
    if (!newAddress.label || !newAddress.street || !newAddress.city || !newAddress.zipCode) {
      toast.error("Please fill in all required fields");
      return;
    }

    addAddress({
      ...newAddress,
      isDefault: addresses.length === 0,
    });

    setNewAddress({
      label: "",
      street: "",
      city: "",
      zipCode: "",
      instructions: "",
    });
    setShowAddForm(false);
    toast.success("Address added successfully");
  };

  const handleSelectAddress = (addressId: string) => {
    const selected = addresses.find(a => a.id === addressId);
    if (selected) {
      setCurrentAddress(selected);
      toast.success("Delivery address updated");
      onOpenChange(false);
    }
  };

  const handleUseCurrentLocation = () => {
    toast.info("Getting your current location...");
    setTimeout(() => {
      const mockAddress = {
        label: "Current Location",
        street: "742 Evergreen Terrace",
        city: "Springfield, IL",
        zipCode: "62701",
        isDefault: false,
      };
      addAddress(mockAddress);
      toast.success("Location detected!");
    }, 1500);
  };

  const getIcon = (label: string) => {
    switch (label.toLowerCase()) {
      case 'home':
        return Home;
      case 'work':
        return Briefcase;
      default:
        return MapPin;
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">Delivery Address</DialogTitle>
          <DialogDescription>
            Select a delivery address or add a new one
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 mt-4">
          {/* Use Current Location Button */}
          <Button
            variant="outline"
            className="w-full justify-start h-auto p-4 border-2 border-dashed hover:border-orange-300"
            onClick={handleUseCurrentLocation}
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-500 to-pink-500 flex items-center justify-center">
                <Navigation className="w-5 h-5 text-white" />
              </div>
              <div className="text-left">
                <p className="font-semibold">Use Current Location</p>
                <p className="text-sm text-gray-500">Detect my location automatically</p>
              </div>
            </div>
          </Button>

          {/* Saved Addresses */}
          <div className="space-y-3">
            {addresses.map((address) => {
              const Icon = getIcon(address.label);
              const isSelected = currentAddress?.id === address.id;

              return (
                <Card
                  key={address.id}
                  className={`p-4 cursor-pointer transition-all border-2 ${
                    isSelected
                      ? 'border-orange-500 bg-orange-50'
                      : 'border-gray-200 hover:border-orange-300'
                  }`}
                  onClick={() => handleSelectAddress(address.id)}
                >
                  <div className="flex items-start gap-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      isSelected ? 'bg-gradient-to-br from-orange-500 to-pink-500' : 'bg-gray-100'
                    }`}>
                      <Icon className={`w-5 h-5 ${isSelected ? 'text-white' : 'text-gray-600'}`} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="font-semibold">{address.label}</p>
                        {address.isDefault && (
                          <Badge variant="secondary" className="text-xs">Default</Badge>
                        )}
                        {isSelected && (
                          <Check className="w-4 h-4 text-orange-500 ml-auto" />
                        )}
                      </div>
                      <p className="text-sm text-gray-600">{address.street}</p>
                      <p className="text-sm text-gray-600">{address.city} {address.zipCode}</p>
                      {address.instructions && (
                        <p className="text-xs text-gray-500 mt-1">Note: {address.instructions}</p>
                      )}
                      <div className="text-sm text-orange-600 mt-2">
                        ETA: 25-35 min
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={(e) => {
                        e.stopPropagation();
                        if (addresses.length === 1) {
                          toast.error("You must have at least one address");
                          return;
                        }
                        deleteAddress(address.id);
                        toast.success("Address deleted");
                      }}
                    >
                      <Trash2 className="w-4 h-4 text-red-500" />
                    </Button>
                  </div>
                </Card>
              );
            })}
          </div>

          {/* Add New Address Form */}
          {showAddForm ? (
            <Card className="p-4 border-2 border-orange-300">
              <h3 className="font-semibold mb-4">Add New Address</h3>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="label">Address Label *</Label>
                  <Input
                    id="label"
                    placeholder="e.g., Home, Work, Parents"
                    value={newAddress.label}
                    onChange={(e) => setNewAddress({ ...newAddress, label: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="street">Street Address *</Label>
                  <Input
                    id="street"
                    placeholder="123 Main St, Apt 4B"
                    value={newAddress.street}
                    onChange={(e) => setNewAddress({ ...newAddress, street: e.target.value })}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="city">City *</Label>
                    <Input
                      id="city"
                      placeholder="New York, NY"
                      value={newAddress.city}
                      onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="zipCode">Zip Code *</Label>
                    <Input
                      id="zipCode"
                      placeholder="10001"
                      value={newAddress.zipCode}
                      onChange={(e) => setNewAddress({ ...newAddress, zipCode: e.target.value })}
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="instructions">Delivery Instructions (Optional)</Label>
                  <Textarea
                    id="instructions"
                    placeholder="e.g., Ring doorbell twice, Leave at door"
                    value={newAddress.instructions}
                    onChange={(e) => setNewAddress({ ...newAddress, instructions: e.target.value })}
                  />
                </div>
                <div className="flex gap-2">
                  <Button
                    onClick={handleAddAddress}
                    className="flex-1 bg-gradient-to-r from-orange-500 to-pink-500"
                  >
                    Save Address
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => setShowAddForm(false)}
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            </Card>
          ) : (
            <Button
              variant="outline"
              className="w-full border-2 border-dashed hover:border-orange-300"
              onClick={() => setShowAddForm(true)}
            >
              <Plus className="w-4 h-4 mr-2" />
              Add New Address
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
