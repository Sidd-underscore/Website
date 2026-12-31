import { cn } from "@/lib/utils";
import { Label } from "@/components/site/text";


export function Facts({ className, ...props }) {
  return (
    <dl
      className={cn(
        "border-edge grid grid-cols-[6.5rem_minmax(0,1fr)] gap-x-4 gap-y-2 border-y-2 border-dotted py-4",
        className,
      )}
      {...props}
    />
  );
}


export function Fact({ label, plain = false, className, children }) {
  return (
    <>
      <Label as="dt">{label}</Label>
      <dd className={cn("text-paper", !plain && "pixel uppercase", className)}>
        {children}
      </dd>
    </>
  );
}
