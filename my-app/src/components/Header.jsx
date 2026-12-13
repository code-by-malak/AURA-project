import { Link } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";
function Header({ brandName = "AURA" }) {
  async function handleLogout() {
        try {
            await signOut(auth);
        } catch (error) {
            console.error("Logout failed:", error);
        }
    }
  return (
    <header className="bg-[#F8E5D7] border-b border-[#DED6CA]">
      <nav className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
        {/* اللوجو */}
        <Link
          to="/home"
          className="font-['Playfair_Display'] text-3xl font-serif tracking-[0.2em] font-bold text-[#3B0D12] cursor-pointer"
        >
          {brandName}
        </Link>

        {/* القائمة الرئيسية */}
        <ul className="hidden md:flex items-center gap-8 text-sm font-medium text-[#3B0D12]">
          <li>
            <Link
              to="/home"
              className="hover:text-[#9B7955] transition cursor-pointer"
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              to="/perfumes"
              className="hover:text-[#9B7955] transition cursor-pointer"
            >
              Perfumes
            </Link>
          </li>
          <li>
            <Link
              to="/gift-sets"
              className="hover:text-[#9B7955] transition cursor-pointer"
            >
              Gifts Sets
            </Link>
          </li>
          <li>
            <Link
              to="/find-your-scent"
              className="hover:text-[#9B7955] transition cursor-pointer"
            >
              Find Your Scent
            </Link>
          </li>
          <li>
            <Link
              to="/contact"
              className="hover:text-[#B89549] transition cursor-pointer"
            >
              Contact Us
            </Link>
          </li>
        </ul>

        {/* الأيقونات + قائمة الموبايل */}
        <div className="flex items-center gap-4">
          <Link
            to="/wishlist"
            className="text-3xl text-[#3B0D12] hover:text-[#9B7955] transition cursor-pointer"
            title="Wishlist"
          >
            ♡
          </Link>
          <Link
            to="/cart"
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
          </Link>
<button
    onClick={handleLogout}
    className="text-sm hover:text-[#9A6B53] transition"
>
    Logout
</button>
          <details className="relative md:hidden">
            <summary className="list-none cursor-pointer text-3xl text-[#3B0D12]">
              ☰
            </summary>
            <ul className="absolute right-0 top-full mt-4 w-56 bg-white shadow-lg border border-[#DED6CA] rounded-lg p-5 space-y-4 z-50 text-sm text-[#3B0D12]">
              <li>
                <Link
                  to="/home"
                  className="block hover:text-[#9B7955] cursor-pointer"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/perfumes"
                  className="block hover:text-[#9B7955] cursor-pointer"
                >
                  Perfumes
                </Link>
              </li>
              <li>
                <Link
                  to="/gift-sets"
                  className="block hover:text-[#9B7955] cursor-pointer"
                >
                  Gifts Sets
                </Link>
              </li>
              <li>
                <Link
                  to="/find-your-scent"
                  className="block hover:text-[#9B7955] cursor-pointer"
                >
                  Find Your Scent
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="block text-[#9B7955] font-semibold cursor-pointer"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </details>
        </div>
      </nav>
    </header>
  );
}

export default Header;
