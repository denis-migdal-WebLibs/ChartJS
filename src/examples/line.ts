import { Line } from "Chart@2026/models";
import { Chart } from "Chart@2026/models/Chart";
import { registry } from "MWL@2026/modules/PropertyRegistry";
//import { HLine } from "Chart@2026/models/components/datasets/HLine";

export default function(chart: Chart) {

    chart.addCategoryScale({
        labels  : ["A", "B", "C"]  
    });

    chart.addDatalabels();
    chart.addTooltips({
        direction: "x",
    });


    chart.addHLine({data: 0.75});
    chart.addVLine({data: 0.75});

    chart.addLine({
        data : [{x: 0, y:1}, {x: 0.5, y: 1}, {x: 1, y:0}],
        color: "red",
        meta : registry({}).setText("test", "ok!"),
        tooltip: (arg) => {
            return arg.meta.getText("test");
            //return arg.meta.getProperty("Text:test").get();
        },
    });

    chart.addPoints({
        data : [{x: 0, y:1}, {x: 0.5, y: 1}, {x: 1, y:0}],
        color: "green",
        //tooltip: (arg) => arg.test,
        //datalabel: "ok",
    });

    chart.addBars({data: [1,2,3], color: "yellow"});

    const line = new Line({
        data : [{x: 0, y:0}, {x: 0.5, y: 1}, {x: 1, y:1}],
        color: "blue",
    });

    line.color = "green";

    chart.addComponent(line);
}