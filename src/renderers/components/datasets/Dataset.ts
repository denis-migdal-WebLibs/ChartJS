import { Dataset, ParsedDataPoints } from "Chart@2026/models/components";
import { Datalabel } from "Chart@2026/models/components/plugins/Datalabels";
import { TooltipLabel } from "Chart@2026/models/components/plugins/Tooltips";
import { ObjectTemplate, ObjectUpdater } from "Chart@2026/modules/object/";
import { defineDatasetRenderer } from "Chart@2026/modules/renderers";
import { DatasetObject } from "Chart@2026/modules/renderers/@contract/@types";
import { mutable } from "MWL@2026/modules/@types";
import { ChartTypeRegistry, Point } from "chart.js";

export const DatasetEffects = {
    type (dataset: DatasetObject, type: keyof ChartTypeRegistry) {
        dataset.type = type;
    },
    color(dataset: DatasetObject, color: string) {
        dataset.borderColor = dataset.backgroundColor = color;
    },
    parsedData(dataset: DatasetObject, parsedData: ParsedDataPoints) {
        // ChartJS requires it to be RW.
        dataset.data = mutable(parsedData);
    },
    tooltip: (dataset: DatasetObject, tooltip: TooltipLabel) => {
        dataset.plugins.tooltip = tooltip;
    },
    datalabel: (dataset: DatasetObject, datalabel: Datalabel) => {
        dataset.plugins.datalabel = datalabel;
    },
};

export const DatasetTemplateObject = {
    data: [] as Point[],
    plugins: {}
};

defineDatasetRenderer( Dataset,
    ObjectTemplate(DatasetTemplateObject),
    ObjectUpdater<Dataset, DatasetObject>(DatasetEffects)
);