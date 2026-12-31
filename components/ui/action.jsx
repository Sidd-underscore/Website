import NextLink from "next/link";

export function NewTabHint() {
  return <span className="sr-only"> (opens in a new tab)</span>;
}

export function Action({ href, newTab = false, children, ...props }) {
  if (!href) {
    return (
      <button type="button" {...props}>
        {children}
      </button>
    );
  }
  if (newTab) {
    return (
      <a href={href} target="_blank" rel="noreferrer" {...props}>
        {children}
        <NewTabHint />
      </a>
    );
  }
  if (/^(https?:|mailto:)/.test(href)) {
    return (
      <a href={href} {...props}>
        {children}
      </a>
    );
  }
  return (
    <NextLink href={href} {...props}>
      {children}
    </NextLink>
  );
}
