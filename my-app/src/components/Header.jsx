function Header({ brandName = "AURA", onNavigate }) {
  // دالة مساعدة لتسهيل التنقل ومنع تحديث الصفحة الافتراضي
  function handleNav(e, pageName) {
    e.preventDefault();
    if (onNavigate) {
      onNavigate(pageName);
    }
  }

  return (
    <header className="bg-[#F8E5D7] border-b border-[#DED6CA]">
      <nav className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
        {/* اللوجو */}
        <a
          href="#home"
          onClick={(e) => handleNav(e, "home")}
          className="font-['Playfair_Display'] text-3xl font-serif tracking-[0.2em] font-bold text-[#3B0D12] cursor-pointer"
        >
          {brandName}
        </a>

        {/* القائمة الرئيسية */}
        <ul className="hidden md:flex items-center gap-8 text-sm font-medium text-[#3B0D12]">
          <li>
            <a
              href="#home"
              onClick={(e) => handleNav(e, "home")}
              className="hover:text-[#9B7955] transition cursor-pointer"
            >
              Home
            </a>
          </li>
          <li>
            <a
              href="#perfumes"
              onClick={(e) => handleNav(e, "perfumes")}
              className="hover:text-[#9B7955] transition cursor-pointer"
            >
              Perfumes
            </a>
          </li>
          <li>
            <a
              href="#gift-sets"
              onClick={(e) => handleNav(e, "gift-sets")}
              className="hover:text-[#9B7955] transition cursor-pointer"
            >
              Gifts Sets
            </a>
          </li>
          <li>
            <a
              href="#find-your-scent"
              onClick={(e) => handleNav(e, "find-your-scent")}
              className="hover:text-[#9B7955] transition cursor-pointer"
            >
              Find Your Scent
            </a>
          </li>
          <li>
            <a
              href="#contact"
              onClick={(e) => handleNav(e, "contact")}
              className="hover:text-[#B89549] transition cursor-pointer"
            >
              Contact Us
            </a>
          </li>
        </ul>

        {/* الأيقونات + قائمة الموبايل */}
        <div className="flex items-center gap-4">
          <a
            href="#wishlist"
            onClick={(e) => handleNav(e, "wishlist")}
            className="text-3xl text-[#3B0D12] hover:text-[#9B7955] transition cursor-pointer"
            title="Wishlist"
          >
            ♡
          </a>
          <a
            href="#cart"
            onClick={(e) => handleNav(e, "cart")}
            className="text-2xl hover:opacity-80 transition cursor-pointer"
            title="Cart"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="#3B0D12"
            >
              <path d="M18 6h-2c0-2.21-1.79-4-4-4S8 3.79 8 6H6c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm-6-2c1.1 0 2 .9 2 2h-4c0-1.1.9-2 2-2zm0 8c-2.76 0-5-2.24-5-5h2c0 1.66 1.34 3 3 3s3-1.34 3-3h2c0 2.76-2.24 5-5 5z" />
            </svg>
          </a>

          <details className="relative md:hidden">
            <summary className="list-none cursor-pointer text-3xl text-[#3B0D12]">
              ☰
            </summary>
            <ul className="absolute right-0 top-full mt-4 w-56 bg-white shadow-lg border border-[#DED6CA] rounded-lg p-5 space-y-4 z-50 text-sm text-[#3B0D12]">
              <li>
                <a
                  href="#home"
                  onClick={(e) => handleNav(e, "home")}
                  className="block hover:text-[#9B7955] cursor-pointer"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#perfumes"
                  onClick={(e) => handleNav(e, "perfumes")}
                  className="block hover:text-[#9B7955] cursor-pointer"
                >
                  Perfumes
                </a>
              </li>
              <li>
                <a
                  href="#gift-sets"
                  onClick={(e) => handleNav(e, "gift-sets")}
                  className="block hover:text-[#9B7955] cursor-pointer"
                >
                  Gifts Sets
                </a>
              </li>
              <li>
                <a
                  href="#find-your-scent"
                  onClick={(e) => handleNav(e, "find-your-scent")}
                  className="block hover:text-[#9B7955] cursor-pointer"
                >
                  Find Your Scent
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  onClick={(e) => handleNav(e, "contact")}
                  className="block text-[#9B7955] font-semibold cursor-pointer"
                >
                  Contact Us
                </a>
              </li>
            </ul>
          </details>
        </div>
      </nav>
    </header>
  );
}

export default Header;