import { LinearScale } from "./LinearScale";
import { CategoryScale } from "./CategoryScale";

export {
    LinearScale,
    CategoryScale
};

//TODO: idéalement le calculer...
export type ScaleComponent = LinearScale|CategoryScale;