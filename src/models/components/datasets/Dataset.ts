import { ChartType } from "chart.js";
import { Properties } from "MWL@2026/modules/Reactive/Collections/Properties";
import { Value, Computed, Meta } from "MWL@2026/modules/Reactive/Property";
import { CurveParser, RawDataPoints } from "./@core/CurveParser";
import { TooltipLabel } from "../plugins/Tooltips";
import { Datalabel } from "../plugins/Datalabels";

const Dataset = Properties({
    type      : Value<ChartType>("scatter"),
    data      : Value<RawDataPoints>([]),
    parsedData: Computed(["data"], CurveParser),
    color     : Value("black"),

    meta     : Meta(),
    tooltip  : Value<TooltipLabel>(null),
    datalabel: Value<Datalabel   >(null),
});

type Dataset = InstanceType<typeof Dataset>;
export {Dataset};

// =============

declare module "MWL@2026/modules/PropertyRegistry/@contract/def" {
    interface PropertyTypes {
        "RawDataPoints": RawDataPoints
    }
}

import {PropertyRegistryDefaults} from "MWL@2026/modules/PropertyRegistry";
import { NULL_ARRAY } from "MWL@2026/modules/@types";

PropertyRegistryDefaults["RawDataPoints"] = NULL_ARRAY;