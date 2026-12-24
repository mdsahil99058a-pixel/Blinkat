import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { FaRegCircleUser } from 'react-icons/fa6';
import { BsCart4 } from 'react-icons/bs';
import { useSelector } from 'react-redux';
import { useGlobalContext } from '../provider/GlobalProvider';
import { DisplayPriceInRupees } from '../utils/DisplayPriceInRupees';
import UserMenu from './UserMenu';
import DisplayCartItem from './DisplayCartItem';
import useMobile from '../hooks/useMobile';

const Header = () => {
  const [isMobile] = useMobile();
  const location = useLocation();
  const navigate = useNavigate();
  const user = useSelector((state) => state?.user);
  const cartItem = useSelector((state) => state.cartItem.cart);
  const { totalPrice, totalQty } = useGlobalContext();

  const [openUserMenu, setOpenUserMenu] = useState(false);
  const [openCartSection, setOpenCartSection] = useState(false);
  const [deliveryAddress, setDeliveryAddress] = useState('Bidupur, 844503');
  const [searchText, setSearchText] = useState('');

  const isSearchPage = location.pathname === '/search';

  const handleCloseUserMenu = () => setOpenUserMenu(false);

  const redirectToLoginPage = () => {
    navigate('/login');
  };

  const handleMobileUser = () => {
    if (!user._id) {
      navigate('/login');
      return;
    }
    navigate('/user');
  };

  const handleLocationChange = () => {
    const newAddr = window.prompt(
      'Enter your delivery address & PIN code:',
      deliveryAddress
    );
    if (newAddr && newAddr.trim() !== '') {
      setDeliveryAddress(newAddr.trim());
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchText.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchText.trim())}`);
    } else {
      navigate('/search');
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#dc2626] text-white shadow-md">
      <div className="container mx-auto max-w-[480px] lg:max-w-7xl px-3 pt-2 pb-3">
        {/* Top Row: Working Hour, Store Name, Delivery Time, Location & Profile */}
        <div className="flex items-start justify-between gap-2 mb-2.5">
          <div className="flex flex-col">
            <div className="inline-flex items-center gap-1.5 bg-black/25 px-2 py-0.5 rounded-full text-[10px] font-medium w-fit mb-1">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 inline-block"></span>
              <span>Working Hour -- 6 AM - 9 PM Daily</span>
            </div>

            <Link to="/" className="text-xl font-extrabold tracking-tight leading-tight text-white">
              My Store
            </Link>

            <div className="flex items-center gap-1 text-xs font-bold text-[#facc15] mt-0.5">
              <span>🛵</span>
              <span>Delivery in 10-15 mins</span>
            </div>

            <button
              type="button"
              onClick={handleLocationChange}
              className="flex items-center gap-1 text-[11px] text-gray-100 hover:underline mt-0.5 text-left"
            >
              <span>Set your address ({deliveryAddress})</span>
              <span className="text-[10px] font-bold">v</span>
            </button>
          </div>

          {/* Right Side: Profile & Desktop Cart */}
          <div className="flex items-center gap-3 mt-1">
            {/* Mobile Profile Icon */}
            <button
              type="button"
              onClick={handleMobileUser}
              className="lg:hidden w-9 h-9 rounded-full bg-white/20 border border-white/50 flex items-center justify-center text-white"
              aria-label="Profile"
            >
              <FaRegCircleUser size={20} />
            </button>

            {/* Desktop Login / Account */}
            <div className="hidden lg:flex items-center gap-6">
              {user?._id ? (
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setOpenUserMenu((prev) => !prev)}
                    className="flex items-center gap-1.5 font-semibold text-sm bg-white/15 px-3 py-1.5 rounded-lg"
                  >
                    <span>Account</span>
                    <span className="text-xs">v</span>
                  </button>
                  {openUserMenu && (
                    <div className="absolute right-0 top-12 z-50">
                      <div className="bg-white text-neutral-800 rounded p-4 min-w-52 shadow-lg">
                        <UserMenu close={handleCloseUserMenu} />
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <button
                  type="button"
                  onClick={redirectToLoginPage}
                  className="text-sm font-bold px-3 py-1.5 bg-white text-[#dc2626] rounded-lg"
                >
                  Login
                </button>
              )}

              <button
                type="button"
                onClick={() => setOpenCartSection(true)}
                className="flex items-center gap-2 bg-[#16a34a] hover:bg-green-700 px-3 py-2 rounded-lg text-white text-sm font-semibold"
              >
                <BsCart4 size={22} />
                <div>
                  {cartItem[0] ? (
                    <div className="text-left leading-tight">
                      <p className="text-xs">{totalQty} Items</p>
                      <p className="text-xs font-bold">{DisplayPriceInRupees(totalPrice)}</p>
                    </div>
                  ) : (
                    <span>My Cart</span>
                  )}
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Search Bar */}
        {!isSearchPage && (
          <form onSubmit={handleSearch} className="w-full">
            <div className="flex items-center bg-white rounded-xl px-3 py-2 shadow-sm gap-2">
              <svg
                className="w-4 h-4 text-gray-500 shrink-0"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <input
                type="text"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                onFocus={() => navigate('/search')}
                placeholder="Search for items..."
                className="w-full text-sm text-gray-800 placeholder-gray-400 outline-none bg-transparent"
              />
              <svg
                className="w-4 h-4 text-[#16a34a] shrink-0"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                viewBox="0 0 24 24"
              >
                <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
                <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                <line x1="12" y1="19" x2="12" y2="23" />
                <line x1="8" y1="23" x2="16" y2="23" />
              </svg>
            </div>
          </form>
        )}
      </div>

      {openCartSection && (
        <DisplayCartItem close={() => setOpenCartSection(false)} />
      )}
    </header>
  );
};

export default Header;