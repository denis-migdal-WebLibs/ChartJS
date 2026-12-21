import { defineRenderer } from "Chart@2026/modules/renderers";
import { LinearScale } from "Chart@2026/models";
import { ObjectTemplate, ObjectUpdater, sharedObject } from "Chart@2026/modules/object";
import { ScaleLifeCycle, ScaleUpdater } from "./@core";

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
        ...ScaleUpdater,
        position: (scale, value) => {
            if( value === null) {
                //TODO: auto from name ??? (circular logic ???)
                delete scale.position;
                return;
            }
            scale.position = value;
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
    ScaleLifeCycle
);