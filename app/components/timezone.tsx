"use client";

import { T, useLocale } from "gt-next";
import type { ReactNode } from "react";
import { useMemo } from "react";
import { Clock } from "@/components/clock";
import { useBrowserTime } from "@/components/hooks/use-browser-time";

const DEFAULT_TIMEZONE = "Europe/Madrid";

const Timezone = () => {
    const time = useBrowserTime((now) => now);

    if (time === null) {
        return <TimezoneLoading />;
    }

    const localTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone;

    return (
        <section className="container mt-20 grid w-full gap-6 md:grid-cols-2">
            <TimezoneCard
                heading={<T>Your timezone</T>}
                time={time}
                timeZone={localTimezone}
            />
            <TimezoneCard
                heading={<T>My timezone</T>}
                time={time}
                timeZone={DEFAULT_TIMEZONE}
            />
        </section>
    );
};

const TimezoneLoading = () => (
    <section
        aria-hidden
        className="container mt-20 grid w-full gap-6 md:grid-cols-2"
    >
        <div className="border-border h-24 rounded-xl border" />
        <div className="border-border h-24 rounded-xl border" />
    </section>
);

const TimezoneCard = ({
    heading,
    time,
    timeZone,
}: {
    heading: ReactNode;
    time: Date;
    timeZone: string;
}) => {
    const locale = useLocale();

    const formatters = useMemo(
        () => ({
            clock: new Intl.DateTimeFormat("en-US", {
                hour: "numeric",
                hourCycle: "h23",
                minute: "numeric",
                second: "numeric",
                timeZone,
                timeZoneName: "short",
            }),
            date: new Intl.DateTimeFormat(locale, {
                day: "2-digit",
                month: "short",
                timeZone,
                weekday: "short",
                year: "numeric",
            }),
            time: new Intl.DateTimeFormat(locale, {
                hour: "numeric",
                hour12: true,
                minute: "2-digit",
                timeZone,
            }),
        }),
        [locale, timeZone]
    );

    const parts = formatters.clock.formatToParts(time);
    const hour = parts.find(({ type }) => type === "hour")?.value;
    const minute = parts.find(({ type }) => type === "minute")?.value;
    const second = parts.find(({ type }) => type === "second")?.value;
    const abbreviation = parts.find(
        ({ type }) => type === "timeZoneName"
    )?.value;

    return (
        <div className="flex w-full flex-col space-y-2">
            <h3 className="text-muted-foreground truncate text-xs font-semibold">
                {heading}
            </h3>
            <div className="flex items-center justify-between gap-2 rounded-xl border p-3">
                <div className="flex items-center space-x-3">
                    <Clock
                        hour={Number(hour)}
                        minute={Number(minute)}
                        second={Number(second)}
                    />
                    <div className="flex flex-col space-y-1">
                        <span className="text-muted-foreground text-xs font-medium">
                            {timeZone}
                        </span>
                        <span className="text-muted-foreground/75 text-xs">
                            ({abbreviation})
                        </span>
                    </div>
                </div>
                <div className="flex flex-col space-y-0.5">
                    <span className="text-muted-foreground/90 text-xs font-medium">
                        {formatters.time.format(time)}
                    </span>
                    <span className="text-muted-foreground/75 truncate text-xs">
                        {formatters.date.format(time)}
                    </span>
                </div>
            </div>
        </div>
    );
};

export { Timezone, TimezoneLoading as TimezoneSkeleton };
