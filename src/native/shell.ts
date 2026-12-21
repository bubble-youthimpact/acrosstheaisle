/** Hooks the app into the phone: back button, external links and the keyboard. */
import { App } from "@capacitor/app";
import { Browser } from "@capacitor/browser";
import { Capacitor } from "@capacitor/core";
import { Haptics, ImpactStyle, NotificationType } from "@capacitor/haptics";
import { Keyboard } from "@capacitor/keyboard";

import type { AnyRouter } from "@tanstack/react-router";

import { TABS } from "@/components/site/nav-links";

export const isNative = Capacitor.isNativePlatform();

export function tap(): void {
  void Haptics.impact({ style: ImpactStyle.Light }).catch(() => {});
}

export function celebrate(): void {
  void Haptics.notification({ type: NotificationType.Success }).catch(() => {});
}

/** A screen can claim the back button (the quiz steps back one question). */
let backHandler: (() => void) | null = null;

export function claimBack(handler: () => void): () => void {
  backHandler = handler;
  return () => {
    if (backHandler === handler) {
      backHandler = null;
    }
  };
}

/** Goes back like the Android back button does; returns false on the Home tab, where there is nowhere left to go. */
export function goBack(router: AnyRouter): boolean {
  const path = router.state.location.pathname;
  if (backHandler !== null) {
    backHandler();
    return true;
  }
  if (path === "/") {
    return false;
  }
  if (TABS.some((tab) => tab.to === path)) {
    void router.navigate({ to: "/" });
  } else if (router.history.canGoBack()) {
    router.history.back();
  } else {
    void router.navigate({ to: "/" });
  }
  return true;
}

export function startNative(router: AnyRouter): void {
  document.addEventListener("click", (event) => {
    const link = event.target instanceof Element ? event.target.closest("a[href^='http']") : null;
    if (link instanceof HTMLAnchorElement && link.origin !== window.location.origin) {
      event.preventDefault();
      void Browser.open({ url: link.href, toolbarColor: "#0f1c33" });
    }
  });
  if (!isNative) {
    return;
  }
  void App.addListener("backButton", () => {
    if (!goBack(router)) {
      void App.minimizeApp();
    }
  });
  void Keyboard.addListener("keyboardWillShow", () => {
    document.documentElement.classList.add("keyboard-open");
  });
  void Keyboard.addListener("keyboardWillHide", () => {
    document.documentElement.classList.remove("keyboard-open");
  });
}
