import { NULL_ARRAY } from "MWL@2026/modules/@types";
import { Properties } from "MWL@2026/modules/Reactive/Collections/Properties";
import { Line } from "./Line";
import { Computed, Constant, Value } from "MWL@2026/modules/Reactive/Property";

class VLineComputer {

    readonly cache = [
                        {x: 0, y: Number.NEGATIVE_INFINITY},
                        {x: 0, y: Number.POSITIVE_INFINITY}
                    ];

    compute(data: null|number) {

        if(data === null)
            return NULL_ARRAY;

        this.cache[0].x = data;
        this.cache[1].x = data;

        return this.cache;
    }
}

const VLine = Properties({
        ...Line.Descriptors,
        data      : Value<number|null>(null),
        // /!\ il faut préciser le type dans le calcul.
        parsedData: Computed(["data"], VLineComputer),
        showPoints: Constant<boolean>(false),
    });

type VLine = InstanceType<typeof VLine>;
export {VLine};

// plugin...

import {registerComponent, WithComponent } from "../@core";

registerComponent("VLine", VLine);

declare module "../../Chart" {
    interface Chart extends WithComponent<"VLine", typeof VLine> {}
}