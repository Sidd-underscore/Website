"use client";

import { useEffect } from "react";
import { ErrorMessage } from "@/components/status/error-message";
import { StatusScreen } from "@/components/status/status-screen";
import { TestCard } from "@/components/status/test-card";

export default function Error({ error, retry }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <>
      <title>Something broke / Sidd</title>
      <StatusScreen
        number={500}
        color="red"
        title="Something broke"
        illustration={<TestCard />}
      >
        <ErrorMessage code={error?.digest} onRetry={retry}>
          This page hit an error while loading. Try it again, or go back to the
          index.
        </ErrorMessage>
      </StatusScreen>
    </>
  );
}
