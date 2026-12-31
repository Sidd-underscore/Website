import { PixelIcon } from "@/components/ui/pixel-icon";
import { cn, twoDigits } from "@/lib/utils";

const NUDGE = {
  previous:
    "motion-safe:group-hover:-translate-x-0.75 motion-safe:group-active:-translate-x-1.5",
  next: "motion-safe:group-hover:translate-x-0.75 motion-safe:group-active:translate-x-1.5",
};

function StepButton({ icon, label, disabled, onClick }) {
  return (
    <button
      type="button"
      aria-disabled={disabled}
      onClick={disabled ? undefined : onClick}
      className="group text-paper hover:bg-row-hover aria-disabled:text-edge flex size-8 cursor-pointer items-center justify-center aria-disabled:cursor-default aria-disabled:hover:bg-transparent"
    >
      <PixelIcon
        name={icon}
        label={label}
        className={cn(
          "ease-step motion-safe:transition-[translate] motion-safe:duration-100",
          !disabled && NUDGE[icon],
        )}
      />
    </button>
  );
}

export function Stepper({
  label,
  index,
  count,
  description,
  loops = false,
  quiet = false,
  onStep,
}) {
  return (
    <div className="pixel flex shrink-0 items-center">
      <StepButton
        icon="previous"
        label={`Previous ${label}`}
        disabled={!loops && index === 0}
        onClick={() => onStep(-1)}
      />
      <p
        aria-live={quiet ? "off" : "polite"}
        className="text-muted min-w-14 text-center"
      >
        <span aria-hidden="true">
          {twoDigits(index + 1)}/{twoDigits(count)}
        </span>
        <span className="sr-only">
          {`${label} ${index + 1} of ${count}`}
          {description ? `: ${description}` : null}
        </span>
      </p>
      <StepButton
        icon="next"
        label={`Next ${label}`}
        disabled={!loops && index === count - 1}
        onClick={() => onStep(1)}
      />
    </div>
  );
}
