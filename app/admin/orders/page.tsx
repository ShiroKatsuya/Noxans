import { prisma } from "../../../lib/prisma"

export const dynamic = 'force-dynamic'

export default async function AdminOrders() {
    const orders = await prisma.order.findMany({ orderBy: { createdAt: 'desc' } })

    return (
        <div className="min-h-screen" style={{ background: '#0b1622' }}>
            <div className="container mx-auto py-8 px-4">
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-2xl font-bold text-white">Admin Panel</h1>
                        <p className="text-sm" style={{ color: '#94a3b8' }}>Kelola semua pesanan</p>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="px-3 py-1 rounded-full text-sm font-medium" style={{ background: '#ff9000', color: 'white' }}>
                            {orders.length} Orders
                        </span>
                    </div>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
                    <div className="rounded-xl p-6" style={{ background: '#1c2836' }}>
                        <div className="text-sm mb-2" style={{ color: '#94a3b8' }}>Total Pesanan</div>
                        <div className="text-2xl font-bold text-white">{orders.length}</div>
                    </div>
                    <div className="rounded-xl p-6" style={{ background: '#1c2836' }}>
                        <div className="text-sm mb-2" style={{ color: '#94a3b8' }}>Pendapatan</div>
                        <div className="text-2xl font-bold" style={{ color: '#22c55e' }}>
                            Rp {orders.reduce((sum, o) => sum + o.price, 0).toLocaleString('id-ID')}
                        </div>
                    </div>
                    <div className="rounded-xl p-6" style={{ background: '#1c2836' }}>
                        <div className="text-sm mb-2" style={{ color: '#94a3b8' }}>Completed</div>
                        <div className="text-2xl font-bold" style={{ color: '#ff9000' }}>
                            {orders.filter(o => o.status === 'completed').length}
                        </div>
                    </div>
                    <div className="rounded-xl p-6" style={{ background: '#1c2836' }}>
                        <div className="text-sm mb-2" style={{ color: '#94a3b8' }}>Hari Ini</div>
                        <div className="text-2xl font-bold text-white">
                            {orders.filter(o => {
                                const today = new Date()
                                const orderDate = new Date(o.createdAt)
                                return orderDate.toDateString() === today.toDateString()
                            }).length}
                        </div>
                    </div>
                </div>

                {/* Orders Table */}
                <div className="overflow-x-auto rounded-xl shadow-xl" style={{ background: '#1c2836' }}>
                    <table className="w-full text-left">
                        <thead style={{ background: '#0b1622' }}>
                            <tr>
                                <th className="p-4 text-sm font-semibold" style={{ color: '#94a3b8' }}>Order ID</th>
                                <th className="p-4 text-sm font-semibold" style={{ color: '#94a3b8' }}>Waktu</th>
                                <th className="p-4 text-sm font-semibold" style={{ color: '#94a3b8' }}>Email</th>
                                <th className="p-4 text-sm font-semibold" style={{ color: '#94a3b8' }}>Game ID</th>
                                <th className="p-4 text-sm font-semibold" style={{ color: '#94a3b8' }}>Produk</th>
                                <th className="p-4 text-sm font-semibold" style={{ color: '#94a3b8' }}>Harga</th>
                                <th className="p-4 text-sm font-semibold" style={{ color: '#94a3b8' }}>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {orders.map(order => (
                                <tr
                                    key={order.id}
                                    className="transition"
                                    style={{ borderBottom: '1px solid #374151' }}
                                >
                                    <td className="p-4 font-mono text-xs" style={{ color: '#64748b' }}>
                                        {order.id.slice(0, 8)}...
                                    </td>
                                    <td className="p-4 text-sm text-white">
                                        {order.createdAt.toLocaleString('id-ID')}
                                    </td>
                                    <td className="p-4 text-sm text-white">{order.userEmail}</td>
                                    <td className="p-4 text-sm">
                                        <span className="text-white">{order.gameId}</span>
                                        {order.userName && (
                                            <div className="text-xs" style={{ color: '#64748b' }}>{order.userName}</div>
                                        )}
                                    </td>
                                    <td className="p-4 text-sm">
                                        <div className="font-semibold text-white">{order.productName}</div>
                                        <div className="text-xs" style={{ color: '#94a3b8' }}>{order.nominal}</div>
                                    </td>
                                    <td className="p-4 font-bold" style={{ color: '#22c55e' }}>
                                        Rp {order.price.toLocaleString('id-ID')}
                                    </td>
                                    <td className="p-4">
                                        <span
                                            className="uppercase text-xs font-bold tracking-wider px-3 py-1 rounded-full"
                                            style={{
                                                background: 'rgba(34, 197, 94, 0.15)',
                                                color: '#22c55e'
                                            }}
                                        >
                                            {order.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    {orders.length === 0 && (
                        <div className="text-center py-12">
                            <p style={{ color: '#64748b' }}>Belum ada pesanan</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
