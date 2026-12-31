export function Toolbar({ ref, children }) {
  return (
    <div
      ref={ref}
      className="border-edge flex flex-wrap items-center gap-2 border-b-2 border-dotted pb-3"
    >
      {children}
    </div>
  );
}
