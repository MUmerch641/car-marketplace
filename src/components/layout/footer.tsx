import Link from "next/link";
import { Logo } from "@/components/Logo";

const links = [
  { title: "Car care", items: [{ label: "Oil Change", href: "/services" }, { label: "Vehicle Inspection", href: "/verification" }, { label: "Help & support", href: "/help" }, { label: "Contact", href: "/contact" }] },
  { title: "Marketplace", items: [{ label: "Browse Cars", href: "/cars" }, { label: "Sell My Car", href: "/sell-car" }, { label: "Parts", href: "/parts" }, { label: "About Shaz", href: "/about" }] },
];

export function Footer() {
  return <footer className="bg-ink text-white"><div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 lg:grid-cols-[1.4fr_1fr_1fr] lg:px-8"><div><Link href="/"><Logo variant="dark" size="sm" /></Link><p className="mt-4 max-w-sm leading-7 text-[#B8C5BE]">Mobile car care, trusted inspections, and a simpler way to buy or sell your next car.</p></div>{links.map((group) => <div key={group.title}><h3 className="font-bold">{group.title}</h3><div className="mt-4 space-y-3">{group.items.map((item) => <Link key={item.href} href={item.href} className="block text-sm text-[#B8C5BE] hover:text-white">{item.label}</Link>)}</div></div>)}</div><div className="border-t border-white/10 px-5 py-5 text-center text-sm text-[#98A2B3]"><span>© {new Date().getFullYear()} Shaz. Car care on your terms.</span><span className="mx-2">·</span><Link href="/privacy-policy" className="text-[#B8C5BE] underline underline-offset-4 hover:text-white">Privacy Policy</Link></div></footer>;
}
