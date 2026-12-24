import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { valideURLConvert } from '../utils/valideURLConvert';
import CategoryWiseProductDisplay from '../components/CategoryWiseProductDisplay';

const topCategories = [
  { id: 'All', name: 'All', icon: '🛒' },
  { id: 'Aata, Rice & Dal', name: 'Aata, Rice & Dal', icon: '🌾' },
  { id: 'Beauty & Hygiene', name: 'Beauty & Hygiene', icon: '🧴' },
  { id: 'Masala', name: 'Masala', icon: '🌶️' },
  { id: 'Baby Care', name: 'Baby Care', icon: '🍼' },
  { id: 'Vegetables', name: 'Vegetables', icon: '🥦' },
  { id: 'Dry Fruit & Seeds', name: 'Dry Fruit & Seeds', icon: '🥜' },
  { id: 'Oil & Ghee', name: 'Oil & Ghee', icon: '🫗' },
];

const specialOffers = [
  { name: 'Aashirvaad Atta 5kg', off: '₹125 OFF', icon: '🌾' },
  { name: 'Fortune Oil 5L', off: '₹125 OFF', icon: '🫗' },
  { name: 'Surf Excel 2kg', off: '₹125 OFF', icon: '🧼' },
  { name: 'Basmati Rice 5kg', off: '₹125 OFF', icon: '🍚' },
];

const aataSubCategories = [
  { name: 'Aata', icon: '🌾' },
  { name: 'Rice', icon: '🍚' },
  { name: 'Dal', icon: '🥣' },
  { name: 'Salt & Sugar', icon: '🧂' },
  { name: 'Besan & Sooji', icon: '🌽' },
  { name: 'Achar & Papad', icon: '🫙' },
];

const beautySubCategories = [
  { name: 'Hair Oil', icon: '💧' },
  { name: 'Shampoo', icon: '🧴' },
  { name: 'Bathing Soap', icon: '🧼' },
  { name: 'Oral Care', icon: '🪥' },
  { name: 'Talcum Powder', icon: '✨' },
  { name: 'Face & Skin', icon: '🧖' },
  { name: 'Perfumes', icon: '🌸' },
];

// Demo Products (jab tak Admin Panel se asli products upload na hon)
const demoProducts = [
  { id: 1, title: 'Aashirvaad Shudh Chakki Atta', unit: '5 kg', price: 215, mrp: 260, category: 'Aata, Rice & Dal', img: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=300&h=300&fit=crop' },
  { id: 2, title: 'India Gate Basmati Rice', unit: '1 kg', price: 118, mrp: 150, category: 'Aata, Rice & Dal', img: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=300&h=300&fit=crop' },
  { id: 3, title: 'Fortune Mustard Oil Pouch', unit: '1 L', price: 155, mrp: 185, category: 'Oil & Ghee', img: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=300&h=300&fit=crop' },
  { id: 4, title: 'Tata Sampann Toor Dal', unit: '1 kg', price: 158, mrp: 190, category: 'Aata, Rice & Dal', img: 'https://images.unsplash.com/photo-1585996746349-90729093593d?w=300&h=300&fit=crop' },
  { id: 5, title: 'Fresh Potato / Aloo', unit: '1 kg', price: 24, mrp: 32, category: 'Vegetables', img: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=300&h=300&fit=crop' },
  { id: 6, title: 'Fresh Tomato / Tamatar', unit: '500 g', price: 22, mrp: 30, category: 'Vegetables', img: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=300&h=300&fit=crop' },
];

const Home = () => {
  const [activeCat, setActiveCat] = useState('All');
  const [activeTab, setActiveTab] = useState('home');
  const [demoCartCount, setDemoCartCount] = useState(0);
  const loadingCategory = useSelector((state) => state.product.loadingCategory);
  const categoryData = useSelector((state) => state.product.allCategory);
  const subCategoryData = useSelector((state) => state.product.allSubCategory);
  const navigate = useNavigate();

  const handleRedirectProductListpage = (id, cat) => {
    const subcategory = subCategoryData.find((sub) =>
      sub.category.some((c) => c._id === id)
    );
    if (!subcategory) return;
    const url = `/${valideURLConvert(cat)}-${id}/${valideURLConvert(subcategory.name)}-${subcategory._id}`;
    navigate(url);
  };

  const filteredDemo =
    activeCat === 'All'
      ? demoProducts
      : demoProducts.filter((p) => p.category === activeCat);

  return (
    <section className="bg-[#f5f5f5] min-h-screen pb-24">
      {/* Horizontal Category Strip */}
      <div className="bg-[#dc2626] px-3 pb-3 pt-1 shadow-sm">
        <div className="container mx-auto max-w-[480px] lg:max-w-7xl flex gap-3 overflow-x-auto no-scrollbar">
          {topCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCat(cat.id)}
              className="flex flex-col items-center gap-1 min-w-[60px] shrink-0"
            >
              <div
                className={`w-12 h-12 bg-white rounded-xl flex items-center justify-center text-2xl border-2 transition-all ${
                  activeCat === cat.id
                    ? 'border-[#16a34a] scale-105'
                    : 'border-transparent'
                }`}
              >
                {cat.icon}
              </div>
              <span className="text-[10px] font-semibold text-white text-center leading-tight line-clamp-1 max-w-[64px]">
                {cat.name}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="container mx-auto max-w-[480px] lg:max-w-7xl px-3 py-3 space-y-3.5">
        {/* Special Offer */}
        <div className="bg-white rounded-xl p-3 border border-gray-200">
          <div className="flex justify-center mb-2.5">
            <span className="bg-gradient-to-r from-[#facc15] to-[#f97316] text-gray-900 text-xs font-extrabold px-5 py-1 rounded-full shadow-sm">
              Special Offer
            </span>
          </div>
          <div className="flex gap-2.5 overflow-x-auto no-scrollbar">
            {specialOffers.map((offer, idx) => (
              <div
                key={idx}
                onClick={() => navigate('/search')}
                className="min-w-[116px] bg-amber-50 border border-amber-200 rounded-lg overflow-hidden flex flex-col items-center pb-2 shrink-0 cursor-pointer"
              >
                <div className="w-full bg-[#dc2626] text-white text-[10px] font-bold text-center py-0.5">
                  Flat <span className="text-[#facc15] font-extrabold">{offer.off}</span>
                </div>
                <div className="text-4xl my-2">{offer.icon}</div>
                <p className="text-[11px] font-semibold text-gray-800 text-center px-1">
                  {offer.name}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Sub-Category Grid 1: Aata, Rice & Dal */}
        <div className="bg-white rounded-xl p-3 border border-gray-200">
          <div className="flex items-center justify-between mb-2.5">
            <h2 className="text-[15px] font-bold text-gray-900">Aata, Rice & Dal</h2>
            <span className="text-gray-500 font-bold text-sm">></span>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {aataSubCategories.map((item, idx) => (
              <div
                key={idx}
                onClick={() => navigate('/search')}
                className="flex flex-col items-center gap-1 cursor-pointer"
              >
                <div className="w-full aspect-square bg-[#f5f5f5] border border-gray-200 rounded-lg flex items-center justify-center text-3xl">
                  {item.icon}
                </div>
                <span className="text-[10px] font-semibold text-gray-800 text-center leading-tight">
                  {item.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Sub-Category Grid 2: Beauty & Hygiene */}
        <div className="bg-white rounded-xl p-3 border border-gray-200">
          <div className="flex items-center justify-between mb-2.5">
            <h2 className="text-[15px] font-bold text-gray-900">Beauty & Hygiene</h2>
            <span className="text-gray-500 font-bold text-sm">></span>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {beautySubCategories.map((item, idx) => (
              <div
                key={idx}
                onClick={() => navigate('/search')}
                className="flex flex-col items-center gap-1 cursor-pointer"
              >
                <div className="w-full aspect-square bg-[#f5f5f5] border border-gray-200 rounded-lg flex items-center justify-center text-3xl">
                  {item.icon}
                </div>
                <span className="text-[10px] font-semibold text-gray-800 text-center leading-tight">
                  {item.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* 3-Column Product Listing Grid (Real Photos + ADD Button) */}
        <div className="pt-1">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-[15px] font-bold text-gray-900">
              {activeCat === 'All' ? 'Popular Products' : activeCat}
            </h2>
            <span className="text-xs text-gray-500">{filteredDemo.length} items</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {filteredDemo.map((p) => (
              <div
                key={p.id}
                className="bg-white border border-gray-200 rounded-xl p-1.5 flex flex-col justify-between relative"
              >
                <div className="w-full aspect-square bg-gray-50 rounded-lg overflow-hidden mb-1.5">
                  <img
                    src={p.img}
                    alt={p.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-[11px] font-semibold text-gray-900 leading-tight line-clamp-2 min-h-[28px]">
                    {p.title}
                  </h3>
                  <p className="text-[10px] text-gray-500 mb-1">{p.unit}</p>
                  <div className="flex items-baseline gap-1">
                    <span className="text-xs font-extrabold text-gray-900">₹{p.price}</span>
                    <span className="text-[10px] text-gray-400 line-through">₹{p.mrp}</span>
                  </div>
                  <p className="text-[9px] font-bold text-[#16a34a] mb-1.5">
                    ₹{p.mrp - p.price} OFF on MRP
                  </p>
                  <button
                    type="button"
                    onClick={() => setDemoCartCount((c) => c + 1)}
                    className="w-full py-1 bg-[#dcfce7] text-[#16a34a] border border-[#16a34a] rounded-md text-[11px] font-extrabold active:bg-[#16a34a] active:text-white"
                  >
                    + ADD
                  </button>
                </div>
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={() => {
              setActiveCat('All');
              navigate('/search');
            }}
            className="w-full mt-3 py-2.5 bg-gray-200 text-gray-800 rounded-lg text-xs font-bold"
          >
            See all products >
          </button>
        </div>

        {/* Live MongoDB Categories (jab Admin Panel se add karein) */}
        {!loadingCategory && categoryData.length > 0 && (
          <div className="bg-white rounded-xl p-3 border border-gray-200">
            <h2 className="text-[15px] font-bold text-gray-900 mb-2.5">Store Categories</h2>
            <div className="grid grid-cols-4 md:grid-cols-6 gap-2">
              {categoryData.map((cat) => (
                <div
                  key={cat._id}
                  onClick={() => handleRedirectProductListpage(cat._id, cat.name)}
                  className="flex flex-col items-center gap-1 cursor-pointer"
                >
                  <div className="w-full aspect-square bg-[#f5f5f5] rounded-lg p-1 overflow-hidden">
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <span className="text-[10px] font-semibold text-center text-gray-800 line-clamp-2">
                    {cat.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {categoryData?.map((c) => (
          <CategoryWiseProductDisplay key={c?._id} id={c?._id} name={c?.name} />
        ))}

        <div className="text-center py-3 text-xs font-semibold text-gray-500">
          Buy Online At Best Price ❤️
        </div>
      </div>

      {/* Fixed Bottom Navigation (Screenshot Style: Home, Categories, Order Again, More) */}
      <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[480px] lg:hidden bg-white border-t border-gray-200 h-[62px] flex items-center justify-around z-50 shadow-[0_-2px_10px_rgba(0,0,0,0.06)]">
        {/* 1. Home */}
        <button
          type="button"
          onClick={() => {
            setActiveTab('home');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="relative flex flex-col items-center justify-center w-1/4 h-full gap-0.5"
        >
          {activeTab === 'home' && (
            <span className="absolute top-0 w-10 h-[3px] bg-[#16a34a] rounded-b-full"></span>
          )}
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill={activeTab === 'home' ? '#facc15' : 'none'} stroke={activeTab === 'home' ? '#111827' : '#6b7280'} strokeWidth="1.8">
            <path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1v-9.5z" />
          </svg>
          <span className={`text-[10px] font-bold ${activeTab === 'home' ? 'text-[#16a34a]' : 'text-gray-500'}`}>
            Home
          </span>
        </button>

        {/* 2. Categories */}
        <button
          type="button"
          onClick={() => {
            setActiveTab('categories');
            navigate('/search');
          }}
          className="relative flex flex-col items-center justify-center w-1/4 h-full gap-0.5"
        >
          {activeTab === 'categories' && (
            <span className="absolute top-0 w-10 h-[3px] bg-[#16a34a] rounded-b-full"></span>
          )}
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke={activeTab === 'categories' ? '#16a34a' : '#6b7280'} strokeWidth="2">
            <circle cx="7" cy="7" r="3" />
            <circle cx="17" cy="7" r="3" />
            <circle cx="7" cy="17" r="3" />
            <circle cx="17" cy="17" r="3" />
          </svg>
          <span className={`text-[10px] font-semibold ${activeTab === 'categories' ? 'text-[#16a34a]' : 'text-gray-500'}`}>
            Categories
          </span>
        </button>

        {/* 3. Order Again */}
        <button
          type="button"
          onClick={() => {
            setActiveTab('orders');
            navigate('/dashboard/myorders');
          }}
          className="relative flex flex-col items-center justify-center w-1/4 h-full gap-0.5"
        >
          {activeTab === 'orders' && (
            <span className="absolute top-0 w-10 h-[3px] bg-[#16a34a] rounded-b-full"></span>
          )}
          <div className="relative">
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke={activeTab === 'orders' ? '#16a34a' : '#6b7280'} strokeWidth="2">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            {demoCartCount > 0 && (
              <span className="absolute -top-1.5 -right-2 bg-[#dc2626] text-white text-[9px] font-bold px-1 rounded-full min-w-[14px] h-[14px] flex items-center justify-center">
                {demoCartCount}
              </span>
            )}
          </div>
          <span className={`text-[10px] font-semibold ${activeTab === 'orders' ? 'text-[#16a34a]' : 'text-gray-500'}`}>
            Order Again
          </span>
        </button>

        {/* 4. More */}
        <button
          type="button"
          onClick={() => {
            setActiveTab('more');
            navigate('/user');
          }}
          className="relative flex flex-col items-center justify-center w-1/4 h-full gap-0.5"
        >
          {activeTab === 'more' && (
            <span className="absolute top-0 w-10 h-[3px] bg-[#16a34a] rounded-b-full"></span>
          )}
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill={activeTab === 'more' ? '#16a34a' : '#6b7280'}>
            <circle cx="6" cy="12" r="2" />
            <circle cx="12" cy="12" r="2" />
            <circle cx="18" cy="12" r="2" />
          </svg>
          <span className={`text-[10px] font-semibold ${activeTab === 'more' ? 'text-[#16a34a]' : 'text-gray-500'}`}>
            More
          </span>
        </button>
      </nav>
    </section>
  );
};

export default Home;