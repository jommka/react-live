declare module "*.svg?react" {
    import * as React from "react";
    const ReactComponent: React.FunctionComponent<
        React.SVGProps<SVGSVGElement> & { title?: string }
    >;
    export default ReactComponent;
}

declare module "*?url" {
    const src: string;
    export default src;
}

/// <reference types="vite/client" />

interface ImportMetaEnv {
    readonly VITE_PUBLIC_URL: string;
}

interface ImportMeta {
    readonly env: ImportMetaEnv;
}

declare const __API_URL__: string;