import { useQuery } from "@tanstack/react-query";
import { getCar, type Car } from "@/lib/api";
import { useParams, Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function CarDetail() {
  const { id } = useParams();
  const { data, isLoading, error } = useQuery<Car>({
    queryKey: ["car", id],
    queryFn: () => getCar(Number(id)),
  });

  if (isLoading) return <p>Chargement...</p>;
  if (error) return <p className="text-destructive">Erreur de chargement</p>;
  if (!data) return <p>Introuvable</p>;

  return (
    <div className="mx-auto max-w-3xl">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>
            {data.marque} {data.modele} · {data.annee}
          </CardTitle>
          <Button asChild variant="outline">
            <Link to={`/voitures/${data.id}/editer`}>Éditer</Link>
          </Button>
        </CardHeader>
        <CardContent className="grid gap-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Spec label="Prix" value={`${data.prix} €`} />
            <Spec label="Couleur" value={data.couleur} />
            <Spec label="Kilométrage" value={`${data.kilometrage} km`} />
            <Spec label="Carburant" value={data.carburant} />
          </div>
          <div>
            <h3 className="font-medium mb-1">Description</h3>
            <p className="text-muted-foreground whitespace-pre-wrap">
              {data.description}
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function Spec({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-md border p-4">
      <div className="text-xs uppercase text-muted-foreground">{label}</div>
      <div className="text-lg font-semibold">{value}</div>
    </div>
  );
}
