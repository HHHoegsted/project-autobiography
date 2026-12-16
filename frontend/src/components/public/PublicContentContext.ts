import { createContext, useContext } from "react";
import type { PublicContent } from "./PublicContent";

export type PublicContentState =
  | { status: "loading"; data: null }
  | { status: "error"; data: null }
  | { status: "ready"; data: PublicContent };

export const publicContentContext = createContext<PublicContentState | null>(
  null,
);

/** Read the shared public content state for a route page. */
export function usePublicContent(): PublicContentState {
  const state = useContext(publicContentContext);
  if (!state) {
    throw new Error(
      "usePublicContent must be used within PublicContentProvider",
    );
  }
  return state;
}
