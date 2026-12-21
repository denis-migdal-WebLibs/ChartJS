import { NULL_ARRAY } from "MWL@2026/modules/@types";
import { Properties } from "MWL@2026/modules/Reactive/Collections/Properties";
import { Line } from "./Line";
import { Computed, Constant, Value } from "MWL@2026/modules/Reactive/Property";

class HLineComputer {

    readonly cache = [
                        {x: Number.NEGATIVE_INFINITY, y: 0},
                        {x: Number.POSITIVE_INFINITY, y: 0}
                    ];

    compute(data: null|number) {

        if(data === null)
            return NULL_ARRAY;

        this.cache[0].y = data;
        this.cache[1].y = data;

        return this.cache;
    }
}

const HLine = Properties({
        ...Line.Descriptors,
        data      : Value<number|null>(null),
        // /!\ il faut préciser le type dans le calcul.
        parsedData: Computed(["data"], HLineComputer),
        showPoints: Constant<boolean>(false),
    });

type HLine = InstanceType<typeof HLine>;
export {HLine};

// plugin...

import {registerComponent, WithComponent } from "../@core";

registerComponent("HLine", HLine);

declare module "../../Chart" {
    interface Chart extends WithComponent<"HLine", typeof HLine> {}
}