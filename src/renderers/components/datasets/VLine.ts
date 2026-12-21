import { VLine } from "Chart@2026/models/components/datasets/VLine";
import { ObjectTemplate, ObjectUpdater } from "Chart@2026/modules/object";
import { defineDatasetRenderer } from "Chart@2026/modules/renderers";
import { LineDataset, LineEffects, LineTemplateObject } from "./Line";
import { PropertiesShape } from "MWL@2026/modules/Reactive/Property/@contract/@types/WithProperties";

export type VLineData    = PropertiesShape<VLine>;

defineDatasetRenderer( VLine,
    ObjectTemplate<LineDataset>(LineTemplateObject),
    ObjectUpdater<VLineData, LineDataset>(LineEffects)
);