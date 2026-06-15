import Link from "next/link";

export default function NavBar() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="font-semibold text-lg text-brand-700">
          ✈️ AI Travel Concierge
        </Link>
        <nav className="flex gap-4 text-sm text-slate-600">
          <Link href="/chat" className="hover:text-brand-600">
            Диалог
          </Link>
          <Link href="/trip" className="hover:text-brand-600">
            Поездка
          </Link>
          <Link href="/plan" className="hover:text-brand-600">
            План
          </Link>
          <Link href="/cart" className="hover:text-brand-600">
            Корзина
          </Link>
          <Link href="/my-trips" className="hover:text-brand-600">
            Мои поездки
          </Link>
        </nav>
      </div>
    </header>
  );
}
