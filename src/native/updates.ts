/**
 * Keeps the app in step with the website. Every publish puts a zip of the site at SITE_URL/app/; the app
 * fetches a newer one in the background and switches to it the next time it is reopened. If a new version
 * fails to start, the updater goes back to the last one that worked.
 */
import { App } from "@capacitor/app";
import { CapacitorUpdater } from "@capgo/capacitor-updater";
import { z } from "zod";

import { SITE_URL } from "@/lib/site";

import { isNative } from "./shell";

const latestSchema = z.object({
  /** Build time in seconds; larger is newer. */
  build: z.number(),
  file: z.string().regex(/^[\w.-]+\.zip$/u),
  sha256: z.string(),
  /** Oldest installed app (Android version code) able to run this version. */
  minAppBuild: z.number(),
});

const RECHECK_MS = 10 * 60 * 1000;
let checkedAt = 0;
let fetched = __BUILD_ID__;

async function check(): Promise<void> {
  if (Date.now() - checkedAt < RECHECK_MS) {
    return;
  }
  checkedAt = Date.now();
  try {
    const response = await fetch(`${SITE_URL}/app/latest.json?t=${checkedAt}`, { cache: "no-store" });
    const latest = latestSchema.parse(await response.json());
    const { build } = await App.getInfo();
    if (latest.build <= fetched || Number(build) < latest.minAppBuild) {
      return;
    }
    const { bundles } = await CapacitorUpdater.list();
    const kept = bundles.find((item) => item.version === String(latest.build) && item.status !== "error" && item.status !== "downloading");
    const bundle = kept ?? await CapacitorUpdater.download({
      url: `${SITE_URL}/app/${latest.file}`,
      version: String(latest.build),
      checksum: latest.sha256,
    });
    await CapacitorUpdater.next({ id: bundle.id });
    fetched = latest.build;
  } catch {
    // Offline, or nothing published yet: carry on with the version on the phone.
  }
}

/**
 * Switches to an update that finished downloading last time, before anything is drawn. The updater does this by
 * itself when the app goes to the background, but not when the app was closed outright.
 * @returns True when the page is about to reload into the update.
 */
export async function switchToDownloaded(): Promise<boolean> {
  if (!isNative) {
    return false;
  }
  try {
    const next = await CapacitorUpdater.getNextBundle();
    if (next === null || next.status === "error" || !(Number(next.version) > __BUILD_ID__)) {
      return false;
    }
    await CapacitorUpdater.set({ id: next.id });
    return true;
  } catch {
    return false;
  }
}

export async function startUpdates(): Promise<void> {
  if (!isNative) {
    return;
  }
  await CapacitorUpdater.notifyAppReady();
  void App.addListener("resume", () => {
    void check();
  });
  void check();
}
