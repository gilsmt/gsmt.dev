"use client";

import { useLocale } from "gt-next";
import { useMemo } from "react";
import { useBrowserTime } from "@/components/hooks/use-browser-time";

const Today = () => {
    const locale = useLocale();
    const month = useMemo(
        () =>
            new Intl.DateTimeFormat(locale, { month: "long", timeZone: "UTC" }),
        [locale]
    );
    const date = useBrowserTime((now) =>
        Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())
    );

    if (date === null) {
        return "—";
    }

    const day = String(new Date(date).getUTCDate()).padStart(2, "0");
    return `${month.format(date)} ${day}`;
};

export { Today };
