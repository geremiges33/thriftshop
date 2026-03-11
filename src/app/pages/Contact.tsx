import { useState } from "react";
import { Mail, Phone, MapPin, Send, Check } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export function Contact() {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    // Reset form after 3 seconds
    setTimeout(() => {
      setFormData({ name: "", email: "", subject: "", message: "" });
      setSubmitted(false);
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-[1200px] mx-auto px-8 py-16 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 mb-4">
            {t.contact.title}
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            {t.contact.subtitle}
          </p>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-8 py-12">
        <div className="grid lg:grid-cols-[1fr_400px] gap-8">
          {/* Contact Form */}
          <div className="bg-white rounded-lg p-8 border border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              {t.contact.sendMessage}
            </h2>

            {submitted ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 rounded-full bg-[#22C55E] flex items-center justify-center mx-auto mb-4">
                  <Check className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {t.contact.successTitle}
                </h3>
                <p className="text-gray-600">
                  {t.contact.successMessage}
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t.contact.name}
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4ECDC4]"
                    placeholder={t.contact.namePlaceholder}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t.contact.email}
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4ECDC4]"
                    placeholder="you@example.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t.contact.subject}
                  </label>
                  <select
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4ECDC4]"
                  >
                    <option value="">{t.contact.selectSubject}</option>
                    <option value="order">{t.contact.orderInquiry}</option>
                    <option value="product">{t.contact.productQuestion}</option>
                    <option value="return">{t.contact.returnExchange}</option>
                    <option value="shipping">{t.contact.shippingQuestion}</option>
                    <option value="other">{t.contact.other}</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t.contact.message}
                  </label>
                  <textarea
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    rows={6}
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4ECDC4] resize-none"
                    placeholder={t.contact.messagePlaceholder}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 py-4 bg-[#0A0A0A] text-white rounded-lg hover:bg-[#FF6B6B] transition-all duration-200 text-sm tracking-widest uppercase font-semibold"
                >
                  <Send className="w-4 h-4" />
                  {t.contact.sendButton}
                </button>
              </form>
            )}
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <div className="bg-white rounded-lg p-6 border border-gray-200">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-[#4ECDC4]/10 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-[#4ECDC4]" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">{t.contact.emailUs}</h3>
                  <p className="text-gray-600 text-sm mb-2">{t.contact.emailDesc}</p>
                  <a
                    href="mailto:support@thrift.com"
                    className="text-[#4ECDC4] hover:underline text-sm"
                  >
                    support@thrift.com
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg p-6 border border-gray-200">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-[#FF6B6B]/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-[#FF6B6B]" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">{t.contact.callUs}</h3>
                  <p className="text-gray-600 text-sm mb-2">{t.contact.phoneDesc}</p>
                  <a
                    href="tel:+1234567890"
                    className="text-[#FF6B6B] hover:underline text-sm"
                  >
                    +1 (234) 567-890
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg p-6 border border-gray-200">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-[#FFE66D]/20 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-[#F59E0B]" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">{t.contact.visitUs}</h3>
                  <p className="text-gray-600 text-sm">
                    {t.contact.addressLine1}<br />
                    {t.contact.addressLine2}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#4ECDC4]/10 to-[#FF6B6B]/10 rounded-lg p-6 border border-gray-200">
              <h3 className="font-bold text-gray-900 mb-2">{t.contact.businessHours}</h3>
              <div className="space-y-1 text-sm text-gray-600">
                <p>{t.contact.mondayFriday}</p>
                <p>{t.contact.saturday}</p>
                <p>{t.contact.sunday}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
