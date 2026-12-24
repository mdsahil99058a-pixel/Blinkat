import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useGlobalContext } from '../provider/GlobalProvider';
import DisplayCartItem from './DisplayCartItem';

const BottomNav = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { totalQty } = useGlobalContext();
  const user = useSelector((state) => state?.user);
  const [openCartSection, setOpenCartSection] = useState(false);

  const path = location.pathname;

  const isHome = path === '/';
  const isCategories = path === '/search';
  const isMore = path === '/user' || path.startsWith('/dashboard');

  const handleMoreClick = () => {
    if (!user?._id) {
      navigate('/login');
      return;
    }
    navigate('/user');
  };

  return (
    <>
      <nav className="fixed bottom-0 left-0 right-0 z-40 lg:hidden bg-white border-t border-gray-200 shadow-[0_-2px_10px_rgba(0,0,0,0.06)]">
        <div className="max-w-md mx-auto h-[62px] flex items-center justify-around">
          {/* 1. Home */}
          <button
            type="button"
            onClick={() => navigate('/')}
            className="relative flex flex-col items-center justify-center w-1/4 h-full gap-0.5 active:scale-95 transition-transform"
          >
            {isHome && (
              <span className="absolute top-0 w-10 h-[3px] bg-green-600 rounded-b-full" />
            )}
            <svg
              className="w-6 h-6"
              viewBox="0 0 24 24"
              fill={isHome ? '#facc15' : 'none'}
              stroke={isHome ? '#111827' : '#6b7280'}
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1v-9.5z" />
            </svg>
            <span
              className={`text-[10px] font-bold ${
                isHome ? 'text-green-600' : 'text-gray-500'
              }`}
            >
              Home
            </span>
          </button>

          {/* 2. Categories */}
          <button
            type="button"
            onClick={() => navigate('/search')}
            className="relative flex flex-col items-center justify-center w-1/4 h-full gap-0.5 active:scale-95 transition-transform"
          >
            {isCategories && (
              <span className="absolute top-0 w-10 h-[3px] bg-green-600 rounded-b-full" />
            )}
            <svg
              className="w-5 h-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke={isCategories ? '#16a34a' : '#6b7280'}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="7" cy="7" r="3" />
              <circle cx="17" cy="7" r="3" />
              <circle cx="7" cy="17" r="3" />
              <circle cx="17" cy="17" r="3" />
            </svg>
            <span
              className={`text-[10px] font-semibold ${
                isCategories ? 'text-green-600' : 'text-gray-500'
              }`}
            >
              Categories
            </span>
          </button>

          {/* 3. Cart (with live badge) */}
          <button
            type="button"
            onClick={() => setOpenCartSection(true)}
            className="relative flex flex-col items-center justify-center w-1/4 h-full gap-0.5 active:scale-95 transition-transform"
          >
            {openCartSection && (
              <span className="absolute top-0 w-10 h-[3px] bg-green-600 rounded-b-full" />
            )}
            <div className="relative">
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke={openCartSection ? '#16a34a' : '#6b7280'}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="9" cy="21" r="1" />
                <circle cx="20" cy="21" r="1" />
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
              </svg>
              {totalQty > 0 && (
                <span className="absolute -top-1.5 -right-2.5 bg-red-600 text-white text-[9px] font-bold min-w-[16px] h-[16px] px-1 rounded-full flex items-center justify-center border border-white">
                  {totalQty}
                </span>
              )}
            </div>
            <span
              className={`text-[10px] font-semibold ${
                openCartSection ? 'text-green-600' : 'text-gray-500'
              }`}
            >
              Cart
            </span>
          </button>

          {/* 4. More */}
          <button
            type="button"
            onClick={handleMoreClick}
            className="relative flex flex-col items-center justify-center w-1/4 h-full gap-0.5 active:scale-95 transition-transform"
          >
            {isMore && (
              <span className="absolute top-0 w-10 h-[3px] bg-green-600 rounded-b-full" />
            )}
            <svg
              className="w-6 h-6"
              viewBox="0 0 24 24"
              fill={isMore ? '#16a34a' : '#6b7280'}
            >
              <circle cx="6" cy="12" r="2" />
              <circle cx="12" cy="12" r="2" />
              <circle cx="18" cy="12" r="2" />
            </svg>
            <span
              className={`text-[10px] font-semibold ${
                isMore ? 'text-green-600' : 'text-gray-500'
              }`}
            >
              More
            </span>
          </button>
        </div>
      </nav>

      {/* Cart Drawer */}
      {openCartSection && (
        <DisplayCartItem close={() => setOpenCartSection(false)} />
      )}
    </>
  );
};

export default BottomNav;