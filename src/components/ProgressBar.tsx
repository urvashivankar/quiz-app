import { memo } from "react";

type ProgressBarProps = {
    value: number;
};

function ProgressBarComponent({ value }: ProgressBarProps) {
    return (
        <div className="h-1 overflow-hidden rounded-full bg-white/10">
            <div
                className="h-1 rounded-full bg-emerald-300 transition-all duration-500"
                style={{ width: `${Math.max(0, Math.min(100, value))}%` }}
            />
        </div>
    );
}

const ProgressBar = memo(ProgressBarComponent);
export default ProgressBar;
