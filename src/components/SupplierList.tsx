import React, { useState } from "react";
import Swal from "sweetalert2";
import type { Supplier } from "../types/supplier";

interface SupplierListProps {
  suppliers: Supplier[];
  updateSupplier: (supplier: Supplier) => void;
  deleteSupplier: (id: number) => void;
}

const SupplierList: React.FC<SupplierListProps> = ({
  suppliers,
  updateSupplier,
  deleteSupplier,
}) => {
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editData, setEditData] = useState<Supplier | null>(null);

  const startEdit = (supplier: Supplier) => {
    setEditingId(supplier.id);
    setEditData(supplier);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!editData) return;
    setEditData({ ...editData, [e.target.name]: e.target.value });
  };

  const saveEdit = () => {
    if (editData) {
      updateSupplier(editData);
      setEditingId(null);
      Swal.fire("Éxito", "Proveedor actualizado correctamente", "success");
    }
  };

  const confirmDelete = (id: number) => {
    Swal.fire({
      title: "¿Eliminar proveedor?",
      text: "Esta acción no se puede deshacer",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar",
    }).then((result) => {
      if (result.isConfirmed) {
        deleteSupplier(id);
        Swal.fire("Eliminado", "Proveedor eliminado correctamente", "success");
      }
    });
  };

  return (
    <table className="w-full border-collapse border border-gray-300 mt-6">
      <thead>
        <tr className="bg-gray-100">
          <th className="border px-2 py-1">Nombre</th>
          <th className="border px-2 py-1">Contacto</th>
          <th className="border px-2 py-1">Dirección</th>
          <th className="border px-2 py-1">Teléfono</th>
          <th className="border px-2 py-1">Email</th>
          <th className="border px-2 py-1">Acciones</th>
        </tr>
      </thead>
      <tbody>
        {suppliers.map((supplier) => (
          <tr key={supplier.id}>
            {["nombre", "contacto", "direccion", "telefono", "email"].map(
              (field) => (
                <td key={field} className="border px-2 py-1">
                  {editingId === supplier.id && editData ? (
                    <input
                      type="text"
                      name={field}
                      value={(editData as any)[field]}
                      onChange={handleChange}
                      className="border rounded px-2 py-1 w-full"
                    />
                  ) : (
                    supplier[field as keyof Supplier]
                  )}
                </td>
              )
            )}
            <td className="border px-2 py-1">
              {editingId === supplier.id ? (
                <button
                  onClick={saveEdit}
                  className="bg-blue-500 hover:bg-blue-600 transition text-white px-2 py-1 rounded mr-2 mb-2 cursor-pointer"
                >
                  Guardar
                </button>
              ) : (
                <button
                  onClick={() => startEdit(supplier)}
                  className="bg-yellow-500 hover:bg-yellow-600 transition text-white px-2 py-1 rounded mr-2 cursor-pointer"
                >
                  Editar
                </button>
              )}
              <button
                onClick={() => confirmDelete(supplier.id)}
                className="bg-red-500 hover:bg-red-600 transition text-white px-2 py-1 rounded cursor-pointer"
              >
                Eliminar
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default SupplierList;
