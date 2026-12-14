import { useMemo } from "react";
import {
  CambodiaDocument,
  GlobalDocument,
  PakistanDocument,
  ResourcesDocument,
} from "../../tina/__generated__/types";
import globalJson from "../../content/global/index.json";
import pakistanJson from "../../content/pakistan/index.json";
import cambodiaJson from "../../content/cambodia/index.json";
import resourcesJson from "../../content/resources/index.json";
import { SiteContext, usePageContent } from "./site";

/** Loads the content shared by every page (header, footer, menu, form, countries, resources). */
export function SiteContentProvider({ children }) {
  const global = usePageContent(GlobalDocument, "global", globalJson);
  const pakistan = usePageContent(PakistanDocument, "pakistan", pakistanJson);
  const cambodia = usePageContent(CambodiaDocument, "cambodia", cambodiaJson);
  const resources = usePageContent(ResourcesDocument, "resources", resourcesJson);
  const value = useMemo(
    () => ({ global, countries: [pakistan, cambodia], resources }),
    [global, pakistan, cambodia, resources],
  );
  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}
