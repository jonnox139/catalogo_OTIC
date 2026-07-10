import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import InventoryModule from "./InventoryModule";

export default function SeguridadBdPage() {
  const { user } = useAuth();
  const { data, isLoading } = trpc.seguridadBd.list.useQuery();
  const createMutation = trpc.seguridadBd.create.useMutation();
  const updateMutation = trpc.seguridadBd.update.useMutation();
  const deleteMutation = trpc.seguridadBd.delete.useMutation();

  const canEdit = ["admin", "dba"].includes(user?.role || "");
  const canDelete = ["admin"].includes(user?.role || "");

  return (
    <InventoryModule
      config={{
        title: "Seguridad de Bases de Datos",
        description:
          "Gestiona los elementos de seguridad de tus bases de datos.",
        fields: [
          { name: "nombre", label: "Nombre", type: "text", required: true },
          { name: "tipo", label: "Tipo", type: "text" },
          { name: "descripcion", label: "Descripción", type: "textarea" },
          { name: "responsable", label: "Responsable", type: "text" },
        ],
      }}
      data={data}
      isLoading={isLoading}
      onCreate={async (formData) => {
        await createMutation.mutateAsync(formData as any);
      }}
      onUpdate={async (id, formData) => {
        await updateMutation.mutateAsync({ id, data: formData as any });
      }}
      onDelete={async (id) => {
        await deleteMutation.mutateAsync(id);
      }}
      canEdit={canEdit}
      canDelete={canDelete}
    />
  );
}
