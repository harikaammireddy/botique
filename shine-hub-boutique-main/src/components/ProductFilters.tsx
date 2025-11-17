import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

const ProductFilters = () => {
  const [priceRange, setPriceRange] = useState([0, 100000]);

  const filters = {
    baseMetal: ["Gold", "Silver", "Platinum", "Rose Gold"],
    polish: ["High Polish", "Matte", "Antique", "Brushed"],
    occasion: ["Wedding", "Party", "Daily Wear", "Festive"],
    gemstone: ["Diamond", "Ruby", "Emerald", "Sapphire", "Pearl"],
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-foreground">Filters</h3>
        <Button variant="ghost" size="sm" className="text-primary">
          Clear All
        </Button>
      </div>

      {/* Price Range */}
      <Collapsible defaultOpen>
        <CollapsibleTrigger className="flex w-full items-center justify-between py-2">
          <span className="font-medium text-foreground">Price Range</span>
          <ChevronDown className="h-4 w-4 text-muted-foreground" />
        </CollapsibleTrigger>
        <CollapsibleContent className="space-y-4 pt-4">
          <Slider
            value={priceRange}
            onValueChange={setPriceRange}
            max={100000}
            step={1000}
            className="w-full"
          />
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>₹{priceRange[0].toLocaleString()}</span>
            <span>₹{priceRange[1].toLocaleString()}</span>
          </div>
        </CollapsibleContent>
      </Collapsible>

      {/* Base Metal */}
      <Collapsible defaultOpen>
        <CollapsibleTrigger className="flex w-full items-center justify-between py-2">
          <span className="font-medium text-foreground">Base Metal</span>
          <ChevronDown className="h-4 w-4 text-muted-foreground" />
        </CollapsibleTrigger>
        <CollapsibleContent className="space-y-3 pt-4">
          {filters.baseMetal.map((metal) => (
            <div key={metal} className="flex items-center space-x-2">
              <Checkbox id={metal} />
              <Label
                htmlFor={metal}
                className="text-sm text-foreground cursor-pointer"
              >
                {metal}
              </Label>
            </div>
          ))}
        </CollapsibleContent>
      </Collapsible>

      {/* Polish */}
      <Collapsible defaultOpen>
        <CollapsibleTrigger className="flex w-full items-center justify-between py-2">
          <span className="font-medium text-foreground">Polish</span>
          <ChevronDown className="h-4 w-4 text-muted-foreground" />
        </CollapsibleTrigger>
        <CollapsibleContent className="space-y-3 pt-4">
          {filters.polish.map((polish) => (
            <div key={polish} className="flex items-center space-x-2">
              <Checkbox id={polish} />
              <Label
                htmlFor={polish}
                className="text-sm text-foreground cursor-pointer"
              >
                {polish}
              </Label>
            </div>
          ))}
        </CollapsibleContent>
      </Collapsible>

      {/* Occasion */}
      <Collapsible defaultOpen>
        <CollapsibleTrigger className="flex w-full items-center justify-between py-2">
          <span className="font-medium text-foreground">Occasion</span>
          <ChevronDown className="h-4 w-4 text-muted-foreground" />
        </CollapsibleTrigger>
        <CollapsibleContent className="space-y-3 pt-4">
          {filters.occasion.map((occasion) => (
            <div key={occasion} className="flex items-center space-x-2">
              <Checkbox id={occasion} />
              <Label
                htmlFor={occasion}
                className="text-sm text-foreground cursor-pointer"
              >
                {occasion}
              </Label>
            </div>
          ))}
        </CollapsibleContent>
      </Collapsible>

      {/* Gemstone */}
      <Collapsible defaultOpen>
        <CollapsibleTrigger className="flex w-full items-center justify-between py-2">
          <span className="font-medium text-foreground">Gemstone</span>
          <ChevronDown className="h-4 w-4 text-muted-foreground" />
        </CollapsibleTrigger>
        <CollapsibleContent className="space-y-3 pt-4">
          {filters.gemstone.map((stone) => (
            <div key={stone} className="flex items-center space-x-2">
              <Checkbox id={stone} />
              <Label
                htmlFor={stone}
                className="text-sm text-foreground cursor-pointer"
              >
                {stone}
              </Label>
            </div>
          ))}
        </CollapsibleContent>
      </Collapsible>
    </div>
  );
};

export default ProductFilters;
