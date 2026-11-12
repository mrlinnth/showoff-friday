import { getActionContext } from "astro:actions";
import { defineMiddleware } from "astro:middleware";
import { loadSessionUser } from "./lib/auth";

const LOGIN_PATH = "/login";

// Built assets and the favicon need no login (the login page uses them).
function isPublicAsset(pathname: string): boolean {
  return pathname.startsWith("/_astro/") || pathname === "/favicon.ico";
}

export const onRequest = defineMiddleware(async (context, next) => {
  const { pathname } = context.url;
  if (isPublicAsset(pathname)) return next();

  // Astro runs form actions after this middleware, so the page would render
  // with the old user. Run logout here instead and send the person to /login.
  const actionContext = getActionContext(context);
  const { action } = actionContext;
  if (action?.calledFrom === "form" && action.name === "auth.logout") {
    actionContext.setActionResult(
      action.name,
      actionContext.serializeActionResult(await action.handler()),
    );
    return context.redirect(LOGIN_PATH);
  }

  const user = await loadSessionUser(context.session);
  context.locals.user = user;

  if (pathname === LOGIN_PATH) {
    return user ? context.redirect("/") : next();
  }
  if (!user) return context.redirect(LOGIN_PATH);

  if (
    (pathname === "/admin" || pathname.startsWith("/admin/")) &&
    !user.isAdmin
  ) {
    return context.rewrite("/403");
  }
  return next();
});
