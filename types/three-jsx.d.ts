/* eslint-disable @typescript-eslint/no-explicit-any */

// Global JSX augmentation for @react-three/fiber elements.
// React 19 moved JSX types into the React namespace, so we
// must augment both the global JSX and React.JSX namespaces.

import type { ThreeElements } from "@react-three/fiber";

declare module "react" {
  namespace JSX {
    interface IntrinsicElements extends ThreeElements {}
  }
}

declare global {
  namespace JSX {
    interface IntrinsicElements extends ThreeElements {}
  }
}

export {};
