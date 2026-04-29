import React, { useState } from 'react';
import { Product } from '../types';
import { MoreHorizontal, Search, Plus, Filter, DollarSign, Package, Store, Trash2 } from 'lucide-react';
import { cn } from '../lib/utils';

const INITIAL_PRODUCTS: Product[] = [
  { id: '1', name: 'Premium Service Charter', price: 499.00, category: 'Services', status: 'active', stock: 999, sales: 124 },
  { id: '2', name: 'Vehicle Cleaning Kit', price: 45.50, category: 'Equipment', status: 'active', stock: 150, sales: 512 },
  { id: '3', name: 'Annual Safety Certification', price: 120.00, category: 'Digital', status: 'draft', stock: 0, sales: 0 },
  { id: '4', name: 'Priority Dispatch Add-on', price: 99.99, category: 'Services', status: 'active', stock: 999, sales: 89 },
  { id: '5', name: 'Legacy Navigation Unit', price: 150.00, category: 'Equipment', status: 'archived', stock: 12, sales: 843 },
];

export function MarketplaceView() {
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [searchTerm, setSearchTerm] = useState('');

  const handleRemoveProduct = (id: string) => {
    setProducts(products.filter(p => p.id !== id));
  };

  const filteredProducts = products.filter(product => 
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    product.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full min-h-[500px]">
      <div className="p-6 border-b border-gray-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-lg font-semibold text-gray-900 tracking-tight">Marketplace</h2>
          <p className="text-sm text-gray-500">Manage products, services, and inventory for your platform.</p>
        </div>
        <div className="flex gap-3 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
            <input 
              type="text" 
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
            />
          </div>
          <button className="flex items-center justify-center p-2 border border-gray-200 text-gray-600 rounded-lg hover:bg-gray-50 transition-colors">
            <Filter className="w-4 h-4" />
          </button>
          <button className="flex items-center justify-center px-4 py-2 bg-black text-white text-sm font-medium rounded-lg hover:bg-gray-800 transition-colors">
            <Plus className="w-4 h-4 mr-2" />
            Add Product
          </button>
        </div>
      </div>

      <div className="overflow-x-auto flex-1">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-gray-200 bg-gray-50/50">
              <th className="py-4 px-6 font-medium text-xs text-gray-500 uppercase tracking-wider">Product / Service</th>
              <th className="py-4 px-6 font-medium text-xs text-gray-500 uppercase tracking-wider">Status</th>
              <th className="py-4 px-6 font-medium text-xs text-gray-500 uppercase tracking-wider hidden sm:table-cell text-right">Price</th>
              <th className="py-4 px-6 font-medium text-xs text-gray-500 uppercase tracking-wider hidden md:table-cell text-right">Inventory / Sales</th>
              <th className="py-4 px-6"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filteredProducts.map((product) => (
              <tr key={product.id} className="hover:bg-gray-50/50 transition-colors group">
                <td className="py-4 px-6">
                  <div className="flex items-center">
                    <div className="w-10 h-10 rounded-xl bg-orange-50 border border-orange-100 flex items-center justify-center flex-shrink-0 text-orange-600">
                      <Store className="w-5 h-5" />
                    </div>
                    <div className="ml-4">
                      <div className="font-medium text-gray-900">{product.name}</div>
                      <div className="flex items-center mt-0.5">
                        <span className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full font-medium">
                          {product.category}
                        </span>
                      </div>
                    </div>
                  </div>
                </td>
                <td className="py-4 px-6">
                  <span className={cn(
                    "inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border",
                    product.status === 'active' && "bg-emerald-50 text-emerald-700 border-emerald-200",
                    product.status === 'draft' && "bg-amber-50 text-amber-700 border-amber-200",
                    product.status === 'archived' && "bg-gray-50 text-gray-600 border-gray-200"
                  )}>
                    <span className={cn(
                      "w-1.5 h-1.5 rounded-full mr-1.5",
                      product.status === 'active' && "bg-emerald-500",
                      product.status === 'draft' && "bg-amber-500",
                      product.status === 'archived' && "bg-gray-400"
                    )}></span>
                    {product.status.charAt(0).toUpperCase() + product.status.slice(1)}
                  </span>
                </td>
                <td className="py-4 px-6 hidden sm:table-cell text-right text-sm font-medium text-gray-900">
                  <div className="flex items-center justify-end">
                    <DollarSign className="w-3.5 h-3.5 text-gray-400 mr-0.5" />
                    {product.price.toFixed(2)}
                  </div>
                </td>
                <td className="py-4 px-6 hidden md:table-cell text-right text-sm text-gray-600">
                  <div className="flex flex-col items-end">
                    <div className="flex items-center font-medium">
                      <Package className="w-3.5 h-3.5 text-gray-400 mr-1.5" />
                      {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock / N/A'}
                    </div>
                    <div className="text-xs text-gray-500 mt-1">
                      {product.sales} total sales
                    </div>
                  </div>
                </td>
                <td className="py-4 px-6 text-right">
                  <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-all">
                    <button 
                      onClick={() => handleRemoveProduct(product.id)}
                      className="p-2 text-red-500 hover:text-red-700 rounded-lg hover:bg-red-50"
                      title="Remove product"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                    <button className="p-2 text-gray-400 hover:text-gray-900 rounded-lg hover:bg-gray-100">
                      <MoreHorizontal className="w-5 h-5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredProducts.length === 0 && (
          <div className="p-12 text-center text-gray-500">
            No products found matching your search.
          </div>
        )}
      </div>
    </div>
  );
}
