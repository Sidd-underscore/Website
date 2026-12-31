"use client";

import { useEffect } from "react";
import { ErrorMessage, StatusScreen, TestCard } from "@/components/site/status";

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
        <ErrorMessage code={error?.digest} onRetry={tryAgain}>
          This page hit an error while loading. Try it again, or go back to the
          index.
        </ErrorMessage>
      </StatusScreen>
    </>
  );
}
