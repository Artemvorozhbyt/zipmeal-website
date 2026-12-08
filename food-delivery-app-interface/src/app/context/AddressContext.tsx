import { createContext, useContext, useState, ReactNode, useEffect } from "react";

export interface Address {
  id: string;
  label: string;
  street: string;
  city: string;
  zipCode: string;
  instructions?: string;
  isDefault: boolean;
}

interface AddressContextType {
  addresses: Address[];
  currentAddress: Address | null;
  addAddress: (address: Omit<Address, 'id'>) => void;
  updateAddress: (id: string, address: Partial<Address>) => void;
  deleteAddress: (id: string) => void;
  setCurrentAddress: (address: Address) => void;
  setDefaultAddress: (id: string) => void;
}

const AddressContext = createContext<AddressContextType | undefined>(undefined);

const defaultAddresses: Address[] = [
  {
    id: '1',
    label: 'Home',
    street: '123 Main St, Apt 4B',
    city: 'New York, NY',
    zipCode: '10001',
    isDefault: true
  },
  {
    id: '2',
    label: 'Work',
    street: '456 Office Plaza, Suite 200',
    city: 'New York, NY',
    zipCode: '10002',
    isDefault: false
  }
];

export function AddressProvider({ children }: { children: ReactNode }) {
  const [addresses, setAddresses] = useState<Address[]>(() => {
    const saved = localStorage.getItem('zipMealAddresses');
    return saved ? JSON.parse(saved) : defaultAddresses;
  });

  const [currentAddress, setCurrentAddress] = useState<Address | null>(() => {
    const saved = localStorage.getItem('zipMealCurrentAddress');
    if (saved) {
      return JSON.parse(saved);
    }
    return addresses.find(a => a.isDefault) || addresses[0] || null;
  });

  useEffect(() => {
    localStorage.setItem('zipMealAddresses', JSON.stringify(addresses));
  }, [addresses]);

  useEffect(() => {
    if (currentAddress) {
      localStorage.setItem('zipMealCurrentAddress', JSON.stringify(currentAddress));
    }
  }, [currentAddress]);

  const addAddress = (address: Omit<Address, 'id'>) => {
    const newAddress: Address = {
      ...address,
      id: Date.now().toString()
    };
    setAddresses(prev => [...prev, newAddress]);
    if (address.isDefault) {
      setDefaultAddress(newAddress.id);
    }
  };

  const updateAddress = (id: string, updates: Partial<Address>) => {
    setAddresses(prev => prev.map(addr =>
      addr.id === id ? { ...addr, ...updates } : addr
    ));
    if (currentAddress?.id === id) {
      setCurrentAddress(prev => prev ? { ...prev, ...updates } : null);
    }
  };

  const deleteAddress = (id: string) => {
    setAddresses(prev => prev.filter(addr => addr.id !== id));
    if (currentAddress?.id === id) {
      const remaining = addresses.filter(a => a.id !== id);
      setCurrentAddress(remaining[0] || null);
    }
  };

  const setDefaultAddress = (id: string) => {
    setAddresses(prev => prev.map(addr => ({
      ...addr,
      isDefault: addr.id === id
    })));
  };

  return (
    <AddressContext.Provider value={{
      addresses,
      currentAddress,
      addAddress,
      updateAddress,
      deleteAddress,
      setCurrentAddress,
      setDefaultAddress
    }}>
      {children}
    </AddressContext.Provider>
  );
}

export function useAddress() {
  const context = useContext(AddressContext);
  if (!context) {
    throw new Error('useAddress must be used within AddressProvider');
  }
  return context;
}
