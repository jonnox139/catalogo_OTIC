import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import InventoryModule from "./InventoryModule";

export default function AplicacionesPage() {
  const { user } = useAuth();
  const { data, isLoading } = trpc.aplicacionesSistema.list.useQuery();
  const createMutation = trpc.aplicacionesSistema.create.useMutation();
  const updateMutation = trpc.aplicacionesSistema.update.useMutation();
  const deleteMutation = trpc.aplicacionesSistema.delete.useMutation();

  const canEdit = ["admin", "dba"].includes(user?.role || "");
  const canDelete = ["admin"].includes(user?.role || "");

  return (
    <InventoryModule
      config={{
        title: "Aplicaciones del Sistema",
        description:
          "Gestiona todas las aplicaciones y software utilizados en tu infraestructura tecnológica.",
        fields: [
          { name: "nombre", label: "Nombre", type: "text", required: true },
          { name: "version", label: "Versión", type: "text" },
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
