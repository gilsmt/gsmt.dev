import { useSyncExternalStore } from "react";

const listeners = new Set<() => void>();
let time: Date | null = null;
let timer: number | undefined;

function tick() {
    const now = Date.now();
    time = new Date(now);
    timer = window.setTimeout(tick, 1000 - (now % 1000));
    for (const notify of listeners) {
        notify();
    }
}

function refreshWhenVisible() {
    if (document.visibilityState === "visible") {
        window.clearTimeout(timer);
        tick();
    }
}

function subscribe(notify: () => void) {
    listeners.add(notify);
    if (listeners.size === 1) {
        tick();
        document.addEventListener("visibilitychange", refreshWhenVisible);
    }

    return () => {
        listeners.delete(notify);
        if (listeners.size === 0) {
            window.clearTimeout(timer);
            document.removeEventListener(
                "visibilitychange",
                refreshWhenVisible
            );
            time = null;
        }
    };
}

const getServerSnapshot = () => null;

function useBrowserTime<T extends Date | number | string>(
    select: (now: Date) => T
) {
    return useSyncExternalStore(
        subscribe,
        () => (time === null ? null : select(time)),
        getServerSnapshot
    );
}

export { useBrowserTime };
