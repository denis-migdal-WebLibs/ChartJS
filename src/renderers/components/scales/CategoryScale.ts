import { defineRenderer } from "Chart@2026/modules/renderers";
import { CategoryScale } from "Chart@2026/models";
import { ObjectTemplate, ObjectUpdater, sharedObject } from "Chart@2026/modules/object";
import { Chart, ScaleOptions, CategoryScale as CS } from "chart.js";
import { ScaleLifeCycle, ScaleUpdater } from "./@core";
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
        ...ScaleUpdater,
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
        labels: (scale: CategoryScaleCfg, value) => {
            if(value === null) {
                // not sure what labels = null means...
                delete scale.labels;
                return;
            }
            scale.labels = value as any; // needs RW.
        }
    }),
    ScaleLifeCycle
);

const CatTicks = {
    padding: 0,
    align: 'start',
    crossAlign: 'center',
    maxRotation: 90,
    minRotation: 90
} as const;