import { Bars } from "Chart@2026/models/components";
import { defineDatasetRenderer } from "Chart@2026/modules/renderers";
import { ObjectTemplate, ObjectUpdater } from "Chart@2026/modules/object";
import { ChartDataset } from "chart.js";
import { DatasetEffects, DatasetTemplateObject } from "./Dataset";
import { PropertiesShape } from "MWL@2026/modules/Reactive/Property/@contract/@types/WithProperties";
import { DatasetExtraProps } from "Chart@2026/modules/renderers/@contract/@types";

import {Chart, BarController, BarElement} from 'chart.js';
Chart.register(BarElement, BarController);

export type BarsDataset = ChartDataset<"bar"> & DatasetExtraProps;
export type BarsData    = PropertiesShape<Bars>;

// @ts-expect-error
export const BarsTemplateObject: BarsDataset = {
        ...DatasetTemplateObject,
        borderWidth       : 0,
        barPercentage     : 1,
        categoryPercentage: 1,
        // for linear scale ?
        grouped   : false,
        // dataset.barThickness = "flex"; // not working properly ?
        parsing   : false,
        normalized: true
    }

defineDatasetRenderer( Bars,
    ObjectTemplate<BarsDataset>(BarsTemplateObject),
    ObjectUpdater<BarsData, BarsDataset>(DatasetEffects)
);