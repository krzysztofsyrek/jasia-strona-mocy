"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Youtube,
  Instagram,
  Send,
  MessageCircle,
  User,
  FileText,
  CheckCircle,
  AlertCircle,
  Rocket,
} from "lucide-react";

const contactMethods = [
  {
    icon: Youtube,
    label: "YouTube",
    value: "@JasiaStronaMocy",
    href: "https://youtube.com",
    color: "from-red-500 to-red-600",
    description: "Komentarze pod filmami – odpowiadam na każdy!",
  },
  {
    icon: Instagram,
    label: "Instagram",
    value: "@jas_moc",
    href: "https://instagram.com",
    color: "from-pink-500 to-purple-600",
    description: "Zdjęcia z życia i zajawki nowych filmów",
  },
  {
    icon: Mail,
    label: "Email",
    value: "jas@jasiastrona.pl",
    href: "mailto:jas@jasiastrona.pl",
    color: "from-primary-600 to-primary-700",
    description: "Dla rodziców, współpracy i zamówień specjalnych",
  },
];

const faqItems = [
  {
    q: "Jak długo czeka się na zamówienie?",
    a: "Każdy produkt jest robiony na zamówienie lub wysyłany z gotowych zapasów. Czas realizacji to 3-7 dni roboczych.",
  },
  {
    q: "Czy możesz zrobić coś specjalnego (zamówienie indywidualne)?",
    a: "Tak! Napisz mi mailowo co chcesz i spróbujemy to zrobić. Mam jednak ograniczony czas, więc kolejka może być długa.",
  },
  {
    q: "Czy moje dane są bezpieczne?",
    a: "Oczywiście! Dane z formularza trafiają tylko do mnie (i do rodziców). Nie udostępniam ich nikomu.",
  },
  {
    q: "Czy jesteś dostępny do współpracy?",
    a: "Tak, ale wszystkie sprawy biznesowe prowadzą moi rodzice. Napisz na email i odezwiemy się w ciągu tygodnia.",
  },
];

type FormStatus = "idle" | "submitting" | "success" | "error";

export default function KontaktPage() {
  const [formStatus, setFormStatus] = useState<FormStatus>("idle");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus("submitting");
    // Simulate form submission
    await new Promise((r) => setTimeout(r, 1500));
    setFormStatus("success");
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="relative bg-gradient-to-br from-primary-900 via-primary-800 to-purple-800 text-white py-20 px-4 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          {Array.from({ length: 12 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full bg-white"
              style={{
                width: `${25 + (i % 4) * 12}px`,
                height: `${25 + (i % 4) * 12}px`,
                left: `${(i * 9) % 95}%`,
                top: `${(i * 12 + 5) % 90}%`,
              }}
              animate={{ opacity: [0.1, 0.5, 0.1] }}
              transition={{ duration: 2.5 + i, repeat: Infinity }}
            />
          ))}
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur rounded-full px-4 py-2 mb-6">
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span className="text-sm font-bold">Napisz do mnie!</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-black mb-4">
              Kontakt 💌
            </h1>
            <p className="text-white/85 text-lg font-semibold max-w-xl mx-auto">
              Masz pytanie? Chcesz zamówić coś specjalnego? Napisz do mnie!
              Staram się odpowiadać w ciągu kilku dni.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact methods */}
      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="grid sm:grid-cols-3 gap-6 mb-16">
            {contactMethods.map((method, i) => {
              const Icon = method.icon;
              return (
                <motion.a
                  key={method.label}
                  href={method.href}
                  target={method.href.startsWith("http") ? "_blank" : undefined}
                  rel={method.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="group block bg-white rounded-3xl shadow-card border border-purple-100 overflow-hidden card-hover"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ y: -6 }}
                >
                  <div
                    className={`h-20 bg-gradient-to-br ${method.color} flex items-center justify-center`}
                  >
                    <Icon className="w-10 h-10 text-white" aria-hidden="true" />
                  </div>
                  <div className="p-5">
                    <h3 className="font-extrabold text-gray-900 mb-1">
                      {method.label}
                    </h3>
                    <p className="text-primary-600 font-bold text-sm mb-2">
                      {method.value}
                    </p>
                    <p className="text-gray-500 text-xs font-medium leading-relaxed">
                      {method.description}
                    </p>
                  </div>
                </motion.a>
              );
            })}
          </div>

          {/* Form + FAQ grid */}
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-2xl font-black text-gray-900 mb-2">
                Wyślij wiadomość ✉️
              </h2>
              <p className="text-gray-500 font-semibold text-sm mb-6">
                Wszystkie wiadomości czytam osobiście (z pomocą rodziców).
              </p>

              {formStatus === "success" ? (
                <motion.div
                  className="bg-green-50 border border-green-200 rounded-3xl p-8 text-center"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                >
                  <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" aria-hidden="true" />
                  <h3 className="text-xl font-extrabold text-green-800 mb-2">
                    Wysłano! 🎉
                  </h3>
                  <p className="text-green-700 font-semibold mb-6">
                    Dzięki za wiadomość! Odezwę się najszybciej jak mogę.
                  </p>
                  <button
                    onClick={() => setFormStatus("idle")}
                    className="btn-primary"
                  >
                    Wyślij kolejną wiadomość
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Name */}
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-extrabold text-gray-700 mb-1.5"
                    >
                      Twoje imię *
                    </label>
                    <div className="relative">
                      <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" aria-hidden="true" />
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Jak mam do ciebie mówić?"
                        className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl text-sm font-semibold text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-transparent transition-all"
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-extrabold text-gray-700 mb-1.5"
                    >
                      Adres email *
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" aria-hidden="true" />
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="email@example.pl"
                        className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl text-sm font-semibold text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-transparent transition-all"
                      />
                    </div>
                  </div>

                  {/* Subject */}
                  <div>
                    <label
                      htmlFor="subject"
                      className="block text-sm font-extrabold text-gray-700 mb-1.5"
                    >
                      Temat *
                    </label>
                    <div className="relative">
                      <FileText className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" aria-hidden="true" />
                      <select
                        id="subject"
                        name="subject"
                        required
                        value={formData.subject}
                        onChange={handleChange}
                        className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl text-sm font-semibold text-gray-700 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-transparent transition-all appearance-none cursor-pointer"
                      >
                        <option value="">Wybierz temat...</option>
                        <option value="zamowienie">Zamówienie / sklep</option>
                        <option value="wspolpraca">Współpraca</option>
                        <option value="pytanie">Pytanie ogólne</option>
                        <option value="rodzice">Kontakt dla rodziców</option>
                        <option value="inne">Inne</option>
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-extrabold text-gray-700 mb-1.5"
                    >
                      Wiadomość *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Napisz co chcesz wiedzieć albo zamówić..."
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl text-sm font-semibold text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-transparent transition-all resize-none"
                    />
                  </div>

                  {/* RODO info */}
                  <p className="text-xs text-gray-400 font-medium">
                    * Twoje dane będą używane wyłącznie do odpowiedzi na wiadomość.
                    Nie udostępniam ich osobom trzecim.
                  </p>

                  {formStatus === "error" && (
                    <div className="flex items-center gap-2 bg-red-50 border border-red-200 rounded-2xl p-3">
                      <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0" aria-hidden="true" />
                      <p className="text-sm font-bold text-red-700">
                        Coś poszło nie tak. Spróbuj ponownie lub napisz bezpośrednio na email.
                      </p>
                    </div>
                  )}

                  <motion.button
                    type="submit"
                    disabled={formStatus === "submitting"}
                    className={`w-full btn-primary flex items-center justify-center gap-2 ${
                      formStatus === "submitting" ? "opacity-70 cursor-not-allowed" : ""
                    }`}
                    whileHover={formStatus !== "submitting" ? { scale: 1.02 } : {}}
                    whileTap={formStatus !== "submitting" ? { scale: 0.98 } : {}}
                  >
                    {formStatus === "submitting" ? (
                      <>
                        <motion.div
                          className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                          animate={{ rotate: 360 }}
                          transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
                        />
                        Wysyłanie...
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5" aria-hidden="true" />
                        Wyślij wiadomość
                      </>
                    )}
                  </motion.button>
                </form>
              )}
            </motion.div>

            {/* FAQ */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-2xl font-black text-gray-900 mb-2">
                Najczęstsze pytania ❓
              </h2>
              <p className="text-gray-500 font-semibold text-sm mb-6">
                Może tutaj już znajdziesz odpowiedź!
              </p>

              <div className="space-y-4">
                {faqItems.map((item, i) => (
                  <motion.div
                    key={i}
                    className="bg-white rounded-2xl p-5 shadow-card border border-purple-50"
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                  >
                    <h3 className="font-extrabold text-gray-900 text-sm mb-2">
                      {item.q}
                    </h3>
                    <p className="text-gray-600 text-sm font-medium leading-relaxed">
                      {item.a}
                    </p>
                  </motion.div>
                ))}
              </div>

              {/* Note for parents */}
              <motion.div
                className="mt-6 bg-gradient-to-br from-primary-50 to-purple-50 rounded-3xl border border-primary-100 p-6"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
              >
                <Rocket className="w-8 h-8 text-primary-600 mb-3" aria-hidden="true" />
                <h3 className="font-extrabold text-gray-900 mb-2">
                  Informacja dla rodziców
                </h3>
                <p className="text-gray-600 text-sm font-medium leading-relaxed">
                  Wszystkie sprawy związane ze współpracą, zamówieniami hurtowymi
                  czy mediami prowadzą moi rodzice. Wszelkie zapytania biznesowe
                  prosimy kierować na adres email z dopiskiem &ldquo;Dla rodziców&rdquo;.
                </p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
