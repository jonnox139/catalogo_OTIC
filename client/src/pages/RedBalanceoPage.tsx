import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import InventoryModule from "./InventoryModule";

export default function RedBalanceoPage() {
  const { user } = useAuth();
  const { data, isLoading } = trpc.infraRedBalanceo.list.useQuery();
  const createMutation = trpc.infraRedBalanceo.create.useMutation();
  const updateMutation = trpc.infraRedBalanceo.update.useMutation();
  const deleteMutation = trpc.infraRedBalanceo.delete.useMutation();

  const canEdit = ["admin", "dba"].includes(user?.role || "");
  const canDelete = ["admin"].includes(user?.role || "");

  return (
    <InventoryModule
      config={{
        title: "Red y Balanceo",
        description:
          "Gestiona los componentes de red y balanceadores de carga.",
        fields: [
          { name: "nombre", label: "Nombre", type: "text", required: true },
          { name: "tipo", label: "Tipo", type: "text" },
          { name: "ip", label: "Dirección IP", type: "text" },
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
