import { NULL_ARRAY } from "MWL@2026/modules/@types";
import { PropertyRegistry, PropertyTypes } from "../@contract/def";
import { ValueProperty } from "MWL@2026/modules/Reactive/Property";

const PropertyRegistry = class implements PropertyRegistry {

    protected properties: Record<string, ValueProperty<any>> = {};

    getProperty<Type extends keyof PropertyTypes, Name extends string>(
                                            name: `${Type}:${Name}`
                                        ): ValueProperty<PropertyTypes[Type]> {

        const property = this.properties[name];
        if( property !== undefined )
            return property as ValueProperty<PropertyTypes[Type]>;

        const type = typename(name);

        return this.properties[name] = new ValueProperty(defaults[type]);
    }
}

function typename<Type extends keyof PropertyTypes>(
                                            name: `${Type}:${string}`
                                        ): Type {

    const idx = name.indexOf(":");

    return name.slice(0, idx) as Type;
}

const defaults = {
    "Color": "black",
    "RawDataPoints": NULL_ARRAY,
}

export {PropertyRegistry};