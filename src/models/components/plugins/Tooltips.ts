import { Properties } from "MWL@2026/modules/Reactive/Collections/Properties";
import { Value } from "MWL@2026/modules/Reactive/Property";

export type Direction = "x" | "xy" | "y";

/////
// TooltipCtx
/////

//TODO: populate
export type TooltipTitleContext = {
   //readonly meta: PropertyRegistry;
};
export type TooltipTitleCallback = (items: TooltipTitleContext) => string|null;
export type TooltipTitle = null|string|TooltipTitleCallback;

//////
// Tooltip Label
/////

//TODO: populate
export type TooltipLabelContext = {
    readonly meta: PropertyRegistry;
};

type TooltipLabelCallback = (item: TooltipLabelContext) => string|null;
export type TooltipLabel = null|string|TooltipLabelCallback;

const ChartTooltips = Properties({
    direction: Value<Direction>("xy"),
    title    : Value<TooltipTitle>(null)
});

type ChartTooltips = InstanceType<typeof ChartTooltips>;
export {ChartTooltips};

// plugin...

import {registerSingletonComponent, WithComponent } from "../@core";
import { PropertyRegistry } from "Chart@2026/modules/PropertyRegistry";

registerSingletonComponent("Tooltips", ChartTooltips);

declare module "../../Chart" {
    interface Chart extends WithComponent<"Tooltips", typeof ChartTooltips> {}
}