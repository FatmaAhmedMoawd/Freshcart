import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronRight, 
  ShoppingBag, 
  Clock, 
  Truck, 
  MapPin, 
  ChevronDown, 
  ChevronUp, 
  Package, 
  ArrowLeft,
  CreditCard,
  Phone,
  FileText,
  Receipt,
  Calendar
} from 'lucide-react';

interface OrderItem {
  name: string;
  quantity: number;
  price: number;
  image: string;
}

interface Order {
  id: string;
  date: string;
  status: 'Processing' | 'On the way' | 'Delivered' | 'Cancelled';
  itemCount: number;
  location: string;
  total: number;
  items: OrderItem[];
  address: {
    city: string;
    details: string;
    phone: string;
  };
  summary: {
    subtotal: number;
    shipping: number;
  };
}

const MOCK_ORDERS: Order[] = [];

interface MyOrdersProps {
  onHome: () => void;
  onContinueShopping: () => void;
  onReorder: (items: OrderItem[]) => void;
  orders: Order[];
}

export const MyOrders: React.FC<MyOrdersProps> = ({ onHome, onContinueShopping, onReorder, orders }) => {
  const [expandedItems, setExpandedItems] = useState<string[]>([]);

  // Flatten orders into individual items for a product-centric view
  const allItems = orders.flatMap(order => 
    order.items.map((item, index) => ({
      ...item,
      uniqueId: `${order.id}-${index}`,
      orderId: order.id,
      orderDate: order.date,
      orderStatus: order.status,
      orderLocation: order.location,
      orderAddress: order.address,
      orderSummary: order.summary,
      orderTotal: order.total
    }))
  );

  const toggleItemDetails = (id: string) => {
    setExpandedItems(prev => 
      prev.includes(id) ? prev.filter(itemId => itemId !== id) : [...prev, id]
    );
  };

  const truncateName = (name: string) => {
    const words = name.split(' ');
    if (words.length <= 2) return name;
    return words.slice(0, 2).join(' ') + '...';
  };

  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'Processing': return 'bg-orange-100 text-orange-600 border-transparent';
      case 'On the way': return 'bg-blue-100 text-blue-600 border-transparent';
      case 'Delivered': return 'bg-emerald-100 text-emerald-600 border-transparent';
      default: return 'bg-gray-100 text-gray-600 border-transparent';
    }
  };

  const getStatusIcon = (status: Order['status']) => {
    switch (status) {
      case 'Processing': return <Clock size={14} />;
      case 'On the way': return <Truck size={14} />;
      case 'Delivered': return <Package size={14} />;
      default: return <Clock size={14} />;
    }
  };

  if (orders.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center p-8 text-center bg-[#f8fafc]">
        <div className="mb-8 flex h-20 w-20 items-center justify-center rounded-full bg-gray-100 text-gray-400">
          <ShoppingBag size={40} />
        </div>
        <h2 className="text-2xl font-bold text-[#2b3445] mb-2">No Orders Found</h2>
        <p className="text-[#7d879c] mb-8 max-w-md">You haven't placed any orders yet. Start shopping to see your items here.</p>
        <button 
          onClick={onContinueShopping}
          className="rounded-full bg-[#10a352] px-10 py-4 font-display text-lg font-bold text-white shadow-lg transition-all hover:scale-[1.05] hover:bg-[#0d8a45]"
        >
          Start Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="bg-[#f8fafc] py-8 md:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <nav className="mb-8 flex items-center gap-2 text-sm text-[#7d879c]">
          <button onClick={onHome} className="hover:text-[#10a352]">Home</button>
          <ChevronRight size={14} />
          <span className="font-medium text-[#2b3445]">My Orders</span>
        </nav>

        {/* Header */}
        <div className="mb-10 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#10a352] text-white shadow-lg shadow-emerald-100">
              <ShoppingBag size={24} />
            </div>
            <div>
              <h1 className="font-display text-3xl font-bold text-[#2b3445]">My Orders</h1>
              <p className="text-[#7d879c]">You have {allItems.length} items in your purchase history</p>
            </div>
          </div>
          <button 
            onClick={onContinueShopping}
            className="flex items-center gap-2 font-bold text-[#10a352] transition-colors hover:text-[#0d8a45]"
          >
            <ShoppingBag size={18} />
            Continue Shopping
          </button>
        </div>

        {/* Items List */}
        <div className="space-y-6">
          {allItems.map((item) => (
            <motion.div 
              key={item.uniqueId}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="overflow-hidden rounded-[32px] border border-gray-100 bg-white shadow-sm transition-all hover:shadow-md"
            >
              <div className="p-6 md:p-8">
                <div className="flex flex-col lg:flex-row gap-8">
                  {/* Product Image */}
                  <div className="h-40 w-40 shrink-0 self-center lg:self-start overflow-hidden rounded-3xl bg-[#f8fafc] border border-gray-100 p-4">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="h-full w-full object-contain"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  {/* Product & Order Info */}
                  <div className="flex-1 space-y-6">
                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                      <div className="space-y-3">
                        <div className="flex items-center gap-2">
                          <div className={`flex items-center gap-1.5 rounded-md px-2 py-0.5 text-xs font-bold ${getStatusColor(item.orderStatus)}`}>
                            {getStatusIcon(item.orderStatus)}
                            {item.orderStatus}
                          </div>
                        </div>
                        <div className="text-xl font-bold text-[#2b3445] flex items-center gap-1.5">
                          <span className="text-[#7d879c] font-medium">#</span>
                          {item.orderId}
                        </div>
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-medium text-[#7d879c]">
                          <span className="flex items-center gap-1.5"><Calendar size={14} className="text-gray-400" /> {item.orderDate}</span>
                          <span className="flex items-center gap-1.5"><ShoppingBag size={14} className="text-gray-400" /> {item.quantity} item</span>
                          <span className="flex items-center gap-1.5"><MapPin size={14} className="text-gray-400" /> {item.orderLocation}</span>
                        </div>
                        <div className="pt-2">
                          <span className="text-2xl font-black text-[#2b3445]">{item.price * item.quantity}</span>
                          <span className="ml-1 text-sm font-bold text-[#7d879c] uppercase">EGP</span>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-4">
                        <div className="hidden md:block p-2 rounded-lg bg-gray-50 text-gray-400">
                          <Receipt size={18} />
                        </div>
                        <button 
                          onClick={() => toggleItemDetails(item.uniqueId)}
                          className={`flex items-center gap-2 rounded-xl px-6 py-2.5 text-sm font-bold transition-all ${
                            expandedItems.includes(item.uniqueId)
                              ? 'bg-[#10a352] text-white shadow-lg shadow-emerald-100'
                              : 'bg-gray-100 text-[#2b3445] hover:bg-gray-200'
                          }`}
                        >
                          {expandedItems.includes(item.uniqueId) ? 'Hide' : 'View Details'}
                          {expandedItems.includes(item.uniqueId) ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                        </button>
                      </div>
                    </div>

                    <AnimatePresence>
                      {expandedItems.includes(item.uniqueId) && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="pt-6 border-t border-gray-100 space-y-8">
                            {/* Order Items Section */}
                            <div className="space-y-4">
                              <div className="flex items-center gap-2">
                                <div className="p-1.5 bg-emerald-50 rounded-lg text-[#10a352]">
                                  <FileText size={16} />
                                </div>
                                <h3 className="text-sm font-bold text-[#2b3445]">Order Items</h3>
                              </div>
                              <div className="rounded-2xl border border-gray-100 bg-white p-4 flex items-center gap-4">
                                <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-[#f8fafc] p-2 border border-gray-50">
                                  <img src={item.image} alt={item.name} className="h-full w-full object-contain" />
                                </div>
                                <div className="flex-1">
                                  <h4 className="font-bold text-[#2b3445] leading-tight">{item.name}</h4>
                                  <p className="text-sm text-[#7d879c] mt-0.5">{item.quantity} × {item.price} EGP</p>
                                </div>
                                <div className="text-right">
                                  <span className="font-bold text-[#2b3445]">{item.price * item.quantity}</span>
                                  <span className="ml-1 text-xs font-bold text-[#7d879c] uppercase">EGP</span>
                                </div>
                              </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                              {/* Delivery Address */}
                              <div className="space-y-4">
                                <div className="flex items-center gap-2">
                                  <div className="p-1.5 bg-blue-50 rounded-lg text-blue-500">
                                    <MapPin size={16} />
                                  </div>
                                  <h3 className="text-sm font-bold text-[#2b3445]">Delivery Address</h3>
                                </div>
                                <div className="rounded-2xl border border-gray-100 bg-white p-6 space-y-3">
                                  <p className="text-lg font-bold text-[#2b3445]">{item.orderAddress.city || item.orderLocation}</p>
                                  <p className="text-sm text-[#7d879c] leading-relaxed">{item.orderAddress.details}</p>
                                  <div className="flex items-center gap-2 text-sm font-bold text-[#7d879c] pt-2">
                                    <Phone size={14} className="text-gray-400" />
                                    {item.orderAddress.phone}
                                  </div>
                                </div>
                              </div>

                              {/* Order Summary */}
                              <div className="space-y-4">
                                <div className="flex items-center gap-2">
                                  <div className="p-1.5 bg-orange-50 rounded-lg text-orange-500">
                                    <Receipt size={16} />
                                  </div>
                                  <h3 className="text-sm font-bold text-[#2b3445]">Order Summary</h3>
                                </div>
                                <div className="rounded-2xl bg-amber-50/60 p-6 space-y-4">
                                  <div className="flex justify-between text-sm">
                                    <span className="text-[#7d879c] font-medium">Subtotal</span>
                                    <span className="font-bold text-[#2b3445]">{item.price * item.quantity} EGP</span>
                                  </div>
                                  <div className="flex justify-between text-sm">
                                    <span className="text-[#7d879c] font-medium">Shipping</span>
                                    <span className="font-bold text-[#10a352]">Free</span>
                                  </div>
                                  <div className="pt-4 border-t border-amber-200/30 flex justify-between items-end">
                                    <span className="font-bold text-[#2b3445]">Total</span>
                                    <div className="text-right">
                                      <span className="text-2xl font-black text-[#2b3445]">{item.price * item.quantity}</span>
                                      <span className="ml-1 text-sm font-bold text-[#2b3445]">EGP</span>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
