import { Package, RefreshCw, Clock, CheckCircle } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export function Returns() {
  const { t } = useLanguage();

  const steps = [
    { icon: Package, title: t.returns.step1Title, desc: t.returns.step1Desc },
    { icon: RefreshCw, title: t.returns.step2Title, desc: t.returns.step2Desc },
    { icon: Clock, title: t.returns.step3Title, desc: t.returns.step3Desc },
    { icon: CheckCircle, title: t.returns.step4Title, desc: t.returns.step4Desc },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-[1200px] mx-auto px-8 py-16 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 mb-4">
            {t.returns.title}
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            {t.returns.subtitle}
          </p>
        </div>
      </div>

      <div className="max-w-[1000px] mx-auto px-8 py-12">
        {/* Policy Highlights */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white rounded-lg p-6 border border-gray-200 text-center">
            <div className="w-16 h-16 rounded-full bg-[#4ECDC4]/10 flex items-center justify-center mx-auto mb-4">
              <Clock className="w-8 h-8 text-[#4ECDC4]" />
            </div>
            <h3 className="font-bold text-gray-900 mb-2">{t.returns.days14}</h3>
            <p className="text-sm text-gray-600">{t.returns.days14Desc}</p>
          </div>

          <div className="bg-white rounded-lg p-6 border border-gray-200 text-center">
            <div className="w-16 h-16 rounded-full bg-[#FF6B6B]/10 flex items-center justify-center mx-auto mb-4">
              <RefreshCw className="w-8 h-8 text-[#FF6B6B]" />
            </div>
            <h3 className="font-bold text-gray-900 mb-2">{t.returns.easyProcess}</h3>
            <p className="text-sm text-gray-600">{t.returns.easyProcessDesc}</p>
          </div>

          <div className="bg-white rounded-lg p-6 border border-gray-200 text-center">
            <div className="w-16 h-16 rounded-full bg-[#FFE66D]/20 flex items-center justify-center mx-auto mb-4">
              <Package className="w-8 h-8 text-[#F59E0B]" />
            </div>
            <h3 className="font-bold text-gray-900 mb-2">{t.returns.freeReturns}</h3>
            <p className="text-sm text-gray-600">{t.returns.freeReturnsDesc}</p>
          </div>
        </div>

        {/* How It Works */}
        <div className="bg-white rounded-lg p-8 border border-gray-200 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">{t.returns.howItWorks}</h2>
          <div className="space-y-8">
            {steps.map((step, index) => (
              <div key={index} className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#4ECDC4] to-[#FF6B6B] flex items-center justify-center">
                    <step.icon className="w-6 h-6 text-white" />
                  </div>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-2">{step.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Return Conditions */}
        <div className="bg-white rounded-lg p-8 border border-gray-200 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">{t.returns.conditions}</h2>
          <ul className="space-y-3">
            <li className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-[#22C55E] flex-shrink-0 mt-0.5" />
              <span className="text-gray-600">{t.returns.condition1}</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-[#22C55E] flex-shrink-0 mt-0.5" />
              <span className="text-gray-600">{t.returns.condition2}</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-[#22C55E] flex-shrink-0 mt-0.5" />
              <span className="text-gray-600">{t.returns.condition3}</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-[#22C55E] flex-shrink-0 mt-0.5" />
              <span className="text-gray-600">{t.returns.condition4}</span>
            </li>
          </ul>
        </div>

        {/* Need Help */}
        <div className="bg-gradient-to-br from-[#4ECDC4]/10 to-[#FF6B6B]/10 rounded-lg p-8 border border-gray-200 text-center">
          <h3 className="text-xl font-bold text-gray-900 mb-2">{t.returns.needHelp}</h3>
          <p className="text-gray-600 mb-6">{t.returns.needHelpDesc}</p>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#0A0A0A] text-white rounded-full hover:bg-[#FF6B6B] transition-all duration-200 text-sm tracking-widest uppercase"
          >
            {t.returns.contactSupport}
          </a>
        </div>
      </div>
    </div>
  );
}
