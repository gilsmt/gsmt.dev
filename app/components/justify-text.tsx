"use client";

import type { Line, Prepared } from "fast-justify";
import {
    breakLines,
    getLineText,
    InvalidInputError,
    prepare,
} from "fast-justify";
import type { ComponentPropsWithoutRef } from "react";
import { useEffect, useRef, useState } from "react";

const JustifyText = ({ children, ...props }: ComponentPropsWithoutRef<"p">) => {
    const ref = useRef<HTMLParagraphElement>(null);
    const text = typeof children === "string" ? children : "";

    const [layout, setLayout] = useState<{
        text: string;
        prepared: Prepared;
        lines: Line[];
    } | null>(null);

    // biome-ignore lint/correctness/useExhaustiveDependencies: Typography props can change the line breaks without resizing the paragraph.
    useEffect(() => {
        const paragraph = ref.current;
        if (!(paragraph && text.trim())) {
            return;
        }

        const context = document.createElement("canvas").getContext("2d");
        if (!context) {
            return;
        }

        context.fontKerning = "none";
        context.textRendering = "optimizeSpeed";
        let width = 0;

        const flush = () => {
            const css = getComputedStyle(paragraph);
            if (
                width <= 0 ||
                css.direction !== "ltr" ||
                css.writingMode !== "horizontal-tb" ||
                css.whiteSpaceCollapse !== "collapse" ||
                css.textTransform !== "none"
            ) {
                setLayout(null);
                return;
            }

            context.font = `${css.fontStyle} ${css.fontWeight} ${css.fontSize} ${css.fontFamily}`;
            try {
                const prepared = prepare(
                    text,
                    (word) => context.measureText(word).width
                );
                const { lines } = breakLines(prepared, width, {
                    hangPunctuation: 0,
                    hangQuotes: 0,
                });
                const fits =
                    lines.length > 1 &&
                    lines.every((line) => line.residual >= -0.5);
                setLayout(fits ? { text, prepared, lines } : null);
            } catch (error) {
                if (!(error instanceof InvalidInputError)) {
                    throw error;
                }
                setLayout(null);
            }
        };

        const observer = new ResizeObserver(([{ contentRect }]) => {
            const { width: nextWidth } = contentRect;
            if (nextWidth !== width) {
                width = nextWidth;
                flush();
            }
        });

        observer.observe(paragraph);
        document.fonts.addEventListener("loadingdone", flush);

        return () => {
            observer.disconnect();
            document.fonts.removeEventListener("loadingdone", flush);
        };
    }, [props.className, props.dir, props.style, text]);

    const content =
        layout?.text === text
            ? layout.lines.map((line) => (
                  <span
                      className="not-first:before:whitespace-pre not-first:before:content-['\A']"
                      key={`${line.start}:${line.startOffset ?? 0}`}
                      style={{
                          fontFeatureSettings: "normal",
                          fontKerning: "none",
                          fontVariantLigatures: "none",
                          letterSpacing: line.letterSpacing,
                          whiteSpace: "nowrap",
                          wordSpacing: line.wordSpacing,
                      }}
                  >
                      {getLineText(layout.prepared, line)}
                      {!line.isLast && line.endOffset === undefined ? " " : ""}
                  </span>
              ))
            : children;

    return (
        <p {...props} ref={ref}>
            {content}
        </p>
    );
};

export { JustifyText };
