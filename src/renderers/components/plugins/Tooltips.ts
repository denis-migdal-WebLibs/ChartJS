import { Chart, ChartOptions, ChartTypeRegistry, CoreInteractionOptions, InteractionMode, Tooltip, TooltipItem } from 'chart.js';
import { ChartTooltips, Direction, TooltipLabel, TooltipLabelContext, TooltipTitle, TooltipTitleCallback, TooltipTitleContext } from 'Chart@2026/models/components/plugins/Tooltips';
import { ObjectTemplate, ObjectUpdater, sharedObject } from 'Chart@2026/modules/object';
import { defineRenderer } from 'Chart@2026/modules/renderers';
import { DatasetObject } from 'Chart@2026/modules/renderers/@contract/@types';

import {NO_VALUE, NULL_OP} from "MWL@2026/modules/@types";

Chart.register(Tooltip);

//////
// Reused adapter
//////

type TooltipItemCtx = TooltipItem<keyof ChartTypeRegistry>;

class TooltipContextAdapter implements TooltipTitleContext {
    protected context!: TooltipItemCtx[];

    private static instance = new TooltipContextAdapter();

    static call(fct: TooltipTitleCallback, ctx: TooltipItemCtx[]) {
        this.instance.context = ctx;

        const result = fct(this.instance);

        this.instance.context = NO_VALUE;

        return result;
    }
}

class TooltipItemContextAdapter implements TooltipLabelContext {
    protected context!: TooltipItemCtx;

    static instance = new TooltipItemContextAdapter();

    get meta() {
        return (this.context.dataset as unknown as DatasetObject).meta;
    }

    static get(context: TooltipItemCtx) {
        this.instance.context = context;
        return this.instance;
    }
}

/////
// Config
/////

type TooltipOptions =
    NonNullable<NonNullable<ChartOptions["plugins"]>["tooltip"]> & {callbacks: NonNullable<NonNullable<NonNullable<ChartOptions["plugins"]>["tooltip"]>["callbacks"]>};

const Font = sharedObject({ family: 'Courier New' });

export const TooltipConfigTemplate = {
    hover  : {
        mode     : "point" as InteractionMode,
        intersect: true
    } as Partial<CoreInteractionOptions>,
    tooltip: {
        enabled  : true,
        titleFont: Font,
        bodyFont : Font,

        // we don't need filter, callback.label do the filtering by returning
        // null or "" or undefined.
        callbacks: {
            title: NULL_OP,
            label: (item: TooltipItemCtx) => {

                let tooltip: TooltipLabel = (item.dataset as any).plugins?.tooltip;

                if( typeof tooltip === "function")
                    tooltip = tooltip( TooltipItemContextAdapter.get(item) );

                if( tooltip === undefined || tooltip === null )
                    return "";
                
                return tooltip;
            }
        },

        mode: "point" as InteractionMode,
        intersect: true
    } as TooltipOptions
};

type TooltipConfig = typeof TooltipConfigTemplate;

//////
// Effects
//////

const TooltipConfigEffects = {
    direction: (chartObject: TooltipConfig, value: Direction) => {
        let mode: InteractionMode | Direction = value;
        if( mode === "xy") mode = "point";

        chartObject.hover.mode      = chartObject.tooltip.mode      = mode;
        chartObject.hover.intersect = chartObject.tooltip.intersect = mode === "point";
    },
    title: (chartObject: TooltipConfig, title: TooltipTitle) => {
        // we don't care if we recreate a function at each update as tooltip should not be updated frequently.
        if( title === null)
            chartObject.tooltip.callbacks!.title = NULL_OP;
        else if( typeof title === "string")
            chartObject.tooltip.callbacks!.title = () => title;
        else
            chartObject.tooltip.callbacks!.title = (item) => {
                const res = TooltipContextAdapter.call(title, item);
                if( res === null ) return;
                return res;
            };
        }
}

//////
// LifeCycle
//////

const TooltipsLifeCycle = {
    attach(target: Chart, chartComponentConfig: TooltipConfig) {
        target.options.hover            = chartComponentConfig.hover;
        target.options.plugins!.tooltip = chartComponentConfig.tooltip;
    },
    detach(target: Chart) {
        delete target.options.hover;
        delete target.options.plugins!.tooltip;
    }
}

defineRenderer( ChartTooltips,
    ObjectTemplate(TooltipConfigTemplate),
    ObjectUpdater (TooltipConfigEffects),
    TooltipsLifeCycle
);

/*
declare module "../Chart/Controller" {
    interface ChartController {
        setTooltip(options: TooltipsOptions): ChartController;
    }
}

ChartController.prototype.setTooltip = function(options: TooltipsOptions) {

    const tooltip = this.find<InstanceType<typeof Tooltips>>("tooltip");

    if( tooltip === null) {
        this.register("tooltip", new Tooltips(options) );
    } else {
        updateProperties(tooltip, options);
    }
    return this;
}
*/