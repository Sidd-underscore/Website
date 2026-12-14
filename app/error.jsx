"use client";

import NextLink from "next/link";
import { useEffect } from "react";
import { StatusScreen, TestCard } from "@/components/site/status";
import { buttonClass } from "@/components/site/text";

export default function Error({ error, retry, reset }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  const tryAgain = retry ?? reset;

  return (
    <>
      <title>Something broke / Sidd</title>
      <StatusScreen
        number={500}
        color="red"
        title="Something broke"
        numeral={<TestCard />}
      >
        <p className="max-w-[52ch] text-body-lg leading-snug">
          This page hit an error while loading. Try it again, or go back to
          the index.
        </p>
        {error?.digest ? (
          <p className="pixel text-mute">
            ERROR CODE <span className="text-paper">{error.digest}</span>
          </p>
        ) : null}
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => tryAgain()}
            className={buttonClass("solid", "red")}
          >
            Try again
          </button>
          <NextLink href="/" className={buttonClass("outline")}>
            Back to the index
          </NextLink>
        </div>
      </StatusScreen>
    </>
  );
}
