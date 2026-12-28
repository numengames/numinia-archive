// SPDX-FileCopyrightText: 2026 Numen Games S.L.
// SPDX-License-Identifier: MIT
//
// Where the header's Download goes. No installer is published yet, so it
// opens /download, which says so. The day one is published, set INSTALLER_URL.
export const INSTALLER_URL: string | null = null;
export const DOWNLOAD_HREF = INSTALLER_URL ?? "/download";
export const PLATFORM_SOURCE_URL = "https://github.com/numengames/numinia-platform";
