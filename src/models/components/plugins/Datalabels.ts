import { Properties } from "MWL@2026/modules/Reactive/Collections/Properties";

const ChartDatalabels = Properties({});

type ChartDatalabels = InstanceType<typeof ChartDatalabels>;
export {ChartDatalabels};

//TODO: populate
export type DatalabelContext = {
    readonly test: string;
};
export type DatalabelCallback = (ctx: DatalabelContext) => string|null;

export type Datalabel = null|string|DatalabelCallback;

/*
// =================== PLUGIN =========================
declare module "../Chart/Controller" {
    interface ChartController {
        setDatalabels(): ChartController;
    }
}

ChartController.prototype.setDatalabels = function() {

    const zoom = this.find<InstanceType<typeof Datalabels>>("datalabels");

    if( zoom === null) {
        this.register("datalabels", new Datalabels() );
    } else {
        
    }
    return this;
}
*/