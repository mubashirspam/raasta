"use client";

// <a> that fires a trackEvent() on click — usable from server components.
import React from "react";
import { trackEvent } from "../utils/analytics";

type Props = React.AnchorHTMLAttributes<HTMLAnchorElement> & {
  event: string;
  eventProps?: Record<string, string | number | boolean | undefined>;
};

export function TrackedLink({ event, eventProps, onClick, ...rest }: Props) {
  return (
    <a
      {...rest}
      onClick={(e) => {
        trackEvent(event, eventProps);
        onClick?.(e);
      }}
    />
  );
}
