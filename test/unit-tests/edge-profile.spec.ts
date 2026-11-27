// SPDX-FileCopyrightText: OpenAI
// SPDX-License-Identifier: MIT

import { expect } from 'chai';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

import {
  buildEdgeArguments,
  discoverEdgeProfiles,
  isValidProfileDirectory,
  launchEdgeProfile,
  previewEdgeCommand,
  readEdgeProfiles,
  validateEdgeProfile,
  validateEdgeURL,
} from '../../src/main/edge-profile';
import { EdgeProfileAction } from '../../src/common';

describe('Edge profile action helpers', () => {
  const action: EdgeProfileAction = {
    type: 'edge-profile',
    profileDirectory: 'Profile 1',
    urls: ['https://example.com/', 'https://example.org/report'],
    newWindow: true,
    maximized: true,
    executablePath: '',
    userDataDirectory: 'C:\\Edge Data',
  };

  it('accepts simple profile directory identifiers and rejects path fragments', () => {
    expect(isValidProfileDirectory('Default')).to.equal(true);
    expect(isValidProfileDirectory('Profile 2')).to.equal(true);
    expect(isValidProfileDirectory('../Default')).to.equal(false);
    expect(isValidProfileDirectory('Profile/2')).to.equal(false);
  });

  it('allows only HTTP and HTTPS website URLs', () => {
    expect(validateEdgeURL('https://example.com')).to.equal('https://example.com/');
    expect(() => validateEdgeURL('javascript:alert(1)')).to.throw('http:// or https://');
    expect(() => validateEdgeURL('not a URL')).to.throw('Invalid website URL');
    expect(() => validateEdgeURL('https://user:password@example.com')).to.throw(
      'cannot contain saved credentials'
    );
  });

  it('builds separate Chromium arguments for the profile, user data and URLs', () => {
    expect(buildEdgeArguments(action)).to.deep.equal([
      '--profile-directory=Profile 1',
      `--user-data-dir=${path.resolve('C:\\Edge Data')}`,
      '--new-window',
      '--start-maximized',
      'https://example.com/',
      'https://example.org/report',
    ]);
  });

  it('can use the running profile session without forcing a new window', () => {
    const args = buildEdgeArguments({ ...action, newWindow: false, maximized: false });
    expect(args).not.to.include('--new-window');
    expect(args).not.to.include('--start-maximized');
    expect(args.filter((arg) => arg.startsWith('https://'))).to.have.length(2);
  });

  it('shows a safely quoted read-only command preview', () => {
    expect(
      previewEdgeCommand('C:\\Program Files\\Microsoft\\Edge\\msedge.exe', [
        '--new-window',
        'https://example.com/',
      ])
    ).to.equal(
      '"C:\\Program Files\\Microsoft\\Edge\\msedge.exe" "--new-window" "https://example.com/"'
    );
  });

  it('reads only profile.info_cache metadata and filters missing profile directories', () => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'orbit-edge-test-'));
    const userDataDirectory = path.join(root, 'User Data');
    const profileDirectory = path.join(userDataDirectory, 'Profile 1');
    const executablePath = path.join(root, 'msedge.exe');
    const firstProfile: Record<string, unknown> = { name: 'Work' };
    firstProfile['avatar_icon'] = 'avatar.png';
    const infoCache: Record<string, unknown> = {};
    infoCache['Profile 1'] = firstProfile;
    infoCache['Profile 2'] = { name: 'Missing profile' };
    const profileMetadata: Record<string, unknown> = {};
    profileMetadata['info_cache'] = infoCache;

    try {
      fs.mkdirSync(profileDirectory, { recursive: true });
      fs.writeFileSync(executablePath, '');
      fs.writeFileSync(
        path.join(userDataDirectory, 'Local State'),
        JSON.stringify({
          profile: profileMetadata,
          unrelated: { private: 'ignored' },
        })
      );

      const profiles = [{ directory: 'Profile 1', name: 'Work', icon: 'avatar.png' }];
      expect(readEdgeProfiles(userDataDirectory)).to.deep.equal(profiles);

      if (process.platform === 'win32') {
        expect(discoverEdgeProfiles(userDataDirectory, executablePath)).to.deep.equal({
          executablePath,
          userDataDirectory,
          profiles,
        });
      } else {
        expect(() => discoverEdgeProfiles(userDataDirectory, executablePath)).to.throw(
          'available on Windows'
        );
      }
    } finally {
      fs.rmSync(root, { recursive: true, force: true });
    }
  });

  it('rejects a deleted profile instead of falling back to the default profile', async () => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'orbit-edge-missing-'));
    const userDataDirectory = path.join(root, 'User Data');
    fs.mkdirSync(path.join(userDataDirectory, 'Default'), { recursive: true });
    const profileInfoCache: Record<string, unknown> = {};
    profileInfoCache['Default'] = { name: 'Default' };
    const profileMetadata: Record<string, unknown> = {};
    profileMetadata['info_cache'] = profileInfoCache;
    fs.writeFileSync(
      path.join(userDataDirectory, 'Local State'),
      JSON.stringify({ profile: profileMetadata })
    );

    try {
      expect(() => validateEdgeProfile(userDataDirectory, 'Profile 1')).to.throw(
        'profile "Profile 1" is missing'
      );
      expect(() => validateEdgeProfile(userDataDirectory, 'Default')).not.to.throw();
      await launchEdgeProfile({
        ...action,
        profileDirectory: 'Profile 1',
        executablePath: path.join(root, 'msedge.exe'),
        userDataDirectory,
      }).then(
        () => expect.fail('Expected a missing-profile error.'),
        (error: Error) =>
          expect(error.message).to.contain(
            process.platform === 'win32'
              ? 'profile "Profile 1" is missing'
              : 'require Windows'
          )
      );
    } finally {
      fs.rmSync(root, { recursive: true, force: true });
    }
  });
});
