import { Properties } from "MWL@2026/modules/Reactive/Collections/Properties";
import { Constant } from "MWL@2026/modules/Reactive/Property";
import { Dataset } from "./Dataset";

const Bars = Properties({
    ...Dataset.Descriptors,
    type      : Constant<"bar">("bar"),
});

type Bars = InstanceType<typeof Bars>;
export {Bars};

// plugin...

import {registerComponent, WithComponent } from "../@core";

registerComponent("Bars", Bars);

declare module "../../Chart" {
    interface Chart extends WithComponent<"Bars", typeof Bars> {}
}