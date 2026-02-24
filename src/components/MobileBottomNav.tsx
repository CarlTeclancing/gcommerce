import Link from "next/link";

const items = [
  { label: "Home", href: "/", icon: "🏠" },
  { label: "Feed", href: "/feed", icon: "🖼️" },
  { label: "Dashboard", href: "/dashboard/owner", icon: "📊" },
  { label: "Profile", href: "/settings", icon: "👤" },
];

export default function MobileBottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-slate-200 bg-white/90 px-6 py-3 backdrop-blur md:hidden">
      <div className="flex items-center justify-between text-xs text-slate-600">
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="flex flex-col items-center gap-1"
          >
            <span className="text-lg">{item.icon}</span>
            <span>{item.label}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
}
