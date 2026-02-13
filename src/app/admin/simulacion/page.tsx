"use client";

/**
 * 👨‍💼 PANEL DE ADMINISTRACIÓN - Vista de Pedidos
 *
 * Dashboard para que el dueño del negocio vea todos los pedidos recibidos.
 * Permite filtrar por ID de carrito para evitar confusiones entre clientes.
 *
 * MODO CONCIERGE:
 * - Notas personalizadas de la fundadora
 * - Generación de links de propuesta de lujo
 * - Vista detallada de pedidos con timeline
 */

import { motion } from "framer-motion";
import {
  Search,
  Package,
  User,
  Calendar,
  DollarSign,
  Eye,
  Filter,
} from "lucide-react";
import { useMenuStore, type SimulatedOrder } from "@/store/useMenuStore";
import { themeConfig } from "@/theme/config";
import { useState, useMemo } from "react";
import ConciergeModeModal from "@/components/ConciergeModeModal";
import Image from "next/image";

export default function AdminSimulacionPage() {
  const orders = useMenuStore((state) => state.getAllOrders());
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<
    "all" | "pending" | "viewed" | "quoted"
  >("all");
  const [selectedOrder, setSelectedOrder] = useState<SimulatedOrder | null>(
    null,
  );
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleViewOrder = (order: SimulatedOrder) => {
    setSelectedOrder(order);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedOrder(null), 300);
  };

  /**
   * Filtra pedidos por búsqueda y estado
   */
  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const matchesSearch =
        order.cartID.toLowerCase().includes(searchQuery.toLowerCase()) ||
        order.user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        order.user.email.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesStatus =
        statusFilter === "all" || order.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [orders, searchQuery, statusFilter]);

  /**
   * Formatea fecha a formato legible
   */
  const formatDate = (timestamp: number) => {
    return new Intl.DateTimeFormat("es-CL", {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(timestamp));
  };

  /**
   * Formatea precio
   */
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("es-CL", {
      style: "currency",
      currency: "CLP",
    }).format(price);
  };

  return (
    <div className="min-h-screen bg-stone-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-rose-900 to-rose-800 text-white py-12">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-4 mb-4"
          >
            <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center">
              <Package className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-4xl font-serif font-bold">
                {themeConfig.content.admin.title}
              </h1>
              <p className="text-rose-100 mt-2">
                {themeConfig.brand.name} - Vista de Administrador
              </p>
            </div>
          </motion.div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
              <p className="text-rose-100 text-sm">Total Pedidos</p>
              <p className="text-3xl font-bold mt-1">{orders.length}</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
              <p className="text-rose-100 text-sm">Pendientes</p>
              <p className="text-3xl font-bold mt-1">
                {orders.filter((o) => o.status === "pending").length}
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
              <p className="text-rose-100 text-sm">Cotizados</p>
              <p className="text-3xl font-bold mt-1">
                {orders.filter((o) => o.status === "quoted").length}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Filtros */}
      <div className="container mx-auto px-6 py-8">
        <div className="bg-white rounded-2xl p-6 shadow-sm mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Buscador */}
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-stone-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={themeConfig.content.admin.filterPlaceholder}
                className="w-full pl-12 pr-4 py-3 border border-stone-300 rounded-xl focus:ring-2 focus:ring-rose-900 focus:border-transparent outline-none transition-all"
              />
            </div>

            {/* Filtro de Estado */}
            <div className="md:w-48">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as any)}
                className="w-full px-4 py-3 border border-stone-300 rounded-xl focus:ring-2 focus:ring-rose-900 focus:border-transparent outline-none transition-all appearance-none bg-white"
              >
                <option value="all">Todos los Estados</option>
                <option value="pending">Pendiente</option>
                <option value="viewed">Visto</option>
                <option value="quoted">Cotizado</option>
              </select>
            </div>
          </div>
        </div>

        {/* Lista de Pedidos */}
        {filteredOrders.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl p-12 text-center shadow-sm"
          >
            <Package className="w-16 h-16 text-stone-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-stone-900 mb-2">
              {themeConfig.content.admin.emptyState}
            </h3>
            <p className="text-stone-600">
              {searchQuery
                ? "No se encontraron pedidos con ese criterio de búsqueda"
                : "Los pedidos aparecerán aquí cuando los clientes envíen sus cotizaciones"}
            </p>
          </motion.div>
        ) : (
          <div className="space-y-4">
            {filteredOrders.map((order, index) => (
              <motion.div
                key={order.cartID}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                {/* Header del Pedido */}
                <div className="flex items-start justify-between mb-4 pb-4 border-b border-stone-200">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="px-3 py-1 bg-rose-100 text-rose-900 text-xs font-semibold rounded-full">
                        {order.cartID}
                      </span>
                      <span
                        className={`px-3 py-1 text-xs font-semibold rounded-full ${
                          order.status === "pending"
                            ? "bg-amber-100 text-amber-900"
                            : order.status === "viewed"
                              ? "bg-blue-100 text-blue-900"
                              : "bg-emerald-100 text-emerald-900"
                        }`}
                      >
                        {order.status === "pending"
                          ? "Pendiente"
                          : order.status === "viewed"
                            ? "Visto"
                            : "Cotizado"}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                      <div className="flex items-center gap-2 text-stone-600">
                        <User className="w-4 h-4" />
                        <span>{order.user.name}</span>
                      </div>
                      <div className="flex items-center gap-2 text-stone-600">
                        <Calendar className="w-4 h-4" />
                        <span>{formatDate(order.timestamp)}</span>
                      </div>
                      <div className="flex items-center gap-2 text-stone-600">
                        <DollarSign className="w-4 h-4" />
                        <span className="font-semibold text-rose-900">
                          {formatPrice(order.total)}
                        </span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => handleViewOrder(order)}
                    className="px-4 py-2 bg-rose-900 hover:bg-rose-800 text-white rounded-lg text-sm font-medium transition-colors flex items-center gap-2"
                  >
                    <Eye className="w-4 h-4" />
                    Modo Concierge
                  </button>
                </div>

                {/* Items del Pedido */}
                <div className="space-y-2">
                  <p className="text-sm font-semibold text-stone-700 mb-2">
                    Experiencias Seleccionadas ({order.items.length})
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                    {order.items.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center gap-3 bg-stone-50 rounded-lg p-3"
                      >
                        <div className="relative w-12 h-12 rounded-lg overflow-hidden flex-shrink-0">
                          <Image
                            src={item.imageUrl}
                            alt={`${item.name} - ${item.category}`}
                            fill
                            className="object-cover"
                            sizes="48px"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-sm text-stone-900 truncate">
                            {item.name}
                          </p>
                          <p className="text-xs text-stone-600">
                            {item.quantity}x - {formatPrice(item.price)}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="container mx-auto px-6 py-8">
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-6">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-full bg-amber-500 flex items-center justify-center flex-shrink-0">
              <span className="text-white text-xl">⚠️</span>
            </div>
            <div>
              <h4 className="font-semibold text-amber-900 mb-1">
                Modo Simulación Activo
              </h4>
              <p className="text-sm text-amber-800">
                Los pedidos se almacenan localmente en{" "}
                <code className="bg-amber-100 px-2 py-0.5 rounded">
                  localStorage
                </code>
                . En producción, estos datos se sincronizarán con Sanity.io y
                PostgreSQL.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Modal Concierge */}
      <ConciergeModeModal
        order={selectedOrder}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </div>
  );
}
