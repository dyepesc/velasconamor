import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

interface FilterSidebarProps {
  selectedCategories: string[];
  selectedSeasons: string[];
  selectedBedSizes: string[];
  onCategoryChange: (category: string) => void;
  onSeasonChange: (season: string) => void;
  onBedSizeChange: (size: string) => void;
  onClearFilters: () => void;
}

export default function FilterSidebar({
  selectedCategories,
  selectedSeasons,
  selectedBedSizes,
  onCategoryChange,
  onSeasonChange,
  onBedSizeChange,
  onClearFilters
}: FilterSidebarProps) {
  const categories = [
    { value: "decorativas", label: "Velas decorativas" },
    { value: "baby-shower", label: "Recordatorio para baby shower" },
    { value: "matrimonio", label: "Recordatorio para matrimonio" },
    { value: "florales", label: "Regalos florales" },
    { value: "animales", label: "Colección Animal o mascotas" },
    { value: "navidad", label: "Navidad" },
    { value: "amor", label: "Amor" },
    { value: "religiosos", label: "Religiosos" },
    { value: "cumpleanos", label: "Para Cumpleaños" },
    { value: "regalos", label: "Regalos" }
  ];

  const hasActiveFilters = selectedSeasons.length > 0;

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-4">
        <CardTitle className="text-xl">Filtros</CardTitle>
        {hasActiveFilters && (
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={onClearFilters}
            data-testid="button-clear-filters"
          >
            Limpiar Todo
          </Button>
        )}
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <h3 className="font-semibold mb-3">Categorías</h3>
          <div className="space-y-2">
            {categories.map((category) => (
              <div key={category.value} className="flex items-center gap-2">
                <Checkbox
                  id={`category-${category.value}`}
                  checked={selectedSeasons.includes(category.value)}
                  onCheckedChange={() => onSeasonChange(category.value)}
                  data-testid={`checkbox-category-${category.value}`}
                />
                <Label 
                  htmlFor={`category-${category.value}`}
                  className="cursor-pointer"
                >
                  {category.label}
                </Label>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
