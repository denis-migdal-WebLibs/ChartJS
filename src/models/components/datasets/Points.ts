import { Properties } from "MWL@2026/modules/Reactive/Collections/Properties";
import { Constant } from "MWL@2026/modules/Reactive/Property";
import { Dataset } from "./Dataset";

const Points = Properties({
    ...Dataset.Descriptors,
    type      : Constant<"scatter">("scatter")
});

type Points = InstanceType<typeof Points>;
export {Points};

// plugin...

import {registerComponent, WithComponent } from "../@core";

registerComponent("Points", Points);

declare module "../../Chart" {
    interface Chart extends WithComponent<"Points", typeof Points> {}
}