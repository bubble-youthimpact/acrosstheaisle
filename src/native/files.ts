/** Sharing, opening PDFs and printing through Android's own screens. */
import { FileOpener } from "@capacitor-community/file-opener";
import { registerPlugin } from "@capacitor/core";
import { Directory, Filesystem } from "@capacitor/filesystem";
import { Share } from "@capacitor/share";

import { isNative } from "./shell";

interface PrinterPlugin {
  print: (options: { name: string }) => Promise<void>;
}
const Printer = registerPlugin<PrinterPlugin>("Printer");

async function toBase64(blob: Blob): Promise<string> {
  const url = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      resolve(String(reader.result));
    };
    reader.onerror = () => {
      reject(reader.error ?? new Error("read failed"));
    };
    reader.readAsDataURL(blob);
  });
  return url.slice(url.indexOf(",") + 1);
}

async function cache(name: string, data: string): Promise<string> {
  const { uri } = await Filesystem.writeFile({ path: name, data, directory: Directory.Cache });
  return uri;
}

function downloadInBrowser(href: string, name: string): void {
  const link = document.createElement("a");
  link.download = name;
  link.href = href;
  link.click();
}

/** Closing Android's share sheet counts as an error in the plugin; it isn't one to the reader. */
async function openShareSheet(options: Parameters<typeof Share.share>[0]): Promise<void> {
  try {
    await Share.share(options);
  } catch (error) {
    if (!(error instanceof Error && /cancel/iu.test(error.message))) {
      throw error;
    }
  }
}

export async function shareImage(dataUrl: string, name: string, text: string): Promise<void> {
  if (!isNative) {
    downloadInBrowser(dataUrl, name);
    return;
  }
  const uri = await cache(name, dataUrl.slice(dataUrl.indexOf(",") + 1));
  await openShareSheet({ text, files: [uri] });
}

export async function shareText(title: string, text: string): Promise<void> {
  await openShareSheet({ title, text, dialogTitle: title });
}

async function lessonUri(path: string, name: string): Promise<string> {
  const response = await fetch(path);
  if (!response.ok) {
    throw new Error(`Missing ${path}`);
  }
  return cache(name, await toBase64(await response.blob()));
}

export async function openLesson(path: string, name: string): Promise<void> {
  if (!isNative) {
    window.open(path);
    return;
  }
  await FileOpener.open({ filePath: await lessonUri(path, name), contentType: "application/pdf" });
}

export async function shareLesson(path: string, name: string): Promise<void> {
  if (!isNative) {
    downloadInBrowser(path, name);
    return;
  }
  await openShareSheet({ files: [await lessonUri(path, name)] });
}

export async function printPage(name: string): Promise<void> {
  if (isNative) {
    await Printer.print({ name });
  } else {
    window.print();
  }
}
