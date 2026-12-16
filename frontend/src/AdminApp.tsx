import { useEffect, useState } from "react";
import { AdminLogin } from "./components/admin/AdminLogin";
import { ContentReadiness } from "./components/admin/ContentReadiness";
import { ContentPreview } from "./components/admin/ContentPreview";
import ContentEditor, {
  type AdminSection,
} from "./components/admin/ContentEditor";

export default function AdminApp() {
  const [authenticated, setAuthenticated] = useState(false);
  const [path, setPath] = useState(() => globalThis.location.pathname);

  useEffect(() => {
    const handlePopState = () => setPath(globalThis.location.pathname);
    globalThis.addEventListener("popstate", handlePopState);
    return () => globalThis.removeEventListener("popstate", handlePopState);
  }, []);

  const section = path.match(
    /^\/admin\/(profile|education|competencies|links|employment|projects|content-readiness)$/,
  )?.[1];
  const previewPath = path.match(
    /^\/admin\/preview\/(education|employment|competency|project)\/[^/]+$/,
  )
    ? path
    : null;

  if (!authenticated) {
    return <AdminLogin onLogin={() => setAuthenticated(true)} />;
  }
  if (previewPath) {
    return (
      <ContentPreview
        path={previewPath}
        onLogout={() => setAuthenticated(false)}
      />
    );
  }
  if (section === "content-readiness") {
    return <ContentReadiness onLogout={() => setAuthenticated(false)} />;
  }
  return (
    <ContentEditor
      onLogout={() => setAuthenticated(false)}
      section={(section as AdminSection | undefined) ?? "profile"}
    />
  );
}
