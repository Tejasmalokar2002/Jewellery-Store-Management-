import { useState, useEffect } from 'react';
import { Eye, Check, Clock, Truck, XCircle, MoreVertical } from 'lucide-react';
import { orderService } from '../../services/apiService';

const OrderManager = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const data = await orderService.getAllOrders();
      setOrders(data || []);
    } catch (error) {
      console.error("Error fetching orders", error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (id, status) => {
    try {
      await orderService.updateOrderStatus(id, status);
      fetchOrders();
      if (selectedOrder && selectedOrder.id === id) {
        setShowModal(false);
      }
    } catch (error) {
      console.error("Error updating status", error);
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'PENDING': return <Clock className="text-yellow-500" size={16} />;
      case 'CONFIRMED': return <Check className="text-blue-500" size={16} />;
      case 'SHIPPED': return <Truck className="text-purple-500" size={16} />;
      case 'DELIVERED': return <Check className="text-green-500" size={16} />;
      case 'CANCELLED': return <XCircle className="text-red-500" size={16} />;
      default: return null;
    }
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-serif font-bold">Order Management</h1>
        <p className="text-gray-500">Process and track customer orders</p>
      </div>

      <div className="bg-white shadow-sm overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Order ID</th>
              <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Date</th>
              <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Customer</th>
              <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Total</th>
              <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-3 text-right text-xs font-bold text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {orders.map((order) => (
              <tr key={order.id}>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  #{order.id}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {new Date().toLocaleDateString()} {/* Placeholder for order date */}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  User #{order.userId}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-900">
                  ${order.totalAmount.toLocaleString()}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center gap-2">
                    {getStatusIcon(order.status)}
                    <span className="text-sm font-medium">{order.status}</span>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <button 
                    onClick={() => { setSelectedOrder(order); setShowModal(true); }}
                    className="text-primary hover:text-primary-dark"
                  >
                    <Eye size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white w-full max-w-lg">
            <div className="p-6 border-b flex justify-between items-center">
              <h2 className="text-xl font-serif font-bold">Order Details #{selectedOrder.id}</h2>
              <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-600">
                <MoreVertical size={24} />
              </button>
            </div>
            <div className="p-6 space-y-6">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-gray-500 uppercase text-xs font-bold">Customer ID</p>
                  <p className="font-medium">{selectedOrder.userId}</p>
                </div>
                <div>
                  <p className="text-gray-500 uppercase text-xs font-bold">Total Amount</p>
                  <p className="font-bold text-primary">${selectedOrder.totalAmount.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-gray-500 uppercase text-xs font-bold">Payment Status</p>
                  <p className="font-medium">{selectedOrder.paymentStatus}</p>
                </div>
                <div>
                  <p className="text-gray-500 uppercase text-xs font-bold">Current Status</p>
                  <p className="font-medium">{selectedOrder.status}</p>
                </div>
              </div>

              <div className="space-y-3">
                <p className="text-gray-500 uppercase text-xs font-bold">Update Order Status</p>
                <div className="grid grid-cols-2 gap-2">
                  {['PENDING', 'CONFIRMED', 'SHIPPED', 'DELIVERED', 'CANCELLED'].map((status) => (
                    <button
                      key={status}
                      onClick={() => handleUpdateStatus(selectedOrder.id, status)}
                      disabled={selectedOrder.status === status}
                      className={`px-4 py-2 text-xs font-bold border transition-all ${
                        selectedOrder.status === status 
                        ? 'bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed'
                        : 'border-secondary text-secondary hover:bg-secondary hover:text-white'
                      }`}
                    >
                      {status}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex justify-end pt-6 border-t">
                <button 
                  onClick={() => setShowModal(false)}
                  className="btn-outline w-full"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrderManager;
