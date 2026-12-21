import { Cstr } from "MWL@2026/modules/@types";
import { Chart as _Chart } from "../../Chart";

/* test */
export type WithComponent<NAME extends string, T extends Cstr<any>> = 
  Record<`create${NAME}`, (...args: ConstructorParameters<T>) => InstanceType<T>>
& Record<`add${NAME}`   , (...args: ConstructorParameters<T>) => _Chart>;

function addMethod<T extends Cstr<any>>(Klass : T,
                                        key   : string|symbol,
                                        method: (this: InstanceType<T>, ...args:any[]) => any
                                    ) {
    Klass.prototype[key] = method;
}

export function registerComponent<T extends Cstr<any, any>>(name: string, Klass: T) {

    addMethod(_Chart, `create${name}`, function(...args) {
        const dataset = new Klass(...args);
        this.components.add(dataset);
        return dataset;
    });

    addMethod(_Chart, `add${name}`, function(...args: any[]) {
        // @ts-expect-error
        this[`create${name}`](...args as any);
        return this;
    })
}

export function registerSingletonComponent<T extends Cstr<any, any>>(name: string, Klass: T) {

    addMethod(_Chart, `create${name}`, function(...args) {

        __ASSERT__(
            this.components.elements.find( (v) => v instanceof Klass) !== null,
            "Component already registered !"
        );
    
        const dataset = new Klass(...args);
        this.components.add(dataset);
        return dataset;
    });

    addMethod(_Chart, `add${name}`, function(...args: any[]) {
        // @ts-expect-error
        this[`create${name}`](...args as any);
        return this;
    })
}