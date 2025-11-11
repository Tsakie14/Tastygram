declare module 'react-dom/client' {
  import { ReactNode } from 'react';

  export function createRoot(container: Element | DocumentFragment): {
    render(children: ReactNode): void;
    // Add other methods if needed
  };
}