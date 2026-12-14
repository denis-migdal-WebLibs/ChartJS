//TODO: move define to module...

import { defineRenderer } from "Chart@2026/modules/renderers";
import { CategoryScale } from "Chart@2026/models";
import { ObjectTemplate, ObjectUpdater, sharedObject } from "Chart@2026/modules/object";
import { Chart, ScaleOptions, CategoryScale as CS } from "chart.js";
Chart.register(CS);

type CategoryScaleCfg = ScaleOptions<"category"> & {name: string|null};

defineRenderer(
    CategoryScale,
    ObjectTemplate({
        name  : null,
        type  : "category",
        offset: true,
        grid  : sharedObject({ offset: true })
    }),
    ObjectUpdater({
        name(target, value) {
            target.name = value;
        },
        display: (target, value) => {
            target.display  = value;
        },
        // ----
        position: (scale, value) => {
            if( value === null) {
                delete scale.position;
                return;
            }
            scale.position = value;

            // added...
            scale.reverse = value === "left" || value === "right";
            if( scale.reverse ) {
                scale.ticks = CatTicks;
            } else {
                delete scale.ticks;
            }
        },
        labels: (scale, value) => {
            if(value === null) {
                // not sure what labels = null means...
                delete scale.labels;
                return;
            }
            scale.labels = value as any; // needs RW.
        }
    }),
    // LifeCycle...
    {
        attach: (target: Chart, scaleConfig: CategoryScaleCfg) => {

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
        detach: (target: Chart, scaleConfig: CategoryScaleCfg) => {
            delete target.options.scales![scaleConfig.name!];
        }
    }
);

const CatTicks = {
    padding: 0,
    align: 'start',
    crossAlign: 'center',
    maxRotation: 90,
    minRotation: 90
} as const;