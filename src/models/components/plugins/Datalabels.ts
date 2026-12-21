import { Properties } from "MWL@2026/modules/Reactive/Collections/Properties";

const ChartDatalabels = Properties({});

type ChartDatalabels = InstanceType<typeof ChartDatalabels>;
export {ChartDatalabels};

//TODO: populate
export type DatalabelContext = {
    readonly meta: PropertyRegistry;
};

export type DatalabelCallback = (ctx: DatalabelContext) => string|null;

export type Datalabel = null|string|DatalabelCallback;

// plugin...

import {registerSingletonComponent, WithComponent } from "../@core";
import { PropertyRegistry } from "Chart@2026/modules/PropertyRegistry";

registerSingletonComponent("Datalabels", ChartDatalabels);

declare module "../../Chart" {
    interface Chart extends WithComponent<"Datalabels", typeof ChartDatalabels> {}
}