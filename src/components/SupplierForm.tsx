import React, { useState } from "react";
import Swal from "sweetalert2";
import type { Supplier } from "../types/supplier";

interface SupplierFormProps {
  addSupplier: (supplier: Supplier) => void;
}

function SupplierForm({ addSupplier }: SupplierFormProps) {
  const [formData, setFormData] = useState<Omit<Supplier, "id">>({
    nombre: "",
    contacto: "",
    direccion: "",
    telefono: "",
    email: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validateForm = () => {
    if (
      !formData.nombre ||
      !formData.contacto ||
      !formData.direccion ||
      !formData.telefono ||
      !formData.email
    ) {
      Swal.fire("Error", "Todos los campos son obligatorios", "error");
      return false;
    }
    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      Swal.fire("Error", "Correo electrónico inválido", "error");
      return false;
    }
    if (!/^\d{8,15}$/.test(formData.telefono)) {
      Swal.fire(
        "Error",
        "Teléfono debe contener entre 8 y 15 dígitos",
        "error"
      );
      return false;
    }
    return true;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    const newSupplier: Supplier = { ...formData, id: Date.now() };
    addSupplier(newSupplier);
    Swal.fire("Éxito", "Proveedor agregado exitosamente", "success");
    setFormData({
      nombre: "",
      contacto: "",
      direccion: "",
      telefono: "",
      email: "",
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white shadow-md rounded p-4 mb-6"
    >
      <div className="grid grid-cols-2 gap-4">
        {["nombre", "contacto", "direccion", "telefono", "email"].map(
          (field) => (
            <div key={field}>
              <label className="block text-sm font-medium capitalize">
                {field}
              </label>
              <input
                type="text"
                name={field}
                value={(formData as any)[field]}
                onChange={handleChange}
                className="mt-1 block w-full border rounded px-2 py-1 hover:bg-gray-100/50"
              />
            </div>
          )
        )}
      </div>
      <button
        type="submit"
        className="mt-4 bg-green-500 hover:bg-green-600 transition text-white font-semibold px-4 py-2 rounded cursor-pointer"
      >
        Agregar Proveedor
      </button>
    </form>
  );
}

export default SupplierForm;
