import { Truck, MapPin, Package, Clock } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export function ShippingInfo() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-[1200px] mx-auto px-8 py-16 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 mb-4">
            {t.shipping.title}
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            {t.shipping.subtitle}
          </p>
        </div>
      </div>

      <div className="max-w-[1000px] mx-auto px-8 py-12">
        {/* Shipping Options */}
        <div className="bg-white rounded-lg p-8 border border-gray-200 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">{t.shipping.options}</h2>
          <div className="space-y-6">
            <div className="flex gap-6 p-6 border border-gray-200 rounded-lg">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 rounded-full bg-[#4ECDC4]/10 flex items-center justify-center">
                  <Truck className="w-6 h-6 text-[#4ECDC4]" />
                </div>
              </div>
              <div className="flex-1">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-bold text-gray-900">{t.shipping.standardTitle}</h3>
                  <span className="font-bold text-[#4ECDC4]">{t.shipping.standardPrice}</span>
                </div>
                <p className="text-gray-600 text-sm mb-2">{t.shipping.standardDesc}</p>
                <p className="text-xs text-gray-500">{t.shipping.standardTime}</p>
              </div>
            </div>

            <div className="flex gap-6 p-6 border border-gray-200 rounded-lg">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 rounded-full bg-[#FF6B6B]/10 flex items-center justify-center">
                  <Package className="w-6 h-6 text-[#FF6B6B]" />
                </div>
              </div>
              <div className="flex-1">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-bold text-gray-900">{t.shipping.expressTitle}</h3>
                  <span className="font-bold text-[#FF6B6B]">{t.shipping.expressPrice}</span>
                </div>
                <p className="text-gray-600 text-sm mb-2">{t.shipping.expressDesc}</p>
                <p className="text-xs text-gray-500">{t.shipping.expressTime}</p>
              </div>
            </div>

            <div className="flex gap-6 p-6 border-2 border-[#FFE66D] rounded-lg bg-[#FFE66D]/5">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 rounded-full bg-[#FFE66D]/30 flex items-center justify-center">
                  <Clock className="w-6 h-6 text-[#F59E0B]" />
                </div>
              </div>
              <div className="flex-1">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-bold text-gray-900">{t.shipping.freeTitle}</h3>
                  <span className="font-bold text-[#22C55E]">{t.shipping.freePrice}</span>
                </div>
                <p className="text-gray-600 text-sm mb-2">{t.shipping.freeDesc}</p>
                <p className="text-xs text-gray-500">{t.shipping.freeTime}</p>
              </div>
            </div>
          </div>
        </div>

        {/* International Shipping */}
        <div className="bg-white rounded-lg p-8 border border-gray-200 mb-8">
          <div className="flex items-center gap-3 mb-6">
            <MapPin className="w-6 h-6 text-[#4ECDC4]" />
            <h2 className="text-2xl font-bold text-gray-900">{t.shipping.international}</h2>
          </div>
          <p className="text-gray-600 leading-relaxed mb-4">
            {t.shipping.internationalDesc}
          </p>
          <ul className="space-y-2">
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#4ECDC4] mt-2 flex-shrink-0" />
              <span className="text-gray-600">{t.shipping.intPoint1}</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#4ECDC4] mt-2 flex-shrink-0" />
              <span className="text-gray-600">{t.shipping.intPoint2}</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#4ECDC4] mt-2 flex-shrink-0" />
              <span className="text-gray-600">{t.shipping.intPoint3}</span>
            </li>
          </ul>
        </div>

        {/* Tracking */}
        <div className="bg-white rounded-lg p-8 border border-gray-200 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">{t.shipping.tracking}</h2>
          <p className="text-gray-600 leading-relaxed">
            {t.shipping.trackingDesc}
          </p>
        </div>

        {/* Need Help */}
        <div className="bg-gradient-to-br from-[#4ECDC4]/10 to-[#FF6B6B]/10 rounded-lg p-8 border border-gray-200 text-center">
          <h3 className="text-xl font-bold text-gray-900 mb-2">{t.shipping.questions}</h3>
          <p className="text-gray-600 mb-6">{t.shipping.questionsDesc}</p>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#0A0A0A] text-white rounded-full hover:bg-[#FF6B6B] transition-all duration-200 text-sm tracking-widest uppercase"
          >
            {t.shipping.contactUs}
          </a>
        </div>
      </div>
    </div>
  );
}
