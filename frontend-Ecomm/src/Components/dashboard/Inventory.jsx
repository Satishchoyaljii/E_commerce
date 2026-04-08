import React from "react";
import { FaSearch, FaFilter, FaChevronDown, FaUpload, FaDownload } from "react-icons/fa";

export default function InventoryTracking() {
  return (
    <div className="w-full p-6 bg-gray-100 min-h-screen">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Inventory Tracking</h1>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 bg-gray-200 px-4 py-2 rounded-lg shadow hover:bg-gray-300 transition">
            <FaUpload /> Import
          </button>
          <button className="flex items-center gap-2 bg-gray-200 px-4 py-2 rounded-lg shadow hover:bg-gray-300 transition">
            <FaDownload /> Export
          </button>
        </div>
      </div>

      {/* Inventory Overview Cards */}
      <div className="grid grid-cols-3 gap-6 mb-8">
        <div className="bg-green-100 p-5 rounded-xl shadow">
          <h2 className="text-green-700 text-sm font-semibold">In Stock</h2>
          <p className="text-3xl font-bold text-green-900">450</p>
          <p className="text-gray-600 text-sm">Total units available</p>
        </div>

        <div className="bg-yellow-100 p-5 rounded-xl shadow">
          <h2 className="text-yellow-700 text-sm font-semibold">Low Stock</h2>
          <p className="text-3xl font-bold text-yellow-900">19</p>
          <p className="text-gray-600 text-sm">Products needing attention</p>
        </div>

        <div className="bg-red-100 p-5 rounded-xl shadow">
          <h2 className="text-red-700 text-sm font-semibold">Out of Stock</h2>
          <p className="text-3xl font-bold text-red-900">8</p>
          <p className="text-gray-600 text-sm">Products unavailable</p>
        </div>
      </div>

      {/* Filters Section */}
      <div className="bg-white p-4 rounded-xl shadow mb-6 flex items-center gap-4">
        <div className="flex items-center gap-2 flex-1 bg-gray-100 px-3 py-2 rounded-lg">
          <FaSearch className="text-gray-500" />
          <input
            type="text"
            placeholder="Search by product name or SKU..."
            className="bg-transparent w-full focus:outline-none"
          />
        </div>

        <button className="flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-lg">
          <FaFilter /> Filter by status <FaChevronDown />
        </button>

        <button className="flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-lg">
          All Categories <FaChevronDown />
        </button>

        <button className="flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-lg">
          All Subcategories <FaChevronDown />
        </button>
      </div>

      {/* Product Table */}
      <div className="bg-white rounded-xl shadow overflow-hidden">
        <table className="w-full border-collapse">
          <thead className="bg-gray-200 text-gray-700 text-sm">
            <tr>
              <th className="py-3 px-4 text-left">PRODUCT</th>
              <th className="py-3 px-4 text-left">SKU</th>
              <th className="py-3 px-4 text-left">CATEGORY</th>
              <th className="py-3 px-4 text-left">CURRENT STOCK</th>
              <th className="py-3 px-4 text-left">STATUS</th>
              <th className="py-3 px-4 text-left">ACTIONS</th>
            </tr>
          </thead>

          <tbody>
            {/* Row 1 */}
            <tr className="border-b">
              <td className="py-4 px-4 flex items-center gap-3">
                <div className="w-12 h-12 bg-gray-300 rounded-lg"></div>
                <div>
                  <p className="font-semibold">Galaxy S23</p>
                  <p className="text-xs text-gray-500">Color: Black, Storage: 128GB</p>
                </div>
              </td>
              <td className="px-4">S23-BLK-128</td>
              <td className="px-4">Electronics › Mobiles</td>
              <td className="px-4">150</td>
              <td className="px-4"><span className="text-green-700 bg-green-100 px-3 py-1 rounded-full text-sm">In Stock</span></td>
              <td className="px-4 text-blue-600 cursor-pointer">Update</td>
            </tr>

            {/* Row 2 */}
            <tr className="border-b">
              <td className="py-4 px-4 flex items-center gap-3">
                <div className="w-12 h-12 bg-gray-300 rounded-lg"></div>
                <div>
                  <p className="font-semibold">Men's Cotton T-Shirt</p>
                  <p className="text-xs text-gray-500">Color: Blue, Size: M</p>
                </div>
              </td>
              <td className="px-4">TS-BLU-M</td>
              <td className="px-4">Clothing › T-Shirts</td>
              <td className="px-4">8</td>
              <td className="px-4"><span className="text-yellow-700 bg-yellow-100 px-3 py-1 rounded-full text-sm">Low Stock</span></td>
              <td className="px-4 text-blue-600 cursor-pointer">Update</td>
            </tr>

            {/* Row 3 */}
            <tr className="border-b">
              <td className="py-4 px-4 flex items-center gap-3">
                <div className="w-12 h-12 bg-gray-300 rounded-lg"></div>
                <div>
                  <p className="font-semibold">Usha Ceiling Fan</p>
                  <p className="text-xs text-gray-500">Color: White, Sweep: 1200mm</p>
                </div>
              </td>
              <td className="px-4">UFN-WHT-1200</td>
              <td className="px-4">Home Appliances › Fans</td>
              <td className="px-4">0</td>
              <td className="px-4"><span className="text-red-700 bg-red-100 px-3 py-1 rounded-full text-sm">Out of Stock</span></td>
              <td className="px-4 text-blue-600 cursor-pointer">Update</td>
            </tr>

            {/* Row 4 */}
            <tr>
              <td className="py-4 px-4 flex items-center gap-3">
                <div className="w-12 h-12 bg-gray-300 rounded-lg"></div>
                <div>
                  <p className="font-semibold">Galaxy S23</p>
                  <p className="text-xs text-gray-500">Color: Green, Storage: 256GB</p>
                </div>
              </td>
              <td className="px-4">S23-GRN-256</td>
              <td className="px-4">Electronics › Mobiles</td>
              <td className="px-4">75</td>
              <td className="px-4"><span className="text-green-700 bg-green-100 px-3 py-1 rounded-full text-sm">In Stock</span></td>
              <td className="px-4 text-blue-600 cursor-pointer">Update</td>
            </tr>
          </tbody>
        </table>

        {/* Pagination */}
        <div className="flex justify-between items-center p-4 text-sm text-gray-600">
          <p>Showing 1-10 of 10</p>

          <div className="flex items-center gap-2">
            <button className="px-3 py-1 border rounded">Previous</button>
            <button className="px-3 py-1 bg-primary text-white rounded">1</button>
            <button className="px-3 py-1 border rounded">2</button>
            <button className="px-3 py-1 border rounded">3</button>
            <button className="px-3 py-1 border rounded">Next</button>
          </div>
        </div>
      </div>

      {/* Inventory Trends Chart Placeholder */}
      <div className="bg-white rounded-xl shadow mt-8 p-6 h-64 flex items-center justify-center">
        <p className="text-gray-500">[ Inventory Trend Chart Placeholder ]</p>
      </div>
    </div>
  );
}

