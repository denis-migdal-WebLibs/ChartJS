import { ChartType } from "chart.js";
import { Properties } from "MWL@2026/modules/Reactive/Collections/Properties";
import { Value, Computed, Affixed } from "MWL@2026/modules/Reactive/Property";
import { CurveParser, RawDataPoints } from "./@core/CurveParser";
import { TooltipLabel } from "../plugins/Tooltips";
import { Datalabel } from "../plugins/Datalabels";
import { PropertyRegistry } from "Chart@2026/modules/PropertyRegistry";

const Dataset = Properties({
    type      : Value<ChartType>("scatter"),
    data      : Value<RawDataPoints>([]),
    parsedData: Computed(["data"], CurveParser),
    color     : Value("black"),

    tooltip  : Value<TooltipLabel>(null),
    datalabel: Value<Datalabel   >(null),

    meta     : Affixed(PropertyRegistry)
});

type Dataset = InstanceType<typeof Dataset>;
export {Dataset};