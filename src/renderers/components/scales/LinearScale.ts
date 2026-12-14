//TODO: move define to module...

import { defineRenderer } from "Chart@2026/modules/renderers";
import { LinearScale } from "Chart@2026/models";
import { ObjectTemplate, ObjectUpdater, sharedObject } from "Chart@2026/modules/object";
import { Chart, ScaleOptions } from "chart.js";

type LinearScaleCfg = ScaleOptions<"linear"> & {name: string|null};

defineRenderer(
    LinearScale,
    ObjectTemplate({
        name       : null,
        type       : "linear",
        offset     : false,
        grid       : sharedObject({ offset: false }),
        beginAtZero: true,
    }),
    ObjectUpdater({
        name(target, value) {
            target.name = value;
        },
        position: (scale, value) => {
            if( value === null) {
                //TODO: auto from name ??? (circular logic ???)
                delete scale.position;
                return;
            }
            scale.position = value;
        },
        display: (target, value) => {
            target.display  = value;
        },
        min(target, value) {
            if( value === null) {
                delete target.min;
                return;
            }
            target.min = value;
        },
        max(target, value) {
            if( value === null) {
                delete target.max;
                return;
            }
            target.max = value;
        }
    }),
    // LifeCycle...
    {
        attach: (target: Chart, scaleConfig: LinearScaleCfg) => {

            if( scaleConfig.name === null || scaleConfig.name === "") {
                const pos = scaleConfig.position;
                if( pos === undefined || pos === "top" || pos === "bottom" )
                    scaleConfig.name = "x";
                else if(pos === "left" || pos === "right")
                    scaleConfig.name = "y";
                else
                    __ASSERT__(false, "can't deduce scale name from position " + pos);
            }

            __ASSERT__(!(scaleConfig.name in target.options.scales!),
                        `Scale of the same name ${scaleConfig.name} already registered !`);

            target.options.scales![scaleConfig.name!] = scaleConfig;
        },
        detach: (target: Chart, scaleConfig: LinearScaleCfg) => {
            delete target.options.scales![scaleConfig.name!];
        }
    }
);

/*
import { Constant, Value } from "MWL@2026/modules/Reactive/Property";
import { BaseScale, createScaleClass } from "./core";
import { WithComponent } from "Chart@2026/core/registerComponent";

import {Chart, LinearScale} from 'chart.js';
Chart.register(LinearScale);

const LScale = createScaleClass({
    name: "LinearScale",
    chartObject: ,
    properties: {
        ...BaseScale.properties,
        type    : Constant<"linear">("linear"),
        position: Value<null|"left"|"right"|"bottom"|"top">(null),
        min     : Value<number|null>(null),
        max     : Value<number|null>(null),
    },
    bindings  : {
        position: (scale, value) => { //TODO: auto ?
            if( value === null) {
                delete scale.position;
                return;
            }
            scale.position = value;
        },
        min: (scale, value) => {
            if( value === null) {
                delete scale.min;
                return;
            }
            scale.min = value;
        },
        max: (scale, value) => {
            if( value === null) {
                delete scale.max;
                return;
            }
            scale.max = value;
        },
    }
});

export default LScale;


declare module "../Chart/Controller" {
    interface ChartController extends WithComponent<typeof LScale> {}
}
*/

/*

// agnostic.
export function createScaleClass<
                    N    extends string,
                    T    extends Record<string, any>,
                    P    extends PropertiesDescriptors<T>,
                    B    extends Partial<PropertiesBindings<
                                            NoInfer<T>,
                                            ScaleOptions<NoInfer<T["type"]>>
                                        >>,
                >(options: 
                    Omit<   CreateComponentOptions<N, T, P, ScaleOptions<NoInfer<T["type"]>>, B>,
                            "attach"|"detach"
                        >) {

    return createComponentClass({
        ...options,
    });
}


export const BaseScale = {
    properties: {
        type    : Constant<ScaleType>("linear"),
        display : Value<boolean>(true),
    },
    bindings: {
        type: (scale: ScaleOptions<ScaleType>, value: ScaleType) => {
            scale.type = value;
        },
        display: (scale: ScaleOptions<ScaleType>, value: boolean) => {
            scale.display  = value;
        }
    }
}
*/