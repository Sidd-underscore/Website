import { Button } from "@/components/ui/button";

export function ErrorMessage({ code, onRetry, children }) {
  return (
    <>
      <p className="text-body-large max-w-lg leading-snug">{children}</p>
      {code ? (
        <p className="pixel text-muted">
          ERROR CODE <span className="text-paper">{code}</span>
        </p>
      ) : null}
      <div className="flex flex-wrap gap-3">
        <Button color="red" onClick={() => onRetry()}>
          Try again
        </Button>
        <Button variant="outline" href="/">
          Back to the index
        </Button>
      </div>
    </>
  );
}
