'use client';

import { useState, useEffect } from 'react';
import { Search, Heart, Bell, TrendingUp, Filter, X } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const mockShoes = [
  {
    id: 1,
    name: 'Nike Air Max 90',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop',
    style: 'Lifestyle',
    releaseDate: '2024-01-15',
    prices: [
      { retailer: 'Nike', price: 129.99, url: 'https://nike.com' },
      { retailer: 'Foot Locker', price: 134.99, url: 'https://footlocker.com' },
      { retailer: 'Amazon', price: 139.99, url: 'https://amazon.com' },
    ],
    sizes: ['7', '8', '9', '10', '11', '12'],
    colors: ['White', 'Black', 'Red'],
    rating: 4.5,
    reviews: 1234,
    priceHistory: [
      { date: 'Jan', price: 139.99 },
      { date: 'Feb', price: 135.99 },
      { date: 'Mar', price: 132.99 },
      { date: 'Apr', price: 129.99 },
    ]
  },
  {
    id: 2,
    name: 'Nike Air Jordan 1',
    image: 'https://images.unsplash.com/photo-1556906781-9a412961c28c?w=400&h=400&fit=crop',
    style: 'Basketball',
    releaseDate: '2024-02-20',
    prices: [
      { retailer: 'Nike', price: 169.99, url: 'https://nike.com' },
      { retailer: 'Foot Locker', price: 169.99, url: 'https://footlocker.com' },
      { retailer: 'Amazon', price: 179.99, url: 'https://amazon.com' },
    ],
    sizes: ['7', '8', '9', '10', '11', '12', '13'],
    colors: ['Black', 'Red', 'White'],
    rating: 4.8,
    reviews: 3456,
    priceHistory: [
      { date: 'Jan', price: 179.99 },
      { date: 'Feb', price: 175.99 },
      { date: 'Mar', price: 172.99 },
      { date: 'Apr', price: 169.99 },
    ]
  },
  {
    id: 3,
    name: 'Nike React Infinity Run',
    image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400&h=400&fit=crop',
    style: 'Running',
    releaseDate: '2024-03-10',
    prices: [
      { retailer: 'Nike', price: 159.99, url: 'https://nike.com' },
      { retailer: 'Foot Locker', price: 164.99, url: 'https://footlocker.com' },
      { retailer: 'Amazon', price: 159.99, url: 'https://amazon.com' },
    ],
    sizes: ['7', '8', '9', '10', '11', '12'],
    colors: ['Blue', 'White', 'Black'],
    rating: 4.6,
    reviews: 892,
    priceHistory: [
      { date: 'Jan', price: 169.99 },
      { date: 'Feb', price: 165.99 },
      { date: 'Mar', price: 162.99 },
      { date: 'Apr', price: 159.99 },
    ]
  },
  {
    id: 4,
    name: 'Nike Dunk Low',
    image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=400&h=400&fit=crop',
    style: 'Lifestyle',
    releaseDate: '2024-01-05',
    prices: [
      { retailer: 'Nike', price: 109.99, url: 'https://nike.com' },
      { retailer: 'Foot Locker', price: 114.99, url: 'https://footlocker.com' },
      { retailer: 'Amazon', price: 119.99, url: 'https://amazon.com' },
    ],
    sizes: ['7', '8', '9', '10', '11', '12'],
    colors: ['White', 'Black', 'Green'],
    rating: 4.7,
    reviews: 2341,
    priceHistory: [
      { date: 'Jan', price: 119.99 },
      { date: 'Feb', price: 115.99 },
      { date: 'Mar', price: 112.99 },
      { date: 'Apr', price: 109.99 },
    ]
  },
  {
    id: 5,
    name: 'Nike Blazer Mid',
    image: 'https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=400&h=400&fit=crop',
    style: 'Lifestyle',
    releaseDate: '2024-02-14',
    prices: [
      { retailer: 'Nike', price: 99.99, url: 'https://nike.com' },
      { retailer: 'Foot Locker', price: 104.99, url: 'https://footlocker.com' },
      { retailer: 'Amazon', price: 109.99, url: 'https://amazon.com' },
    ],
    sizes: ['7', '8', '9', '10', '11', '12'],
    colors: ['White', 'Black', 'Blue'],
    rating: 4.4,
    reviews: 567,
    priceHistory: [
      { date: 'Jan', price: 109.99 },
      { date: 'Feb', price: 105.99 },
      { date: 'Mar', price: 102.99 },
      { date: 'Apr', price: 99.99 },
    ]
  },
  {
    id: 6,
    name: 'Nike Pegasus 40',
    image: 'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=400&h=400&fit=crop',
    style: 'Running',
    releaseDate: '2024-03-25',
    prices: [
      { retailer: 'Nike', price: 139.99, url: 'https://nike.com' },
      { retailer: 'Foot Locker', price: 139.99, url: 'https://footlocker.com' },
      { retailer: 'Amazon', price: 144.99, url: 'https://amazon.com' },
    ],
    sizes: ['7', '8', '9', '10', '11', '12', '13'],
    colors: ['Black', 'White', 'Orange'],
    rating: 4.9,
    reviews: 4567,
    priceHistory: [
      { date: 'Jan', price: 149.99 },
      { date: 'Feb', price: 145.99 },
      { date: 'Mar', price: 142.99 },
      { date: 'Apr', price: 139.99 },
    ]
  },
];

const allSuggestions = [
  'Nike Air Max 90',
  'Nike Air Jordan 1',
  'Nike React Infinity Run',
  'Nike Dunk Low',
  'Nike Blazer Mid',
  'Nike Pegasus 40',
  'Nike Air Force 1',
  'Nike Cortez',
];

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [filteredShoes, setFilteredShoes] = useState(mockShoes);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [priceAlerts, setPriceAlerts] = useState<number[]>([]);
  const [showFilters, setShowFilters] = useState(false);
  const [selectedShoeForChart, setSelectedShoeForChart] = useState<number | null>(null);
  
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [selectedStyle, setSelectedStyle] = useState<string>('');
  const [selectedRetailer, setSelectedRetailer] = useState<string>('');
  const [sortBy, setSortBy] = useState<string>('relevance');

  useEffect(() => {
    let results = mockShoes;

    if (searchQuery) {
      results = results.filter(shoe =>
        shoe.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (selectedSize) {
      results = results.filter(shoe => shoe.sizes.includes(selectedSize));
    }

    if (selectedColor) {
      results = results.filter(shoe => shoe.colors.includes(selectedColor));
    }

    if (selectedStyle) {
      results = results.filter(shoe => shoe.style === selectedStyle);
    }

    if (selectedRetailer) {
      results = results.filter(shoe =>
        shoe.prices.some(p => p.retailer === selectedRetailer)
      );
    }

    if (sortBy === 'price-low') {
      results = [...results].sort((a, b) => 
        Math.min(...a.prices.map(p => p.price)) - Math.min(...b.prices.map(p => p.price))
      );
    } else if (sortBy === 'price-high') {
      results = [...results].sort((a, b) => 
        Math.min(...b.prices.map(p => p.price)) - Math.min(...a.prices.map(p => p.price))
      );
    } else if (sortBy === 'rating') {
      results = [...results].sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'newest') {
      results = [...results].sort((a, b) => 
        new Date(b.releaseDate).getTime() - new Date(a.releaseDate).getTime()
      );
    }

    setFilteredShoes(results);
  }, [searchQuery, selectedSize, selectedColor, selectedStyle, selectedRetailer, sortBy]);

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    if (value.length > 0) {
      const filtered = allSuggestions.filter(s =>
        s.toLowerCase().includes(value.toLowerCase())
      );
      setSuggestions(filtered);
      setShowSuggestions(true);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  };

  const toggleFavorite = (id: number) => {
    setFavorites(prev =>
      prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
    );
  };

  const togglePriceAlert = (id: number) => {
    setPriceAlerts(prev =>
      prev.includes(id) ? prev.filter(p => p !== id) : [...prev, id]
    );
  };

  const clearFilters = () => {
    setSelectedSize('');
    setSelectedColor('');
    setSelectedStyle('');
    setSelectedRetailer('');
    setSortBy('relevance');
  };

  const hasActiveFilters = selectedSize || selectedColor || selectedStyle || selectedRetailer || sortBy !== 'relevance';

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-3xl font-bold text-black">
              Nike <span className="text-[#DA291C]">Price Finder</span>
            </h1>
            <div className="flex gap-4">
              <button
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                aria-label="View favorites"
              >
                <Heart className="w-6 h-6 text-gray-700" />
                {favorites.length > 0 && (
                  <span className="absolute -mt-8 ml-3 bg-[#DA291C] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {favorites.length}
                  </span>
                )}
              </button>
              <button
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                aria-label="View price alerts"
              >
                <Bell className="w-6 h-6 text-gray-700" />
                {priceAlerts.length > 0 && (
                  <span className="absolute -mt-8 ml-3 bg-[#DA291C] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {priceAlerts.length}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Search Bar */}
          <div className="relative">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search for Nike shoes..."
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                onFocus={() => searchQuery && setShowSuggestions(true)}
                className="w-full pl-12 pr-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[#DA291C] focus:outline-none text-gray-900 text-lg"
                aria-label="Search for Nike shoes"
              />
            </div>

            {/* Auto-suggestions */}
            {showSuggestions && suggestions.length > 0 && (
              <div className="absolute w-full mt-2 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
                {suggestions.map((suggestion, index) => (
                  <button
                    key={index}
                    className="w-full text-left px-4 py-3 hover:bg-gray-100 text-gray-900 border-b border-gray-100 last:border-b-0"
                    onClick={() => {
                      setSearchQuery(suggestion);
                      setShowSuggestions(false);
                    }}
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Filter Toggle */}
          <div className="flex items-center justify-between mt-4">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors text-gray-900"
            >
              <Filter className="w-5 h-5" />
              Filters
              {hasActiveFilters && (
                <span className="bg-[#DA291C] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  !
                </span>
              )}
            </button>
            <div className="flex items-center gap-2">
              <label htmlFor="sort" className="text-gray-700 font-medium">Sort by:</label>
              <select
                id="sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:border-[#DA291C] focus:outline-none text-gray-900"
              >
                <option value="relevance">Relevance</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
                <option value="newest">Newest</option>
              </select>
            </div>
          </div>

          {/* Filters Panel */}
          {showFilters && (
            <div className="mt-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-900">Advanced Filters</h3>
                {hasActiveFilters && (
                  <button
                    onClick={clearFilters}
                    className="text-[#DA291C] hover:text-red-700 text-sm font-medium flex items-center gap-1"
                  >
                    <X className="w-4 h-4" />
                    Clear All
                  </button>
                )}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label htmlFor="size" className="block text-sm font-medium text-gray-700 mb-1">
                    Size
                  </label>
                  <select
                    id="size"
                    value={selectedSize}
                    onChange={(e) => setSelectedSize(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:border-[#DA291C] focus:outline-none text-gray-900"
                  >
                    <option value="">All Sizes</option>
                    <option value="7">7</option>
                    <option value="8">8</option>
                    <option value="9">9</option>
                    <option value="10">10</option>
                    <option value="11">11</option>
                    <option value="12">12</option>
                    <option value="13">13</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="color" className="block text-sm font-medium text-gray-700 mb-1">
                    Color
                  </label>
                  <select
                    id="color"
                    value={selectedColor}
                    onChange={(e) => setSelectedColor(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:border-[#DA291C] focus:outline-none text-gray-900"
                  >
                    <option value="">All Colors</option>
                    <option value="White">White</option>
                    <option value="Black">Black</option>
                    <option value="Red">Red</option>
                    <option value="Blue">Blue</option>
                    <option value="Green">Green</option>
                    <option value="Orange">Orange</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="style" className="block text-sm font-medium text-gray-700 mb-1">
                    Style
                  </label>
                  <select
                    id="style"
                    value={selectedStyle}
                    onChange={(e) => setSelectedStyle(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:border-[#DA291C] focus:outline-none text-gray-900"
                  >
                    <option value="">All Styles</option>
                    <option value="Lifestyle">Lifestyle</option>
                    <option value="Running">Running</option>
                    <option value="Basketball">Basketball</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="retailer" className="block text-sm font-medium text-gray-700 mb-1">
                    Retailer
                  </label>
                  <select
                    id="retailer"
                    value={selectedRetailer}
                    onChange={(e) => setSelectedRetailer(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:border-[#DA291C] focus:outline-none text-gray-900"
                  >
                    <option value="">All Retailers</option>
                    <option value="Nike">Nike</option>
                    <option value="Foot Locker">Foot Locker</option>
                    <option value="Amazon">Amazon</option>
                  </select>
                </div>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <p className="text-gray-600">
            Showing <span className="font-semibold text-gray-900">{filteredShoes.length}</span> results
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredShoes.map((shoe) => {
            const lowestPrice = Math.min(...shoe.prices.map(p => p.price));
            const lowestPriceRetailer = shoe.prices.find(p => p.price === lowestPrice);

            return (
              <div
                key={shoe.id}
                className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-xl transition-shadow"
              >
                {/* Image */}
                <div className="relative bg-gray-100 aspect-square">
                  <img
                    src={shoe.image}
                    alt={shoe.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-2 right-2 flex gap-2">
                    <button
                      onClick={() => toggleFavorite(shoe.id)}
                      className={`p-2 rounded-full transition-colors ${
                        favorites.includes(shoe.id)
                          ? 'bg-[#DA291C] text-white'
                          : 'bg-white text-gray-700 hover:bg-gray-100'
                      }`}
                      aria-label={favorites.includes(shoe.id) ? 'Remove from favorites' : 'Add to favorites'}
                    >
                      <Heart className="w-5 h-5" fill={favorites.includes(shoe.id) ? 'currentColor' : 'none'} />
                    </button>
                    <button
                      onClick={() => togglePriceAlert(shoe.id)}
                      className={`p-2 rounded-full transition-colors ${
                        priceAlerts.includes(shoe.id)
                          ? 'bg-[#DA291C] text-white'
                          : 'bg-white text-gray-700 hover:bg-gray-100'
                      }`}
                      aria-label={priceAlerts.includes(shoe.id) ? 'Remove price alert' : 'Set price alert'}
                    >
                      <Bell className="w-5 h-5" fill={priceAlerts.includes(shoe.id) ? 'currentColor' : 'none'} />
                    </button>
                  </div>
                </div>

                {/* Content */}
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">{shoe.name}</h3>
                  <p className="text-sm text-gray-600 mb-2">{shoe.style}</p>

                  {/* Rating */}
                  <div className="flex items-center gap-2 mb-3">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <span
                          key={i}
                          className={`text-lg ${
                            i < Math.floor(shoe.rating) ? 'text-yellow-400' : 'text-gray-300'
                          }`}
                        >
                          ★
                        </span>
                      ))}
                    </div>
                    <span className="text-sm text-gray-600">
                      {shoe.rating} ({shoe.reviews.toLocaleString()} reviews)
                    </span>
                  </div>

                  {/* Lowest Price */}
                  <div className="mb-3 p-3 bg-green-50 border border-green-200 rounded-lg">
                    <p className="text-sm text-green-800 font-medium mb-1">Best Price</p>
                    <div className="flex items-baseline gap-2">
                      <span className="text-2xl font-bold text-green-900">
                        ${lowestPrice.toFixed(2)}
                      </span>
                      <span className="text-sm text-green-700">at {lowestPriceRetailer?.retailer}</span>
                    </div>
                  </div>

                  {/* All Prices */}
                  <div className="space-y-2 mb-3">
                    {shoe.prices.map((price, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between text-sm"
                      >
                        <span className="text-gray-700">{price.retailer}</span>
                        <span className="font-semibold text-gray-900">${price.price.toFixed(2)}</span>
                      </div>
                    ))}
                  </div>

                  {/* Price History Button */}
                  <button
                    onClick={() => setSelectedShoeForChart(selectedShoeForChart === shoe.id ? null : shoe.id)}
                    className="w-full mb-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-900 rounded-lg transition-colors flex items-center justify-center gap-2"
                  >
                    <TrendingUp className="w-4 h-4" />
                    {selectedShoeForChart === shoe.id ? 'Hide' : 'Show'} Price History
                  </button>

                  {/* Price History Chart */}
                  {selectedShoeForChart === shoe.id && (
                    <div className="mb-3 p-3 bg-gray-50 rounded-lg">
                      <ResponsiveContainer width="100%" height={150}>
                        <LineChart data={shoe.priceHistory}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="date" tick={{ fontSize: 12 }} />
                          <YAxis tick={{ fontSize: 12 }} />
                          <Tooltip />
                          <Line type="monotone" dataKey="price" stroke="#DA291C" strokeWidth={2} />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  )}

                  {/* View Deal Button */}
                  <a
                    href={lowestPriceRetailer?.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full px-4 py-3 bg-[#DA291C] hover:bg-red-700 text-white font-semibold rounded-lg transition-colors text-center"
                  >
                    View Deal at {lowestPriceRetailer?.retailer}
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* No Results */}
        {filteredShoes.length === 0 && (
          <div className="text-center py-12">
            <p className="text-xl text-gray-600 mb-4">No shoes found matching your criteria</p>
            <button
              onClick={clearFilters}
              className="px-6 py-3 bg-[#DA291C] hover:bg-red-700 text-white font-semibold rounded-lg transition-colors"
            >
              Clear Filters
            </button>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-gray-100 border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-gray-600">
            <p className="mb-2">
              Nike Price Finder - Compare prices from Nike, Foot Locker, Amazon, and more
            </p>
            <p className="text-sm">
              © 2025 Nike Price Finder. All rights reserved. Not affiliated with Nike, Inc.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
