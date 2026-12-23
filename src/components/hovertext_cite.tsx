import type React from "preact/compat";
import type { ReactNode } from "preact/compat"

type CiteProps = {
    children?: ReactNode;
}

export function Cite({children}: CiteProps = {}) {
    return <h5 class="w-full text-left">
        Source: {children}
    </h5>
}