import { useEffect } from "react";

export function usePageTitle(pageName: string) {
  useEffect(() => {
    document.title = `NYAMPIH - ${pageName}`;
    return () => {
      document.title = "NYAMPIH";
    };
  }, [pageName]);
}
