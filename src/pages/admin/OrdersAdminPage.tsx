import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { formatRupiah } from "../../data/products";

type Status = "Menunggu" | "Diproses" | "Selesai" | "Dibatalkan";

interface OrderItem {
  name: string;
  quantity: number;
  price: number;
}

interface Order {
  id: string;
  customer: string;
  phone: string;
  date: string;
  status: Status;
  items: OrderItem[];
}

const statuses: Status[] = ["Menunggu", "Diproses", "Selesai", "Dibatalkan"];

const badge: Record<Status, string> = {
  Menunggu: "bg-amber-100 text-amber-800",
  Diproses: "bg-blue-100 text-blue-800",
  Selesai: "bg-green-100 text-green-800",
  Dibatalkan: "bg-red-100 text-red-800",
};

// DATA CONTOH: ganti dengan data dari backend setelah endpoint pesanan tersedia.
const sample: Order[] = [
  {
    id: "ORD-001",
    customer: "Contoh Pelanggan A",
    phone: "6280000000001",
    date: "2026-12-10",
    status: "Menunggu",
    items: [
      { name: "Model Rompi 1", quantity: 12, price: 150000 },
      { name: "Kaos Panjang", quantity: 5, price: 75000 },
    ],
  },
  {
    id: "ORD-002",
    customer: "Contoh Pelanggan B",
    phone: "6280000000002",
    date: "2026-12-12",
    status: "Diproses",
    items: [{ name: "Kaos Olahraga", quantity: 20, price: 140000 }],
  },
  {
    id: "ORD-003",
    customer: "Contoh Pelanggan C",
    phone: "6280000000003",
    date: "2026-12-14",
    status: "Selesai",
    items: [{ name: "Model Rompi 3", quantity: 8, price: 180000 }],
  },
];

const total = (o: Order) =>
  o.items.reduce((sum, i) => sum + i.price * i.quantity, 0);

export default function OrdersAdminPage() {
  const [orders, setOrders] = useState<Order[]>(sample);
  const [openId, setOpenId] = useState<string | null>(null);

  const setStatus = (id: string, status: Status) =>
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-800">Pesanan</h2>
        <p className="text-gray-600 mt-1">Pantau dan ubah status pesanan pelanggan.</p>
      </div>

      <div className="text-sm text-amber-700 bg-amber-50 border border-amber-200 rounded-2xl px-5 py-4 mb-6">
        Data contoh: daftar pesanan di bawah belum berasal dari backend.
      </div>

      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left">
            <thead className="bg-blue-50 text-gray-600">
              <tr>
                <th className="px-6 py-4 font-medium">Pesanan</th>
                <th className="px-4 py-4 font-medium">Pelanggan</th>
                <th className="px-4 py-4 font-medium">Tanggal</th>
                <th className="px-4 py-4 font-medium">Total</th>
                <th className="px-4 py-4 font-medium">Status</th>
                <th className="px-4 py-4">
                  <span className="sr-only">Rincian</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {orders.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-10 text-center text-gray-500">
                    Belum ada pesanan.
                  </td>
                </tr>
              )}
              {orders.map((o) => {
                const open = openId === o.id;
                return (
                  <>
                    <tr key={o.id}>
                      <td className="px-6 py-4 font-medium text-gray-800">{o.id}</td>
                      <td className="px-4 py-4">
                        <div className="text-gray-800">{o.customer}</div>
                        <div className="text-sm text-gray-500">{o.phone}</div>
                      </td>
                      <td className="px-4 py-4 text-gray-700 whitespace-nowrap">{o.date}</td>
                      <td className="px-4 py-4 font-bold text-gray-900 whitespace-nowrap">
                        {formatRupiah(total(o))}
                      </td>
                      <td className="px-4 py-4">
                        <select
                          value={o.status}
                          onChange={(e) => setStatus(o.id, e.target.value as Status)}
                          aria-label={`Status ${o.id}`}
                          className={`text-sm font-medium rounded-full px-3 py-1 border-0 focus:ring-2 focus:ring-blue-500 ${badge[o.status]}`}
                        >
                          {statuses.map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="px-4 py-4 text-right">
                        <button
                          type="button"
                          onClick={() => setOpenId(open ? null : o.id)}
                          className="p-2 rounded-lg text-gray-500 hover:bg-gray-100"
                          aria-label={open ? `Tutup rincian ${o.id}` : `Lihat rincian ${o.id}`}
                          aria-expanded={open}
                        >
                          {open ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                        </button>
                      </td>
                    </tr>
                    {open && (
                      <tr key={`${o.id}-detail`} className="bg-gray-50">
                        <td colSpan={6} className="px-6 py-4">
                          <ul className="space-y-1 text-sm text-gray-700">
                            {o.items.map((i) => (
                              <li key={i.name} className="flex justify-between max-w-md">
                                <span>
                                  {i.name} × {i.quantity}
                                </span>
                                <span className="font-medium">
                                  {formatRupiah(i.price * i.quantity)}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </td>
                      </tr>
                    )}
                  </>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
