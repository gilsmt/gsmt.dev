"use client";

import { T, Var } from "gt-next";
import { useBrowserTime } from "@/components/hooks/use-browser-time";

const Copyright = () => {
    const year = useBrowserTime((now) => now.getUTCFullYear());

    return (
        <span className="text-muted-foreground/60 text-[10px]">
            {year === null ? (
                <T>@ Gilberto. All rights reserved.</T>
            ) : (
                <T>
                    @ <Var>{year}</Var> GSMT. All rights reserved.
                </T>
            )}
        </span>
    );
};

export { Copyright };
