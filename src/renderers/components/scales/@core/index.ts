import { Chart, ScaleOptions } from "chart.js";

type ScaleCfg = (ScaleOptions<"linear">|ScaleOptions<"category">)
                & {name: string|null};

export const ScaleUpdater = {
    name(target: ScaleCfg, value: string|null) {
        target.name = value;
    },
    display: (target: ScaleCfg, value: boolean) => {
        target.display  = value;
    },
}

export const ScaleLifeCycle = {
        attach: (target: Chart, scaleConfig: ScaleCfg) => {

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
        detach: (target: Chart, scaleConfig: ScaleCfg) => {
            delete target.options.scales![scaleConfig.name!];
        }
    };