import Link from "next/link";

export default function AdminLayout({ children }) {
  return (
    <div className="min-h-screen flex">
      <aside className="w-64 bg-black text-white flex flex-col p-6 gap-4">
        <h2 className="text-xl font-bold mb-4">Admin Panel</h2>
        <Link href="/admin/dashboard" className="hover:text-gray-300">Dashboard</Link>
      </aside>
      <main className="flex-1 p-8 bg-gray-50">{children}</main>
    </div>
  );
}
