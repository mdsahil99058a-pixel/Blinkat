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
  { name: 'Aashirvaad Atta', off: '₹125 OFF', icon: '🌾' },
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

const Home = () => {
  const [activeCat, setActiveCat] = useState('All');
  const loadingCategory = useSelector((state) => state.product.loadingCategory);
  const categoryData = useSelector((state) => state.product.allCategory);
  const subCategoryData = useSelector((state) => state.product.allSubCategory);
  const navigate = useNavigate();

  const handleRedirectProductListpage = (id, cat) => {
    const subcategory = subCategoryData.find((sub) => {
      return sub.category.some((c) => c._id === id);
    });
    if (!subcategory) return;
    const url = `/${valideURLConvert(cat)}-${id}/${valideURLConvert(subcategory.name)}-${subcategory._id}`;
    navigate(url);
  };

  return (
    <section className="bg-[#f5f5f5] min-h-screen pb-20">
      {/* Horizontal Category Strip (Red Header Extension) */}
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
        {/* Special Offer Section */}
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

        {/* Sub-Category Grid 1: Aata, Rice & Dal (4-Column) */}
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

        {/* Sub-Category Grid 2: Beauty & Hygiene (4-Column) */}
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

        {/* Live MongoDB Categories (if added via Admin Panel) */}
        {!loadingCategory && categoryData.length > 0 && (
          <div className="bg-white rounded-xl p-3 border border-gray-200">
            <h2 className="text-[15px] font-bold text-gray-900 mb-2.5">Shop by Store Categories</h2>
            <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-2">
              {categoryData.map((cat) => (
                <div
                  key={cat._id}
                  onClick={() => handleRedirectProductListpage(cat._id, cat.name)}
                  className="flex flex-col items-center gap-1 cursor-pointer"
                >
                  <div className="w-full aspect-square bg-[#f5f5f5] rounded-lg p-1 flex items-center justify-center overflow-hidden">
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

        {/* Live Database Products */}
        {categoryData?.map((c) => (
          <CategoryWiseProductDisplay key={c?._id} id={c?._id} name={c?.name} />
        ))}

        {/* Footer Text */}
        <div className="text-center py-4 text-xs font-semibold text-gray-500">
          Buy Online At Best Price ❤️
        </div>
      </div>
    </section>
  );
};

export default Home;