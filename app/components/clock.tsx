const HOUR_HAND_DEG_PER_HOUR = 30; // 360° / 12 hours = 30° per hour.
const HOUR_HAND_DEG_PER_MINUTE = 0.5; // 30° spread over 60 minutes = 0.5° per minute.
const MINUTE_HAND_DEG_PER_MINUTE = 6; // 360° / 60 minutes = 6° per minute.
const MINUTE_HAND_DEG_PER_SECOND = 0.1; // 6° spread over 60 seconds = 0.1° per second.
const SECOND_HAND_DEG_PER_SECOND = 6; // 360° / 60 seconds = 6° per second.

const Clock = ({
    hour,
    minute,
    second,
}: {
    hour: number;
    minute: number;
    second: number;
}) => {
    const hourAngle =
        (hour % 12) * HOUR_HAND_DEG_PER_HOUR +
        minute * HOUR_HAND_DEG_PER_MINUTE;

    const minuteAngle =
        minute * MINUTE_HAND_DEG_PER_MINUTE +
        second * MINUTE_HAND_DEG_PER_SECOND;

    const secondAngle = second * SECOND_HAND_DEG_PER_SECOND;

    return (
        <div className="border-muted-foreground bg-muted relative size-6 rounded-full border-2 border-dotted opacity-50">
            <div
                className="bg-foreground absolute bottom-1/2 left-1/2 z-30 h-1.5 w-px origin-bottom"
                style={{
                    transform: `translateX(-50%) rotate(${hourAngle}deg)`,
                }}
            />
            <div
                className="bg-foreground absolute bottom-1/2 left-1/2 z-20 h-2 w-px origin-bottom"
                style={{
                    transform: `translateX(-50%) rotate(${minuteAngle}deg)`,
                }}
            />
            <div
                className="bg-destructive absolute bottom-1/2 left-1/2 z-10 h-2 w-px origin-bottom"
                style={{
                    transform: `translateX(-50%) rotate(${secondAngle}deg)`,
                }}
            />
        </div>
    );
};

export { Clock };
