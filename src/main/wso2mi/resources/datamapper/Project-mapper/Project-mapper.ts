declare var DM_PROPERTIES: any;

/*
* title : "root",
* inputType : "JSON",
*/
interface Root {
    "3yp": {
        code: string
        title: string
        description: string
        type: string
        page_url: string
        api_url: string
    }
    "4yp": {
        code: string
        title: string
        description: string
        type: string
        page_url: string
        api_url: string
    }
    co543: {
        code: string
        title: string
        description: string
        type: string
        page_url: string
        api_url: string
    }
    co544: {
        code: string
        title: string
        description: string
        type: string
        page_url: string
        api_url: string
    }
    "6sp": {
        code: string
        title: string
        description: string
        type: string
        page_url: string
        api_url: string
    }
    co225: {
        code: string
        title: string
        description: string
        type: string
        page_url: string
        api_url: string
    }
    co226: {
        code: string
        title: string
        description: string
        type: string
        page_url: string
        api_url: string
    }
    co227: {
        code: string
        title: string
        description: string
        type: string
        page_url: string
        api_url: string
    }
    co326: {
        code: string
        title: string
        description: string
        type: string
        page_url: string
        api_url: string
    }
    co328: {
        code: string
        title: string
        description: string
        type: string
        page_url: string
        api_url: string
    }
    co502: {
        code: string
        title: string
        description: string
        type: string
        page_url: string
        api_url: string
    }
    co542: {
        code: string
        title: string
        description: string
        type: string
        page_url: string
        api_url: string
    }
}

/*
* title : "root",
* outputType : "JSON",
*/
interface OutputRoot {
    response: string
    data: unknown[]
}



/**
 * functionName : map_S_root_S_root
 * inputVariable : inputroot
*/
export function mapFunction(input: Root): OutputRoot {
    const result = mapRootToArray(input);

    return {
        response: result.length > 0 ? "success" : "no_data",
        data: result
    };
}

function mapRootToArray(input: Root): Array<{
    key: string;
    code: string;
    title: string;
    description: string;
    type: string;
    page_url: string;
    api_url: string;
}> {
    const entries: Array<[string, any]> = [
        ["3yp", input["3yp"]],
        ["4yp", input["4yp"]],
        ["6sp", input["6sp"]],
        ["co225", input.co225],
        ["co226", input.co226],
        ["co227", input.co227],
        ["co326", input.co326],
        ["co328", input.co328],
        ["co502", input.co502],
        ["co542", input.co542],
        ["co543", input.co543],
        ["co544", input.co544],
    ];

    return entries
        .filter(([, item]) => item && typeof item === "object" && "code" in item)
        .map(([key, item]) => ({
            key,                    // original property name ("co542", "3yp", etc.)
            code: item.code ?? "",
            title: item.title ?? "",
            description: item.description ?? "",
            type: item.type ?? "",
            page_url: item.page_url ?? "",
            api_url: item.api_url ?? ""
        }))
        // sort
        .sort((a, b) => a.code.localeCompare(b.code));
}

function mapRootToUnknownArray(input: Root): unknown[] {
    return [];
}
