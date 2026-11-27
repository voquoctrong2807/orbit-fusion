// SPDX-FileCopyrightText: OpenAI
// SPDX-License-Identifier: MIT

import React from 'react';
import i18next from 'i18next';

import { EdgeProfileAction } from '../../../../common';
import { Button, Checkbox, Dropdown, SettingsRow, TextInput } from '../../common';
import { EdgeProfileDiscovery } from '../../../../common';
import { WindowWithAPIs } from '../../../settings-window-api';
import * as classes from './EdgeProfileActionConfig.module.scss';

declare const window: WindowWithAPIs;

type Props = {
  readonly action: EdgeProfileAction;
  readonly onUpdateAction: (action: EdgeProfileAction) => void;
};

export function EdgeProfileActionConfig({ action, onUpdateAction }: Props) {
  const [discovery, setDiscovery] = React.useState<EdgeProfileDiscovery | null>(null);
  const [message, setMessage] = React.useState('');
  const [busy, setBusy] = React.useState(false);
  const urlsText = action.urls.join('\n');

  const refreshProfiles = async () => {
    setBusy(true);
    setMessage('');
    try {
      const result = await window.settingsAPI.getEdgeProfiles(
        action.userDataDirectory,
        action.executablePath
      );
      setDiscovery(result);
      if (!action.executablePath && result.executablePath) {
        onUpdateAction({ ...action, executablePath: result.executablePath });
      }
      if (result.profiles.length === 0) {
        setMessage('No Edge profiles were found in this user data directory.');
      }
    } catch (error) {
      setDiscovery(null);
      setMessage(error instanceof Error ? error.message : String(error));
    } finally {
      setBusy(false);
    }
  };

  const testLaunch = async () => {
    setBusy(true);
    setMessage('');
    try {
      const result = await window.settingsAPI.testEdgeProfile(action);
      setMessage(result.message);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : String(error));
    } finally {
      setBusy(false);
    }
  };

  const profileOptions = [
    {
      value: '',
      label: i18next.t('menu-actions.edge-profile.profile-placeholder'),
    },
    ...(discovery?.profiles ?? []).map((profile) => ({
      value: profile.directory,
      label: `${profile.name} (${profile.directory})`,
    })),
  ];

  const previewArgs = [
    '--profile-directory',
    action.profileDirectory || '<profile>',
    ...(action.userDataDirectory ? ['--user-data-dir', action.userDataDirectory] : []),
    ...(action.newWindow ? ['--new-window'] : []),
    ...(action.maximized ? ['--start-maximized'] : []),
    ...action.urls.filter(Boolean),
  ];
  const commandPreview = [action.executablePath || 'msedge.exe', ...previewArgs]
    .map((arg) => `"${arg.replace(/"/g, '\\"')}"`)
    .join(' ');

  return (
    <div className={classes.container}>
      <div className={classes.profileRow}>
        <Dropdown
          label={i18next.t('menu-actions.edge-profile.profile')}
          initialValue={action.profileDirectory}
          options={profileOptions}
          onChange={(profileDirectory) => onUpdateAction({ ...action, profileDirectory })}
        />
        <Button
          label={i18next.t('menu-actions.edge-profile.refresh')}
          isDisabled={busy}
          onClick={() => void refreshProfiles()}
        />
      </div>

      <SettingsRow
        label={i18next.t('menu-actions.edge-profile.urls')}
        info={i18next.t('menu-actions.edge-profile.urls-info')}>
        <TextInput
          isMultiline
          initialValue={urlsText}
          placeholder={i18next.t('menu-actions.edge-profile.urls-placeholder')}
          onChange={(value) =>
            onUpdateAction({
              ...action,
              urls: value
                .split(/\r?\n/)
                .map((url) => url.trim())
                .filter(Boolean),
            })
          }
        />
      </SettingsRow>

      <Checkbox
        label={i18next.t('menu-actions.edge-profile.new-window')}
        initialValue={action.newWindow}
        onChange={(newWindow) => onUpdateAction({ ...action, newWindow })}
      />
      <Checkbox
        label={i18next.t('menu-actions.edge-profile.maximized')}
        initialValue={action.maximized}
        onChange={(maximized) => onUpdateAction({ ...action, maximized })}
      />

      <SettingsRow label={i18next.t('menu-actions.edge-profile.executable')}>
        <div className={classes.pathRow}>
          <TextInput
            initialValue={action.executablePath}
            onChange={(executablePath) => onUpdateAction({ ...action, executablePath })}
          />
          <Button
            label={i18next.t('menu-actions.edge-profile.choose-executable')}
            onClick={() => {
              void window.settingsAPI
                .openFilePicker({
                  properties: ['openFile'],
                  filters: [{ name: 'Microsoft Edge', extensions: ['exe'] }],
                })
                .then((executablePath) => {
                  if (executablePath) {
                    onUpdateAction({ ...action, executablePath });
                  }
                });
            }}
          />
        </div>
      </SettingsRow>

      <SettingsRow label={i18next.t('menu-actions.edge-profile.user-data')}>
        <div className={classes.pathRow}>
          <TextInput
            initialValue={action.userDataDirectory}
            onChange={(userDataDirectory) => {
              setDiscovery(null);
              onUpdateAction({ ...action, userDataDirectory });
            }}
          />
          <Button
            label={i18next.t('menu-actions.edge-profile.choose-user-data')}
            onClick={() => {
              void window.settingsAPI
                .openFilePicker({ properties: ['openDirectory'] })
                .then((userDataDirectory) => {
                  if (userDataDirectory) {
                    setDiscovery(null);
                    onUpdateAction({ ...action, userDataDirectory });
                  }
                });
            }}
          />
        </div>
      </SettingsRow>

      <SettingsRow label={i18next.t('menu-actions.edge-profile.preview')}>
        <pre className={classes.preview}>{commandPreview}</pre>
      </SettingsRow>

      <div className={classes.footer}>
        <Button
          variant="primary"
          label={i18next.t('menu-actions.edge-profile.test')}
          isDisabled={busy || !action.profileDirectory || action.urls.length === 0}
          onClick={() => void testLaunch()}
        />
        {message ? <span role="status">{message}</span> : null}
      </div>
    </div>
  );
}
