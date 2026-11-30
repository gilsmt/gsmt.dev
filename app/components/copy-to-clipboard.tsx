"use client";

import { Slot } from "@radix-ui/react-slot";
import copy from "copy-to-clipboard";
import { T } from "gt-next";
import type { ComponentProps } from "react";
import { useEffect, useRef, useState } from "react";

const CopyToClipboard = ({
    value,
    ...props
}: ComponentProps<typeof Slot> & { value: string }) => {
    const [feedback, setFeedback] = useState<"idle" | "copied" | "failed">(
        "idle"
    );
    const latestAttempt = useRef(0);
    const resetTimer = useRef<number | undefined>(undefined);

    useEffect(
        () => () => {
            latestAttempt.current += 1;
            window.clearTimeout(resetTimer.current);
        },
        []
    );

    const copyHandler = async () => {
        latestAttempt.current += 1;
        const attempt = latestAttempt.current;
        window.clearTimeout(resetTimer.current);
        setFeedback("idle");

        const copied = await copy(value).catch(() => false);
        if (attempt !== latestAttempt.current) {
            return;
        }

        setFeedback(copied ? "copied" : "failed");
        resetTimer.current = window.setTimeout(() => setFeedback("idle"), 2000);
    };

    return (
        <>
            <Slot
                title="copy"
                {...props}
                data-copy-status={feedback}
                onClick={copyHandler}
            />
            <span aria-live="polite" className="sr-only">
                {feedback === "copied" && <T>Copied</T>}
                {feedback === "failed" && <T>Could not copy</T>}
            </span>
        </>
    );
};

export { CopyToClipboard };
