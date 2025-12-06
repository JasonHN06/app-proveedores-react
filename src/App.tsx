import { useState, useEffect } from "react";
import SupplierForm from "./components/SupplierForm";
import SupplierList from "./components/SupplierList";
import type { Supplier } from "./types/supplier";

function App() {
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);

  useEffect(() => {
    const storedSuppliers: Supplier[] = JSON.parse(localStorage.getItem("suppliers") || "[]");
    setSuppliers(storedSuppliers);
  }, []);

  const saveToLocalStorage = (data: Supplier[]) => {
    localStorage.setItem("suppliers", JSON.stringify(data));
  };

  const addSupplier = (supplier: Supplier) => {
    const updated = [...suppliers, supplier];
    setSuppliers(updated);
    saveToLocalStorage(updated);
  };

  const updateSupplier = (updatedSupplier: Supplier) => {
    const updated = suppliers.map((s) =>
      s.id === updatedSupplier.id ? updatedSupplier : s
    );
    setSuppliers(updated);
    saveToLocalStorage(updated);
  };

  const deleteSupplier = (id: number) => {
    const updated = suppliers.filter((s) => s.id !== id);
    setSuppliers(updated);
    saveToLocalStorage(updated);
  };

  return (
    <div className="mt-4 rounded-2xl container mx-auto p-6 bg-white border border-gray-200 shadow-xl hover:shadow-2xl transition">
      <h1 className="text-2xl text-center font-bold mb-4">Gestión de Proveedores</h1>
      <SupplierForm addSupplier={addSupplier} />
      <SupplierList
        suppliers={suppliers}
        updateSupplier={updateSupplier}
        deleteSupplier={deleteSupplier}
      />
    </div>
  );
}

export default App;
