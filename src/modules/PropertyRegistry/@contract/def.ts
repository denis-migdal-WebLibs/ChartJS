import { RawDataPoints } from "Chart@2026/models/components/datasets/@core/CurveParser";
import { ValueProperty } from "MWL@2026/modules/Reactive/Property";

export type PropertyRegistry = {
    getProperty<Type extends keyof PropertyTypes, Name extends string>(name: `${Type}:${Name}`): ValueProperty<PropertyTypes[Type]>
}

//TODO...
export interface PropertyTypes {
    "Color": string;
    "RawDataPoints": RawDataPoints
}