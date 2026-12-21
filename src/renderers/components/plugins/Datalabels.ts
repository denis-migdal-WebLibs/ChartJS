import { Chart } from "chart.js";
import { ChartDatalabels, Datalabel, DatalabelCallback, DatalabelContext } from "Chart@2026/models/components/plugins/Datalabels";
import { ObjectTemplate, ObjectUpdater, sharedObject } from "Chart@2026/modules/object";
import { defineRenderer } from "Chart@2026/modules/renderers";
import { DatasetObject } from "Chart@2026/modules/renderers/@contract/@types";

import ChartDataLabels, { Context } from 'chartjs-plugin-datalabels';
import { NO_VALUE } from "MWL@2026/modules/@types";
Chart.register(ChartDataLabels);

class DatalabelsContextAdapter implements DatalabelContext {

    protected value  !: {x: number, y: number};
    protected context!: Context

    get meta() {
        return (this.context.dataset as DatasetObject).meta;
    }

    private static instance = new DatalabelsContextAdapter();

    static call(
                    fct: DatalabelCallback,
                    value: {x: number, y: number},
                    context: Context) {
        
        this.instance.context = context;
        this.instance.value   = value;

        const result = fct(this.instance);

        this.instance.context = NO_VALUE;
        this.instance.value   = NO_VALUE;

        return result;
    }
}


const DatalabelsConfigTemplate = sharedObject({
        borderRadius: 4,
        font: { weight: 'bold' as const },
        color      : (_context: Context): string => {
            //TODO...
            return 'white';
        },
        backgroundColor: (context: Context): string => {
            // context.dataset.pointBackgroundColor ??
            return context.dataset.backgroundColor as string
                ?? 'black';
        },
        formatter: (value: {x: number, y: number}, context: Context) => {
            let datalabel: Datalabel = (context.dataset as any).plugins.datalabel;

            if( typeof datalabel === "function")
                datalabel = DatalabelsContextAdapter.call(
                                                            datalabel,
                                                            value,
                                                            context
                                                        );

            if(    datalabel === undefined
                || datalabel === null
                || datalabel === "")
                return null;
            
            return datalabel;
        }
        //TODO: onHover/onClick
    });

type DatalabelsConfig = typeof DatalabelsConfigTemplate;

const DatalabelsLifeCycle = {

    attach: (target: Chart, chartComponentConfig: DatalabelsConfig) => {
        target.options.plugins!.datalabels = chartComponentConfig;
    },
    detach: (target: Chart) => {
        delete target.options.plugins!.datalabels;
    }
}

defineRenderer( ChartDatalabels,
    ObjectTemplate(DatalabelsConfigTemplate),
    ObjectUpdater ({}),
    DatalabelsLifeCycle
);