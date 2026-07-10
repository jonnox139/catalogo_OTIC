import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import InventoryModule from "./InventoryModule";

export default function ServidoresPage() {
  const { user } = useAuth();
  const { data, isLoading } = trpc.infraestructuraServidor.list.useQuery();
  const createMutation = trpc.infraestructuraServidor.create.useMutation();
  const updateMutation = trpc.infraestructuraServidor.update.useMutation();
  const deleteMutation = trpc.infraestructuraServidor.delete.useMutation();

  const canEdit = ["admin", "dba"].includes(user?.role || "");
  const canDelete = ["admin"].includes(user?.role || "");

  return (
    <InventoryModule
      config={{
        title: "Infraestructura de Servidores",
        description:
          "Gestiona los servidores físicos y virtuales de tu infraestructura.",
        fields: [
          { name: "nombre", label: "Nombre", type: "text", required: true },
          { name: "ip", label: "Dirección IP", type: "text" },
          { name: "sistemaOperativo", label: "Sistema Operativo", type: "text" },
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
