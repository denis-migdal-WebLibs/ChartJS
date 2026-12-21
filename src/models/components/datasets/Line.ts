import { Properties } from "MWL@2026/modules/Reactive/Collections/Properties";
import { Constant, Value } from "MWL@2026/modules/Reactive/Property";
import { Dataset } from "./Dataset";

const Line = Properties({
    ...Dataset.Descriptors,
    type      : Constant<"scatter">("scatter"),
    showPoints: Value   <boolean>  (false),
});

type Line = InstanceType<typeof Line>;
export {Line};

// plugin...

import {registerComponent, WithComponent } from "../@core";

registerComponent("Line", Line);

declare module "../../Chart" {
    interface Chart extends WithComponent<"Line", typeof Line> {}
}