import { Properties } from "MWL@2026/modules/Reactive/Collections/Properties";
import { ScaleBaseDescriptors } from "./@core/ScaleBase";
import { Value } from "MWL@2026/modules/Reactive/Property";

const LinearScale = Properties({
    ...ScaleBaseDescriptors,
    min     : Value<number|null>(null),
    max     : Value<number|null>(null),
});

type LinearScale = InstanceType<typeof LinearScale>;
export {LinearScale};

// plugin...

import {registerComponent, WithComponent } from "../@core";

registerComponent("LinearScale", LinearScale);

declare module "../../Chart" {
    interface Chart extends WithComponent<"LinearScale", typeof LinearScale> {}
}