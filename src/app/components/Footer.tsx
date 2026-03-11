import { Heart, Facebook, Instagram, Twitter } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export function Footer() {
  const { t } = useLanguage();
  const f = t.footer;

  return (
    <footer className="bg-gradient-to-br from-[#FF6B6B] via-[#4ECDC4] to-[#A8DADC] text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <h3 className="mb-4">{f.aboutTitle}</h3>
            <p className="text-white/90 text-sm leading-relaxed">{f.aboutText}</p>
          </div>

          {/* Shop */}
          <div>
            <h3 className="mb-4">{f.shop}</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="/shop" className="hover:underline">{f.allItems}</a></li>
              <li><a href="/shop/clothing" className="hover:underline">{f.vintageClothing}</a></li>
              <li><a href="/shop/accessories" className="hover:underline">{f.accessoriesF}</a></li>
              <li><a href="/shop/furniture" className="hover:underline">{f.furniture}</a></li>
              <li><a href="/shop/decor" className="hover:underline">{f.homeDecor}</a></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="mb-4">{f.customerService}</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="/shipping" className="hover:underline">{f.shippingInfo}</a></li>
              <li><a href="/returns" className="hover:underline">{f.returns}</a></li>
              <li><a href="/faq" className="hover:underline">{f.faq}</a></li>
              <li><a href="/contact" className="hover:underline">{f.contactUs}</a></li>
              <li><a href="/size-guide" className="hover:underline">{f.sizeGuide}</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="mb-4">{f.stayConnected}</h3>
            <p className="text-white/90 text-sm mb-4">{f.subscribeText}</p>
            <div className="flex space-x-3 mb-4">
              <a href="#" className="hover:scale-110 transition-transform"><Facebook className="w-6 h-6" /></a>
              <a href="#" className="hover:scale-110 transition-transform"><Instagram className="w-6 h-6" /></a>
              <a href="#" className="hover:scale-110 transition-transform"><Twitter className="w-6 h-6" /></a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 mt-8 pt-8 text-center text-sm">
          <p className="flex items-center justify-center space-x-1">
            <span>{f.madeWith}</span>
            <Heart className="w-4 h-4 fill-white" />
            <span>{f.forSustainable}</span>
          </p>
          <p className="mt-2 text-white/70">{f.copyright}</p>
        </div>
      </div>
    </footer>
  );
}