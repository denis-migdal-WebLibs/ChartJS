import { Properties } from "MWL@2026/modules/Reactive/Collections/Properties";
import { ScaleBaseDescriptors } from "./@core/ScaleBase";
import { Value } from "MWL@2026/modules/Reactive/Property";

const CategoryScale = Properties({
    ...ScaleBaseDescriptors,
    labels: Value<readonly string[]|null>(null),
});

type CategoryScale = InstanceType<typeof CategoryScale>;
export {CategoryScale};

// plugin...

import {registerComponent, WithComponent } from "../@core";

registerComponent("CategoryScale", CategoryScale);

declare module "../../Chart" {
    interface Chart extends WithComponent<"CategoryScale", typeof CategoryScale> {}
}