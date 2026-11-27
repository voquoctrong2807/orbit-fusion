// SPDX-FileCopyrightText: OpenAI
// SPDX-License-Identifier: MIT

import { EdgeProfileAction } from '../../common';
import { launchEdgeProfile } from '../edge-profile';

export async function execute(action: EdgeProfileAction): Promise<void> {
  await launchEdgeProfile(action);
}
