export * from "./datasets";
export * from "./scales";
export * from "./plugins";

import { DatasetComponent } from "./datasets";
import { ScaleComponent   } from "./scales";
import { PluginComponent  } from "./plugins";

export type ChartComponent = DatasetComponent|PluginComponent|ScaleComponent;