import React, { useState, useMemo } from 'react';
import { PRODUCTS } from '../data/storeData';
import { Star, Home, SlidersHorizontal } from 'lucide-react';

export default function ProductListingView({ activeTab, searchQuery, onProductClick, onQuickAdd }) {
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [priceRange, setPriceRange] = useState({ min: 1, max: 100000 });
  const [localSearch, setLocalSearch] = useState("");
  const [selectedBrands, setSelectedBrands] = useState(["Unionstyle"]);
  const [selectedCategories, setSelectedCategories] = useState([]);


  const filterCategories = [
    "Dress Materials", "Dresses", "Ethnic Wear", "Gown", 
    "Indian & Fusion Wear", "Jackets", "Jeans", "Kids", "Men", "Women", 
    "Kurtis", "Kurta Sets & Suits", "Lehenga", "Skirts", "Leggings", "Tops", "Tshirts"
  ];

  const handleCategoryToggle = (cat) => {
    setSelectedCategories(prev => 
      prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]
    );
  };

  // Filter Logic Based on Navigation Tab, Search, and Checkboxes
  const filteredProducts = useMemo(() => {
    let result = PRODUCTS;

    // 1. Filter by Active Tab
    if (activeTab === "Women" || activeTab === "Men" || activeTab === "Kids") {
      result = result.filter(p => p.category === activeTab);
    } else if (activeTab === "New Arrivals") {
      result = result.filter(p => p.section === "New Arrivals");
    } else if (activeTab === "Best Seller") {
      result = result.filter(p => p.section === "Best Seller");
    } else if (activeTab !== "All Products" && activeTab !== "Home") {
      // PROPER FILTER: Checks the new subCategory array!
      result = result.filter(p => 
        (p.subCategory && p.subCategory.includes(activeTab)) ||
        p.name.toLowerCase().includes(activeTab.toLowerCase())
      );
    }

    // 2. Global Header Search OR Local Sidebar Search
    const searchToApply = searchQuery || localSearch;
    if (searchToApply) {
      result = result.filter(p => p.name.toLowerCase().includes(searchToApply.toLowerCase()));
    }

    // 3. Sidebar Category Checkboxes
    if (selectedCategories.length > 0) {
      result = result.filter(p => 
        selectedCategories.includes(p.category) || 
        (p.subCategory && p.subCategory.some(sub => selectedCategories.includes(sub)))
      );
    }

    // 4. Price Filter
    result = result.filter(p => p.price >= priceRange.min && p.price <= priceRange.max);

    return result;
  }, [activeTab, searchQuery, localSearch, selectedCategories, priceRange]);

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-6 sm:py-8">
      
      {/* Breadcrumbs */}
      <div className="flex items-center gap-2 text-sm text-gray-600 mb-8">
        <Home size={16} /> <span className="mx-1">{'>'}</span> {activeTab === "Home" ? "Product Listing" : activeTab}
      </div>

      {/* Top Bar for Mobile Filters & Results */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4 border-b border-gray-100 pb-4">
        <div className="flex items-center gap-3">
          <button 
            className="md:hidden flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-full text-sm font-semibold"
            onClick={() => setShowMobileFilters(!showMobileFilters)}
          >
            <SlidersHorizontal size={16} /> Filters
          </button>
          <p className="text-gray-500 text-sm">Showing 1-{filteredProducts.length} of {filteredProducts.length} results</p>
        </div>
        
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <label className="text-sm text-gray-600 shrink-0">Sorting</label>
          <select className="border border-gray-200 rounded p-2 text-sm text-gray-700 bg-white w-full sm:w-auto focus:outline-none">
            <option>Sort By Popularity</option>
            <option>Price: Low to High</option>
            <option>Price: High to Low</option>
            <option>Newest Arrivals</option>
          </select>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-8 relative">
        
        {/* Left Sidebar Filters */}
        <div className={`w-full md:w-[280px] shrink-0 bg-white md:block ${showMobileFilters ? 'block' : 'hidden'}`}>
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-lg text-gray-900">Filters</h3>
            <button 
              onClick={() => { setSelectedCategories([]); setPriceRange({min: 1, max: 100000}); setLocalSearch(""); }} 
              className="text-[#a83b5d] text-sm font-semibold hover:underline cursor-pointer"
            >
              Clear All
            </button>
          </div>

          <div className="mb-6">
            <h4 className="font-semibold text-gray-800 mb-3 text-sm">Search Product</h4>
            <input 
              type="text" 
              placeholder="Q Search Products" 
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              className="w-full border border-gray-300 rounded-full px-4 py-2 text-sm focus:outline-none focus:border-[#a83b5d]"
            />
          </div>

          <div className="mb-6">
            <h4 className="font-semibold text-gray-800 mb-3 text-sm">Categories</h4>
            <div className="flex flex-col gap-3 max-h-72 overflow-y-auto pr-2">
              {filterCategories.sort().map(cat => (
                <label key={cat} className="flex items-center gap-3 cursor-pointer group">
                  <input 
                    type="checkbox" 
                    checked={selectedCategories.includes(cat)}
                    onChange={() => handleCategoryToggle(cat)}
                    className="w-4 h-4 rounded border-gray-300 text-[#a83b5d] focus:ring-[#a83b5d] cursor-pointer"
                  />
                  <span className="text-sm text-gray-600 group-hover:text-black">{cat}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="mb-6">
            <h4 className="font-semibold text-gray-800 mb-3 text-sm">Brands</h4>
            <label className="flex items-center gap-3 cursor-pointer group">
              <input 
                type="checkbox" 
                checked={selectedBrands.includes("Unionstyle")}
                onChange={() => setSelectedBrands(["Unionstyle"])}
                className="w-4 h-4 rounded border-gray-300 text-[#a83b5d] focus:ring-[#a83b5d] cursor-pointer"
              />
              <span className="text-sm text-gray-600 group-hover:text-black">Unionstyle</span>
            </label>
          </div>

          <div className="mb-6">
            <h4 className="font-semibold text-gray-800 mb-3 text-sm">Price Range</h4>
            <div className="flex items-center gap-2 mb-4">
              <input 
                type="number" 
                value={priceRange.min} 
                onChange={(e) => setPriceRange({...priceRange, min: Number(e.target.value)})}
                className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none" 
              />
              <input 
                type="number" 
                value={priceRange.max} 
                onChange={(e) => setPriceRange({...priceRange, max: Number(e.target.value)})}
                className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none" 
              />
            </div>
            <button className="w-full bg-gray-900 text-white font-bold text-sm py-3 rounded hover:bg-black transition-colors cursor-pointer">
              Apply Filter
            </button>
          </div>
        </div>

        {/* Right Product Grid */}
        <div className="flex-1">
          {filteredProducts.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center py-20 text-center">
              <h2 className="text-xl font-bold text-gray-800 mb-2">No matching results found.</h2>
              <p className="text-gray-500">Please modify your search criteria and try again.</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
              {filteredProducts.map(prod => (
                <div key={prod.id} className="flex flex-col group bg-white border border-gray-100 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow pb-4">
                  <div onClick={() => onProductClick(prod)} className="relative aspect-[3/4] bg-gray-100 overflow-hidden mb-3 cursor-pointer">
                    <img src={prod.image} alt={prod.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"/>
                    <span className="absolute top-2.5 left-2.5 bg-white/95 text-[#a83b5d] text-[10px] font-bold px-2 py-0.5 rounded shadow-sm">{prod.discount}</span>
                  </div>
                  <div className="px-3 flex flex-col flex-1">
                    <h4 onClick={() => onProductClick(prod)} className="font-semibold text-xs sm:text-sm text-gray-800 line-clamp-2 hover:text-[#a83b5d] cursor-pointer mb-1 leading-snug">{prod.name}</h4>
                    <div className="flex items-center gap-1 my-1.5">
                      {[...Array(5)].map((_, i) => (<Star key={i} size={12} className={i < Math.floor(prod.rating) ? "fill-amber-400 text-amber-400" : "text-gray-300"} />))}
                      <span className="text-xs text-gray-400 ml-1">({prod.reviews})</span>
                    </div>
                    <div className="flex items-baseline gap-2 mb-4 mt-auto">
                      <span className="font-bold text-sm sm:text-base text-gray-900">₹{prod.price}</span>
                      <span className="text-xs text-gray-400 line-through">₹{prod.originalPrice}</span>
                    </div>
                    <button 
                      onClick={() => onQuickAdd(prod)} 
                      className="w-full py-2 bg-[#a83b5d] hover:bg-[#851835] text-white text-[11px] sm:text-xs tracking-wider uppercase font-bold rounded transition-colors cursor-pointer"
                    >
                      Quick Add
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}