import "@fontsource-variable/fraunces/opsz.css";
import "@fontsource-variable/source-sans-3";
import "./fonts.css";
import "./styles.css";

import { SplashScreen } from "@capacitor/splash-screen";
import { createRouter, RouterProvider } from "@tanstack/react-router";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { loadStore } from "@/native/store";
import { isNative, startNative } from "@/native/shell";
import { startUpdates, switchToDownloaded } from "@/native/updates";

import { routeTree } from "./routeTree.gen";

const router = createRouter({ routeTree, scrollRestoration: true });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

async function start(): Promise<void> {
  document.documentElement.classList.add(isNative ? "is-app" : "is-web");
  if (await switchToDownloaded()) {
    return;
  }
  await loadStore();
  const root = document.getElementById("root");
  if (root === null) {
    return;
  }
  createRoot(root).render(
    <StrictMode>
      <RouterProvider router={router} />
    </StrictMode>,
  );
  startNative(router);
  // A timer, not an animation frame: Android draws no frames while the splash screen covers the page.
  setTimeout(() => {
    void SplashScreen.hide();
    void startUpdates();
  }, 50);
}

void start();
