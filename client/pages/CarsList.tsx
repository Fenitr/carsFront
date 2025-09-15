import { useQuery, useQueryClient } from "@tanstack/react-query";
import { deleteCar, getCars, type Car } from "@/lib/api";
import { Button } from "@/components/ui/button";
import DataTable, { Column } from "@/components/DataTable";
import { Link } from "react-router-dom";
import { toast } from "sonner";

export default function CarsList() {
  const qc = useQueryClient();
  const { data, isLoading, error } = useQuery<Car[]>({
    queryKey: ["cars"],
    queryFn: getCars,
  });

  async function onDelete(id: number) {
    if (!confirm("Voulez-vous vraiment supprimer cette voiture ?")) return;
    try {
      await deleteCar(id);
      toast.success("Voiture supprimée avec succès");
      qc.invalidateQueries({ queryKey: ["cars"] });
    } catch (e: any) {
      toast.error(e?.message || "Erreur lors de la suppression");
    }
  }

  const columns: Column<Car>[] = [
    { key: "marque", header: "Marque", sortable: true },
    { key: "modele", header: "Modèle", sortable: true },
    { key: "annee", header: "Année", sortable: true },
    { key: "prix", header: "Prix (€)", sortable: true },
    { key: "couleur", header: "Couleur", sortable: true },
    { key: "kilometrage", header: "Km", sortable: true },
    { key: "carburant", header: "Carburant", sortable: true },
    {
      key: "actions",
      header: "Actions",
      render: (row) => (
        <div className="flex items-center justify-end gap-2">
          <Button variant="secondary" size="sm" asChild>
            <Link to={`/voitures/${row.id}`}>Voir</Link>
          </Button>
          <Button variant="outline" size="sm" asChild>
            <Link to={`/voitures/${row.id}/editer`}>Éditer</Link>
          </Button>
          <Button
            variant="destructive"
            size="sm"
            onClick={() => onDelete(row.id!)}
          >
            Supprimer
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Mes voitures</h1>
        <Button asChild>
          <Link to="/voitures/nouveau">Ajouter une voiture</Link>
        </Button>
      </div>
      {isLoading ? (
        <p>Chargement...</p>
      ) : error ? (
        <p className="text-destructive">Erreur de chargement</p>
      ) : !data || data.length === 0 ? (
        <div className="rounded-md border p-6 text-center text-muted-foreground">
          Aucune voiture pour l'instant
        </div>
      ) : (
        <DataTable columns={columns} data={data} initialPageSize={10} />
      )}
    </div>
  );
}
