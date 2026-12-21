import { Points } from "Chart@2026/models/components";
import { defineDatasetRenderer } from "Chart@2026/modules/renderers";
import { ObjectTemplate, ObjectUpdater } from "Chart@2026/modules/object";
import { ChartDataset } from "chart.js";
import { DatasetEffects, DatasetTemplateObject } from "./Dataset";
import { PropertiesShape } from "MWL@2026/modules/Reactive/Property/@contract/@types/WithProperties";
import { DatasetExtraProps } from "Chart@2026/modules/renderers/@contract/@types";

export type PointsDataset = ChartDataset<"scatter"> & DatasetExtraProps;
export type PointsData    = PropertiesShape<Points>;

export const LineTemplateObject: PointsDataset = {
        ...DatasetTemplateObject,
        borderWidth: 2,
        parsing    : false as const,
        normalized : true
    }

defineDatasetRenderer( Points,
    ObjectTemplate<PointsDataset>(LineTemplateObject),
    ObjectUpdater<PointsData, PointsDataset>(DatasetEffects)
);