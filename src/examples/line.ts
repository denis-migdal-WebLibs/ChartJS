import { CategoryScale, Line, LinearScale } from "Chart@2026/models";
import { Chart } from "Chart@2026/models/Chart";
import { ChartDatalabels } from "Chart@2026/models/components/plugins/Datalabels";
//import { HLine } from "Chart@2026/models/components/datasets/HLine";
import { ChartTooltips } from "Chart@2026/models/components/plugins/Tooltips";

export default function(chart: Chart) {

    chart.components.add( new ChartTooltips({
        direction: "x",
        title: (arg) => {
            return arg.test;
        }
    }) );

    chart.components.add( new CategoryScale({
        labels  : ["A", "B", "C"]
    }))

    chart.components.add( new ChartDatalabels());

    //chart.components.add(new HLine({data: 0.75});

    chart.addLine({
        data : [{x: 0, y:1}, {x: 0.5, y: 1}, {x: 1, y:0}],
        color: "red",
        tooltip: (arg) => arg.test,
        //datalabel: "ok",
    });

    const line = new Line({
        data : [{x: 0, y:0}, {x: 0.5, y: 1}, {x: 1, y:1}],
        color: "blue",
    });

    line.color = "green";

    chart.addComponent(line);
}