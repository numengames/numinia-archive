// SPDX-FileCopyrightText: 2026 Numen Games S.L.
// SPDX-License-Identifier: MIT
//
// The one place the installable is published from. To release a file, set the
// `url` of its system (and, if wanted, `version`, `size`, `sha256`): the button
// on /download turns on by itself. While `url` is null the button stays off.
export interface Download {
  id: "linux" | "windows" | "macos";
  name: string;
  icon: string;
  url: string | null;
  comingSoon?: boolean;
  version?: string;
  size?: string;
  sha256?: string;
}

export const DOWNLOADS: readonly Download[] = [
  { id: "linux", name: "Linux", icon: "linux-logo", url: null },
  { id: "windows", name: "Windows", icon: "windows-logo", url: null },
  { id: "macos", name: "macOS", icon: "apple-logo", url: null, comingSoon: true },
];

export type DownloadAction =
  | { enabled: true; href: string; label: string }
  | { enabled: false; label: string };

export function downloadAction(d: Download): DownloadAction {
  if (d.url) return { enabled: true, href: d.url, label: `Download for ${d.name}` };
  return { enabled: false, label: d.comingSoon ? "Coming soon" : "Not published yet" };
}

/** Where the header's Download goes. */
export const DOWNLOAD_HREF = "/download";
export const PLATFORM_SOURCE_URL = "https://github.com/numengames/numinia-platform";
