import { useState } from "react";
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";

function Contact({ onNavigate }) {
  const brandName = "AURA";

  const atelier = {
    houseName: "AURA Fragrance House",
    location: "Street 15 , Nablus-Palestine",
    phone: "+972 5 6542 8900",
    email: "concierge@aura-perfumes.com",
    weekdaysHours: "Sunday – Thursday: 10:00 AM – 10:00 PM",
    fridayHours: "Friday: 03:30 PM – 09:30 PM",
    slogan: "AURA — A SCENT THAT STAYS WITH YOU",
  };

  const initialForm = {
    fullName: "",
    email: "",
    topic: "Custom Bottle Engraving",
    message: "",
  };

  const [formData, setFormData] = useState(initialForm);
  const [isSubmitted, setIsSubmitted] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    setIsSubmitted(true);
    setFormData(initialForm);
  }

  return (
    <div className="bg-[#F8E5D7] text-[#3D1D24] font-[var(--font-sans-clean)] flex flex-col min-h-screen antialiased">
      <Header brandName={brandName} onNavigate={onNavigate} />

      <main className="flex-grow flex items-center justify-center py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1040px] w-full mx-auto">
          {/* العنوان العلوي */}
          <div className="text-center mb-10">
            <p className="text-[11px] font-bold tracking-[0.22em] text-[#B89549] uppercase mb-2">
              PRIVATE CONCIERGE
            </p>
            <h1 className="font-[var(--font-serif-luxury)] text-[40px] sm:text-[46px] font-bold text-[#3D1D24] leading-tight mb-2.5">
              Contact Us
            </h1>
            <p className="text-[13.5px] text-[#6E5D52] max-w-xl mx-auto">
              Inquiries regarding custom engravings, bespoke gifting, or
              fragrance consultations.
            </p>
          </div>

          {/* البطاقتان المتجاورتان */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {/* البطاقة اليسرى: Send an Inquiry */}
            <section className="bg-[#F4EBE0] rounded-[18px] p-8 sm:p-10 shadow-[0_4px_20px_rgba(61,29,36,0.04)] border border-[#E6D6C1]/60">
              <h2 className="font-[var(--font-serif-luxury)] text-[25px] font-bold text-[#3D1D24] mb-6 tracking-tight">
                Send an Inquiry
              </h2>

              {isSubmitted && (
                <div className="mb-5 p-3.5 rounded-[8px] bg-[#E6D7C5] border border-[#B89549] text-[#3D1D24] text-[12.5px] flex items-center justify-between">
                  <span>
                    Thank you! Your inquiry has been sent to our concierge.
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsSubmitted(false)}
                    className="font-bold text-[#9B7955] hover:text-[#3D1D24] ml-3 cursor-pointer"
                  >
                    ✕
                  </button>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* FULL NAME */}
                <div>
                  <label
                    htmlFor="full-name"
                    className="block text-[10.5px] font-bold tracking-[0.12em] uppercase text-[#3D1D24] mb-2"
                  >
                    FULL NAME
                  </label>
                  <input
                    type="text"
                    id="full-name"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Your full name"
                    required
                    className="w-full bg-[#E6D7C5] border border-[#D4C2AD] rounded-[8px] px-4 py-3 text-[13.5px] text-[#3D1D24] placeholder-[#A69585] focus:outline-none focus:border-[#B89549] transition"
                  />
                </div>

                {/* EMAIL ADDRESS */}
                <div>
                  <label
                    htmlFor="email"
                    className="block text-[10.5px] font-bold tracking-[0.12em] uppercase text-[#3D1D24] mb-2"
                  >
                    EMAIL ADDRESS
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="name@example.com"
                    required
                    className="w-full bg-[#E6D7C5] border border-[#D4C2AD] rounded-[8px] px-4 py-3 text-[13.5px] text-[#3D1D24] placeholder-[#A69585] focus:outline-none focus:border-[#B89549] transition"
                  />
                </div>

                {/* TOPIC */}
                <div>
                  <label
                    htmlFor="topic"
                    className="block text-[10.5px] font-bold tracking-[0.12em] uppercase text-[#3D1D24] mb-2"
                  >
                    TOPIC
                  </label>
                  <div className="relative">
                    <select
                      id="topic"
                      name="topic"
                      value={formData.topic}
                      onChange={handleChange}
                      className="w-full appearance-none bg-[#E6D7C5] border border-[#D4C2AD] rounded-[8px] px-4 py-3 text-[13.5px] text-[#3D1D24] focus:outline-none focus:border-[#B89549] transition cursor-pointer"
                    >
                      <option value="Custom Bottle Engraving">
                        Custom Bottle Engraving
                      </option>
                      <option value="Bespoke Gifting">Bespoke Gifting</option>
                      <option value="Fragrance Consultation">
                        Fragrance Consultation
                      </option>
                      <option value="General Inquiry">General Inquiry</option>
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3.5 text-[#3D1D24]">
                      <svg
                        className="w-3.5 h-3.5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M8 9l4-4 4 4m0 6l-4 4-4-4"
                        />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* MESSAGE */}
                <div>
                  <label
                    htmlFor="message"
                    className="block text-[10.5px] font-bold tracking-[0.12em] uppercase text-[#3D1D24] mb-2"
                  >
                    MESSAGE
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="4"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="How may we assist you?"
                    required
                    className="w-full bg-[#E6D7C5] border border-[#D4C2AD] rounded-[8px] px-4 py-3 text-[13.5px] text-[#3D1D24] placeholder-[#A69585] focus:outline-none focus:border-[#B89549] transition resize-none"
                  ></textarea>
                </div>

                {/* SEND MESSAGE BUTTON */}
                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full bg-[#B89549] hover:bg-[#A6843D] text-[#3D1D24] font-bold text-[11.5px] tracking-[0.15em] uppercase py-3.5 rounded-full transition duration-200 cursor-pointer"
                  >
                    SEND MESSAGE
                  </button>
                </div>
              </form>
            </section>

            {/* البطاقة اليمنى: AURA Fragrance House */}
            <section className="bg-[#3D1D24] text-[#F4EBE0] rounded-[18px] p-8 sm:p-10 shadow-[0_4px_20px_rgba(61,29,36,0.08)] flex flex-col justify-between">
              <div>
                <p className="text-[10.5px] font-bold tracking-[0.2em] text-[#B89549] uppercase mb-2">
                  FLAGSHIP ATELIER
                </p>
                <h2 className="font-[var(--font-serif-luxury)] text-[27px] font-bold text-[#B89549] mb-8 tracking-tight">
                  {atelier.houseName}
                </h2>

                {/* تفاصيل الموقع والتواصل */}
                <div className="space-y-6">
                  {/* Location */}
                  <div className="flex items-start gap-3.5">
                    <div className="text-[#B89549] mt-0.5 shrink-0">
                      <svg
                        className="w-[18px] h-[18px]"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-[12.5px] font-bold text-white leading-snug">
                        Atelier Location
                      </h3>
                      <p className="text-[12.5px] text-[#D8C7B6] mt-0.5">
                        {atelier.location}
                      </p>
                    </div>
                  </div>

                  {/* Client Concierge */}
                  <div className="flex items-start gap-3.5">
                    <div className="text-[#B89549] mt-0.5 shrink-0">
                      <svg
                        className="w-[18px] h-[18px]"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-[12.5px] font-bold text-white leading-snug">
                        Client Concierge
                      </h3>
                      <p className="text-[12.5px] text-[#D8C7B6] mt-0.5">
                        {atelier.phone}
                      </p>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex items-start gap-3.5">
                    <div className="text-[#B89549] mt-0.5 shrink-0">
                      <svg
                        className="w-[18px] h-[18px]"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                        <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-[12.5px] font-bold text-white leading-snug">
                        Email
                      </h3>
                      <p className="text-[12.5px] text-[#D8C7B6] mt-0.5">
                        {atelier.email}
                      </p>
                    </div>
                  </div>

                  {/* Boutique Hours */}
                  <div className="flex items-start gap-3.5">
                    <div className="text-[#B89549] mt-0.5 shrink-0">
                      <svg
                        className="w-[18px] h-[18px]"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-[12.5px] font-bold text-white leading-snug">
                        Boutique Hours
                      </h3>
                      <p className="text-[12.5px] text-[#D8C7B6] mt-0.5">
                        {atelier.weekdaysHours}
                      </p>
                      <p className="text-[12.5px] text-[#D8C7B6] mt-0.5">
                        {atelier.fridayHours}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* أسفل البطاقة اليمنى */}
              <div className="pt-6 mt-12 border-t border-white/10 flex items-center justify-between">
                <span className="text-[10px] tracking-[0.18em] uppercase text-[#A89888]">
                  {atelier.slogan}
                </span>

                <div className="flex items-center gap-3 text-[#B89549]">
                  <a
                    href="#"
                    aria-label="Instagram"
                    className="hover:text-white transition"
                  >
                    <svg
                      className="w-[16px] h-[16px]"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                    </svg>
                  </a>
                  <a
                    href="#"
                    aria-label="Facebook"
                    className="hover:text-white transition"
                  >
                    <svg
                      className="w-[16px] h-[16px]"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 2.04c-5.5 0-10 4.49-10 10.02 0 5 3.66 9.15 8.44 9.9v-7H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.9h-2.33v7a10 10 0 0 0 8.44-9.9c0-5.53-4.5-10.02-10-10.02z" />
                    </svg>
                  </a>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>

      <Footer year={2026} brandName={brandName} />
    </div>
  );
}

export default Contact;