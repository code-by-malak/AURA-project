import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const PAGE_TITLES = {
  "/home": "AURA | HOME",
  "/perfumes": "AURA | PERFUMES",
  "/perfume-details": "AURA | PERFUME DETAILS",
  "/gift-sets": "AURA | GIFT SETS",
  "/find-your-scent": "AURA | FIND YOUR SCENT",
  "/wishlist": "AURA | WISHLIST",
  "/cart": "AURA | CART",
  "/checkout": "AURA | CHECKOUT",
  "/contact": "AURA | CONTACT",
};

export function usePageTitle(defaultTitle = "AURA") {
  const location = useLocation();

  useEffect(() => {
    document.title = PAGE_TITLES[location.pathname] || defaultTitle;
  }, [location.pathname, defaultTitle]);
}