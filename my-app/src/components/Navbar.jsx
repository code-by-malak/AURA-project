export default function Navbar() {
    return (
<nav class="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">

            <a href="../jana/index.html"
               class="font-['Playfair_Display'] text-3xl font-serif tracking-[0.2em] font-bold text-[#3B0D12]">
                AURA
            </a>

            <ul class="hidden md:flex items-center gap-8 text-sm font-medium text-[#3B0D12]">
                <li><a href="../jana/index.html" class="hover:text-[#9B7955] transition">Home</a></li>
                <li><a href="../mohammad/perfumes.html" class="hover:text-[#9B7955] transition">Perfumes</a></li>
                <li><a href="../jana/giftSets.html" class="hover:text-[#9B7955] transition">Gifts Sets</a></li>
                <li><a href="../jana/scentQuiz.html" class="hover:text-[#9B7955] transition">Find Your Scent</a></li>
                <li><a href="../malak/contact.html" class="text-[#9B7955] font-semibold">Contact Us</a></li>
            </ul>

            <div class="flex items-center gap-4">
                <a href="../mohammad/wishlist.html" class="text-3xl text-[#3B0D12] hover:text-[#9B7955] transition" title="Wishlist">♡</a>
                <a href="../malak/cart.html" class="text-2xl hover:opacity-80 transition" title="Cart">
                    <svg xmlns="http://w3.org" width="24" height="24" viewBox="0 0 24 24" fill="#3B0D12">
                      <path d="M18 6h-2c0-2.21-1.79-4-4-4S8 3.79 8 6H6c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm-6-2c1.1 0 2 .9 2 2h-4c0-1.1.9-2 2-2zm0 8c-2.76 0-5-2.24-5-5h2c0 1.66 1.34 3 3 3s3-1.34 3-3h2c0 2.76-2.24 5-5 5z"/>
                    </svg>
                </a>

                <details class="relative md:hidden">
                    <summary class="list-none cursor-pointer text-3xl text-[#3B0D12]">☰</summary>
                    <ul class="absolute right-0 top-full mt-4 w-56 bg-white shadow-lg border border-[#DED6CA] rounded-lg p-5 space-y-4 z-50 text-sm text-[#3B0D12]">
                        <li><a href="../jana/index.html" class="block hover:text-[#9B7955]">Home</a></li>
                        <li><a href="../mohammad/perfumes.html" class="block hover:text-[#9B7955]">Perfumes</a></li>
                        <li><a href="../jana/giftSets.html" class="block hover:text-[#9B7955]">Gifts Sets</a></li>
                        <li><a href="../jana/scentQuiz.html" class="block hover:text-[#9B7955]">Find Your Scent</a></li>
                        <li><a href="../malak/contact.html" class="block text-[#9B7955] font-semibold">Contact Us</a></li>
                    </ul>
                </details>
            </div>
        </nav>
    )
} 