import { Ruler } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export function SizeGuide() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-[1200px] mx-auto px-8 py-16 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Ruler className="w-10 h-10 text-[#4ECDC4]" />
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 mb-4">
            {t.sizeGuide.title}
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            {t.sizeGuide.subtitle}
          </p>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-8 py-12">
        {/* Women's Sizing */}
        <div className="bg-white rounded-lg p-8 border border-gray-200 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">{t.sizeGuide.womens}</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-gray-200">
                  <th className="text-left py-3 px-4 text-sm font-bold text-gray-900">{t.sizeGuide.size}</th>
                  <th className="text-left py-3 px-4 text-sm font-bold text-gray-900">{t.sizeGuide.bust}</th>
                  <th className="text-left py-3 px-4 text-sm font-bold text-gray-900">{t.sizeGuide.waist}</th>
                  <th className="text-left py-3 px-4 text-sm font-bold text-gray-900">{t.sizeGuide.hips}</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { size: "XS", bust: "30-32", waist: "23-25", hips: "33-35" },
                  { size: "S", bust: "32-34", waist: "25-27", hips: "35-37" },
                  { size: "M", bust: "34-36", waist: "27-29", hips: "37-39" },
                  { size: "L", bust: "36-38", waist: "29-31", hips: "39-41" },
                  { size: "XL", bust: "38-40", waist: "31-33", hips: "41-43" },
                  { size: "XXL", bust: "40-42", waist: "33-35", hips: "43-45" },
                ].map((row) => (
                  <tr key={row.size} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4 font-semibold text-gray-900">{row.size}</td>
                    <td className="py-3 px-4 text-gray-600">{row.bust}"</td>
                    <td className="py-3 px-4 text-gray-600">{row.waist}"</td>
                    <td className="py-3 px-4 text-gray-600">{row.hips}"</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Men's Sizing */}
        <div className="bg-white rounded-lg p-8 border border-gray-200 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">{t.sizeGuide.mens}</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-gray-200">
                  <th className="text-left py-3 px-4 text-sm font-bold text-gray-900">{t.sizeGuide.size}</th>
                  <th className="text-left py-3 px-4 text-sm font-bold text-gray-900">{t.sizeGuide.chest}</th>
                  <th className="text-left py-3 px-4 text-sm font-bold text-gray-900">{t.sizeGuide.waist}</th>
                  <th className="text-left py-3 px-4 text-sm font-bold text-gray-900">{t.sizeGuide.hips}</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { size: "XS", chest: "32-34", waist: "26-28", hips: "33-35" },
                  { size: "S", chest: "34-36", waist: "28-30", hips: "35-37" },
                  { size: "M", chest: "36-38", waist: "30-32", hips: "37-39" },
                  { size: "L", chest: "38-40", waist: "32-34", hips: "39-41" },
                  { size: "XL", chest: "40-42", waist: "34-36", hips: "41-43" },
                  { size: "XXL", chest: "42-44", waist: "36-38", hips: "43-45" },
                ].map((row) => (
                  <tr key={row.size} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4 font-semibold text-gray-900">{row.size}</td>
                    <td className="py-3 px-4 text-gray-600">{row.chest}"</td>
                    <td className="py-3 px-4 text-gray-600">{row.waist}"</td>
                    <td className="py-3 px-4 text-gray-600">{row.hips}"</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* How to Measure */}
        <div className="bg-white rounded-lg p-8 border border-gray-200 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">{t.sizeGuide.howToMeasure}</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-bold text-gray-900 mb-3">{t.sizeGuide.bustChest}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {t.sizeGuide.bustChestDesc}
              </p>
            </div>
            <div>
              <h3 className="font-bold text-gray-900 mb-3">{t.sizeGuide.waist}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {t.sizeGuide.waistDesc}
              </p>
            </div>
            <div>
              <h3 className="font-bold text-gray-900 mb-3">{t.sizeGuide.hips}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {t.sizeGuide.hipsDesc}
              </p>
            </div>
            <div>
              <h3 className="font-bold text-gray-900 mb-3">{t.sizeGuide.inseam}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {t.sizeGuide.inseamDesc}
              </p>
            </div>
          </div>
        </div>

        {/* Tips */}
        <div className="bg-gradient-to-br from-[#4ECDC4]/10 to-[#FF6B6B]/10 rounded-lg p-8 border border-gray-200">
          <h3 className="text-xl font-bold text-gray-900 mb-4">{t.sizeGuide.tips}</h3>
          <ul className="space-y-3">
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#4ECDC4] mt-2 flex-shrink-0" />
              <span className="text-gray-600">{t.sizeGuide.tip1}</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#4ECDC4] mt-2 flex-shrink-0" />
              <span className="text-gray-600">{t.sizeGuide.tip2}</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#4ECDC4] mt-2 flex-shrink-0" />
              <span className="text-gray-600">{t.sizeGuide.tip3}</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
