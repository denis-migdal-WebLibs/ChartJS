import { Constant, Value } from "MWL@2026/modules/Reactive/Property";

export const ScaleBaseDescriptors = {
    name    : Constant<string|null>(null), // changing name is a pain.
    display : Value<boolean>(true),
    position: Value<null|"left"|"right"|"bottom"|"top">(null),
}