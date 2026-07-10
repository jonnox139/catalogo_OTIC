import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import InventoryModule from "./InventoryModule";

export default function BaseDatosPage() {
  const { user } = useAuth();
  const { data, isLoading } = trpc.informacionBd.list.useQuery();
  const createMutation = trpc.informacionBd.create.useMutation();
  const updateMutation = trpc.informacionBd.update.useMutation();
  const deleteMutation = trpc.informacionBd.delete.useMutation();

  const canEdit = ["admin", "dba"].includes(user?.role || "");
  const canDelete = ["admin"].includes(user?.role || "");

  return (
    <InventoryModule
      config={{
        title: "Información de Bases de Datos",
        description:
          "Gestiona todas las bases de datos de tu infraestructura.",
        fields: [
          { name: "nombre", label: "Nombre", type: "text", required: true },
          { name: "tipo", label: "Tipo", type: "text" },
          { name: "servidor", label: "Servidor", type: "text" },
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
