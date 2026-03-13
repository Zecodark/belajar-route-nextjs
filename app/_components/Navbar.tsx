import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-8 py-5 border-b border-white/10">
      <span className="text-lg font-bold tracking-wide text-blue-400">WWA</span>
      <div className="flex gap-6 text-sm font-medium text-slate-300">
        <Link href="/" className="hover:text-white transition-colors">
          Beranda
        </Link>
        <Link href="/skills" className="hover:text-white transition-colors">
          Skills
        </Link>
        <Link href="/profile" className="hover:text-white transition-colors">
          Profile
        </Link>
        <Link href="/blog" className="hover:text-white transition-colors">
          Blog
        </Link>
      </div>
    </nav>
  );
}
