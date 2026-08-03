// app/(home)/home/page.tsx
export default function HomePage() {
  return (
    <div className="space-y-6 p-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
          Bienvenido al Sistema de Ventas
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Resumen general de tu cuenta y accesos rápidos.
        </p>
      </div>

      {/* Aquí colocas tus widgets, tablas o métricas principales */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-xs dark:border-gray-800 dark:bg-gray-800">
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Ventas del Día</p>
          <p className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">$1,250.00</p>
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-xs dark:border-gray-800 dark:bg-gray-800">
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Pedidos Pendientes</p>
          <p className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">12</p>
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-xs dark:border-gray-800 dark:bg-gray-800">
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Nuevos Clientes</p>
          <p className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">5</p>
        </div>
      </div>
    </div>
  );
}
