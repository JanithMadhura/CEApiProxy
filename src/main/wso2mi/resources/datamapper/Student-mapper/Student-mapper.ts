declare var DM_PROPERTIES: any;

/*
* title : "root",
* inputType : "JSON",
*/
interface Root {
    E02: {
        batch: string
        url: string
        count: number
    }
    e02a: {
        batch: string
        url: string
        count: number
    }
    E04: {
        batch: string
        url: string
        count: number
    }
    E05: {
        batch: string
        url: string
        count: number
    }
    E06: {
        batch: string
        url: string
        count: number
    }
    E07: {
        batch: string
        url: string
        count: number
    }
    E08: {
        batch: string
        url: string
        count: number
    }
    E10: {
        batch: string
        url: string
        count: number
    }
    E11: {
        batch: string
        url: string
        count: number
    }
    E12: {
        batch: string
        url: string
        count: number
    }
    E13: {
        batch: string
        url: string
        count: number
    }
    E14: {
        batch: string
        url: string
        count: number
    }
    E15: {
        batch: string
        url: string
        count: number
    }
    E16: {
        batch: string
        url: string
        count: number
    }
    E17: {
        batch: string
        url: string
        count: number
    }
    E18: {
        batch: string
        url: string
        count: number
    }
    E19: {
        batch: string
        url: string
        count: number
    }
    E20: {
        batch: string
        url: string
        count: number
    }
    E21: {
        batch: string
        url: string
        count: number
    }
    E22: {
        batch: string
        url: string
        count: number
    }
    E23: {
        batch: string
        url: string
        count: number
    }
    E96: {
        batch: string
        url: string
        count: number
    }
    E97: {
        batch: string
        url: string
        count: number
    }
    E99: {
        batch: string
        url: string
        count: number
    }
}

/*
* title : "root",
* outputType : "JSON",
*/
interface OutputRoot {
    responce: string
    data: unknown[]
}



/**
 * functionName : map_S_root_S_root
 * inputVariable : inputroot
*/
export function mapFunction(input: Root): OutputRoot {
    const result: unknown[] = [];

    // List of all known keys in a more maintainable way
    const codes = [
        "E02", "e02a", "E04", "E05", "E06", "E07", "E08", "E10",
        "E11", "E12", "E13", "E14", "E15", "E16", "E17", "E18",
        "E19", "E20", "E21", "E22", "E23", "E96", "E97", "E99"
    ];

    for (const code of codes) {
        
        const item = (input as any)[code];

        if (item && typeof item === 'object' && 'batch' in item) {
            result.push({
                code: code,           
                batch: item.batch,
                url: item.url,
                count: Number(item.count) || 0   // ensure it's number
            });
        }
    }

    return {
        responce: result.length > 0 ? "success" : "no_data",
        data: result
    };
}

function mapRootToUnknownArray(input: Root): unknown[] {
    return [];
}
