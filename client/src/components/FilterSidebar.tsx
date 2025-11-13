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
    { value: "candle", label: "Candles" },
    { value: "bed", label: "Beds" },
    { value: "nightstand", label: "Nightstands" }
  ];

  const seasons = [
    { value: "christmas", label: "Christmas" },
    { value: "spring", label: "Spring" },
    { value: "summer", label: "Summer" },
    { value: "fall", label: "Fall" }
  ];

  const bedSizes = [
    { value: "single", label: "Single" },
    { value: "double", label: "Double" },
    { value: "children", label: "Children's" }
  ];

  const hasActiveFilters = selectedCategories.length > 0 || selectedSeasons.length > 0 || selectedBedSizes.length > 0;

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-4">
        <CardTitle className="text-xl">Filters</CardTitle>
        {hasActiveFilters && (
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={onClearFilters}
            data-testid="button-clear-filters"
          >
            Clear All
          </Button>
        )}
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <h3 className="font-semibold mb-3">Category</h3>
          <div className="space-y-2">
            {categories.map((category) => (
              <div key={category.value} className="flex items-center gap-2">
                <Checkbox
                  id={`category-${category.value}`}
                  checked={selectedCategories.includes(category.value)}
                  onCheckedChange={() => onCategoryChange(category.value)}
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

        <Separator />

        <div>
          <h3 className="font-semibold mb-3">Candle Season</h3>
          <div className="space-y-2">
            {seasons.map((season) => (
              <div key={season.value} className="flex items-center gap-2">
                <Checkbox
                  id={`season-${season.value}`}
                  checked={selectedSeasons.includes(season.value)}
                  onCheckedChange={() => onSeasonChange(season.value)}
                  data-testid={`checkbox-season-${season.value}`}
                />
                <Label 
                  htmlFor={`season-${season.value}`}
                  className="cursor-pointer"
                >
                  {season.label}
                </Label>
              </div>
            ))}
          </div>
        </div>

        <Separator />

        <div>
          <h3 className="font-semibold mb-3">Bed Size</h3>
          <div className="space-y-2">
            {bedSizes.map((size) => (
              <div key={size.value} className="flex items-center gap-2">
                <Checkbox
                  id={`size-${size.value}`}
                  checked={selectedBedSizes.includes(size.value)}
                  onCheckedChange={() => onBedSizeChange(size.value)}
                  data-testid={`checkbox-size-${size.value}`}
                />
                <Label 
                  htmlFor={`size-${size.value}`}
                  className="cursor-pointer"
                >
                  {size.label}
                </Label>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
