import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import InventoryModule from "./InventoryModule";

export default function NegocioSistemaPage() {
  const { user } = useAuth();
  const { data, isLoading } = trpc.negocioSistema.list.useQuery();
  const createMutation = trpc.negocioSistema.create.useMutation();
  const updateMutation = trpc.negocioSistema.update.useMutation();
  const deleteMutation = trpc.negocioSistema.delete.useMutation();

  const canEdit = ["admin", "dba"].includes(user?.role || "");
  const canDelete = ["admin"].includes(user?.role || "");

  return (
    <InventoryModule
      config={{
        title: "Sistemas de Negocio",
        description:
          "Gestiona los sistemas de negocio de tu organización. Cada sistema representa una unidad de negocio o línea de productos.",
        fields: [
          { name: "nombre", label: "Nombre", type: "text", required: true },
          {
            name: "descripcion",
            label: "Descripción",
            type: "textarea",
          },
          {
            name: "responsable",
            label: "Responsable",
            type: "text",
          },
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
