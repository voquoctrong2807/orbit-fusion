// SPDX-FileCopyrightText: OpenAI
// SPDX-License-Identifier: MIT

import { spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

import { EdgeProfileAction, EdgeProfileDiscovery } from '../common';

function defaultUserDataDirectory(): string {
  const localAppData = process.env.LOCALAPPDATA;
  if (!localAppData) {
    throw new Error('Windows Local AppData could not be located.');
  }

  return path.join(localAppData, 'Microsoft', 'Edge', 'User Data');
}

function registryExecutablePath(): string | undefined {
  if (process.platform !== 'win32') {
    return undefined;
  }

  for (const key of [
    'HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\App Paths\\msedge.exe',
    'HKLM\\Software\\Microsoft\\Windows\\CurrentVersion\\App Paths\\msedge.exe',
    'HKLM\\Software\\WOW6432Node\\Microsoft\\Windows\\CurrentVersion\\App Paths\\msedge.exe',
  ]) {
    const result = spawnSync('reg.exe', ['query', key, '/ve'], {
      encoding: 'utf8',
      windowsHide: true,
    });
    if (result.status !== 0) {
      continue;
    }

    const match = result.stdout.match(/\s+REG_SZ\s+(.+\.exe)\s*$/im);
    if (match && fs.existsSync(match[1])) {
      return path.resolve(match[1]);
    }
  }

  return undefined;
}

export function findEdgeExecutable(): string | undefined {
  const candidates = [
    process.env.PROGRAMFILES &&
      path.join(
        process.env.PROGRAMFILES,
        'Microsoft',
        'Edge',
        'Application',
        'msedge.exe'
      ),
    process.env['PROGRAMFILES(X86)'] &&
      path.join(
        process.env['PROGRAMFILES(X86)'],
        'Microsoft',
        'Edge',
        'Application',
        'msedge.exe'
      ),
    process.env.LOCALAPPDATA &&
      path.join(
        process.env.LOCALAPPDATA,
        'Microsoft',
        'Edge',
        'Application',
        'msedge.exe'
      ),
  ].filter((candidate): candidate is string => Boolean(candidate));

  return (
    candidates.find((candidate) => fs.existsSync(candidate)) ?? registryExecutablePath()
  );
}

function readProfileInfoCache(userDataDirectory: string): Record<string, unknown> {
  let state: unknown;
  try {
    state = JSON.parse(
      fs.readFileSync(path.join(userDataDirectory, 'Local State'), 'utf8')
    );
  } catch {
    throw new Error('Microsoft Edge profile metadata could not be read.');
  }

  const profile = (state as { profile?: Record<string, unknown> })?.profile;
  const infoCache = profile?.['info_cache'];
  return infoCache && typeof infoCache === 'object'
    ? (infoCache as Record<string, unknown>)
    : {};
}

export function discoverEdgeProfiles(
  userDataDirectory = defaultUserDataDirectory(),
  manualExecutablePath = ''
): EdgeProfileDiscovery {
  if (process.platform !== 'win32') {
    throw new Error(
      'Microsoft Edge profile discovery is currently available on Windows.'
    );
  }

  const executablePath = manualExecutablePath.trim()
    ? path.resolve(manualExecutablePath)
    : findEdgeExecutable();
  if (!executablePath) {
    throw new Error('Microsoft Edge was not found. Select msedge.exe manually.');
  }
  if (
    path.basename(executablePath).toLowerCase() !== 'msedge.exe' ||
    !fs.existsSync(executablePath)
  ) {
    throw new Error('Select a valid Microsoft Edge msedge.exe executable.');
  }

  return {
    executablePath,
    userDataDirectory,
    profiles: readEdgeProfiles(userDataDirectory),
  };
}

export function readEdgeProfiles(
  userDataDirectory: string
): EdgeProfileDiscovery['profiles'] {
  const localStatePath = path.join(userDataDirectory, 'Local State');
  if (!fs.existsSync(localStatePath)) {
    return [];
  }

  const profileInfoCache = readProfileInfoCache(userDataDirectory);

  const profiles = Object.entries(profileInfoCache)
    .filter(([directory, info]) => {
      return (
        isValidProfileDirectory(directory) &&
        Boolean(info) &&
        typeof info === 'object' &&
        fs.existsSync(path.join(userDataDirectory, directory))
      );
    })
    .map(([directory, info]) => {
      const metadata = info as Record<string, unknown>;
      return {
        directory,
        name: typeof metadata['name'] === 'string' ? metadata['name'] : directory,
        ...(typeof metadata['avatar_icon'] === 'string'
          ? { icon: metadata['avatar_icon'] }
          : {}),
      };
    })
    .sort((a, b) => a.name.localeCompare(b.name));

  return profiles;
}

export function isValidProfileDirectory(directory: string): boolean {
  return /^[A-Za-z0-9 _-]+$/.test(directory);
}

export function validateEdgeURL(value: string): string {
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    throw new Error(`Invalid website URL: ${value}`);
  }

  if (url.protocol !== 'http:' && url.protocol !== 'https:') {
    throw new Error('Website URLs must use http:// or https://.');
  }
  if (url.username || url.password) {
    throw new Error('Website URLs cannot contain saved credentials.');
  }

  return url.toString();
}

export function buildEdgeArguments(action: EdgeProfileAction): string[] {
  if (!isValidProfileDirectory(action.profileDirectory)) {
    throw new Error('Choose an available Microsoft Edge profile.');
  }

  const urls = action.urls.map(validateEdgeURL);
  if (urls.length === 0) {
    throw new Error('Add at least one website URL.');
  }

  const args = [`--profile-directory=${action.profileDirectory}`];
  if (action.userDataDirectory.trim()) {
    args.push(`--user-data-dir=${path.resolve(action.userDataDirectory)}`);
  }
  if (action.newWindow) {
    args.push('--new-window');
  }
  if (action.maximized) {
    args.push('--start-maximized');
  }
  return [...args, ...urls];
}

export function previewEdgeCommand(executablePath: string, args: string[]): string {
  return [executablePath || 'msedge.exe', ...args]
    .map((part) => `"${part.replace(/"/g, '\\"')}"`)
    .join(' ');
}

export function validateEdgeProfile(
  userDataDirectory: string,
  profileDirectory: string
): void {
  if (!isValidProfileDirectory(profileDirectory)) {
    throw new Error('Choose an available Microsoft Edge profile.');
  }
  if (!fs.existsSync(path.join(userDataDirectory, profileDirectory))) {
    throw new Error(
      `The selected Edge profile "${profileDirectory}" is missing. Choose another profile in Settings.`
    );
  }
  if (!fs.existsSync(path.join(userDataDirectory, 'Local State'))) {
    throw new Error('Microsoft Edge profile metadata could not be found.');
  }
  const profileInfoCache = readProfileInfoCache(userDataDirectory);
  if (!Object.prototype.hasOwnProperty.call(profileInfoCache, profileDirectory)) {
    throw new Error(
      `The selected Edge profile "${profileDirectory}" is missing. Choose another profile in Settings.`
    );
  }
}

export async function launchEdgeProfile(action: EdgeProfileAction): Promise<void> {
  if (process.platform !== 'win32') {
    throw new Error('Microsoft Edge profile actions require Windows.');
  }

  const userDataDirectory = action.userDataDirectory.trim()
    ? path.resolve(action.userDataDirectory)
    : defaultUserDataDirectory();
  validateEdgeProfile(userDataDirectory, action.profileDirectory);

  const discoveredExecutable = action.executablePath.trim()
    ? path.resolve(action.executablePath)
    : findEdgeExecutable();
  if (
    !discoveredExecutable ||
    path.basename(discoveredExecutable).toLowerCase() !== 'msedge.exe' ||
    !fs.existsSync(discoveredExecutable)
  ) {
    throw new Error(
      'Microsoft Edge executable was not found. Select msedge.exe in Settings.'
    );
  }

  const args = buildEdgeArguments(action);

  await new Promise<void>((resolve, reject) => {
    const child = spawn(discoveredExecutable, args, {
      detached: true,
      shell: false,
      stdio: 'ignore',
      windowsHide: true,
    });

    child.once('error', (error) =>
      reject(new Error(`Microsoft Edge could not start: ${error.message}`))
    );
    child.once('spawn', () => {
      child.unref();
      resolve();
    });
  });
}
