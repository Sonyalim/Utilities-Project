import { test as base, createBdd } from 'playwright-bdd';
import type { APIResponse } from '@playwright/test';

export type ApiState = {
  response?: APIResponse;
  createdMeterId?: string;
};

export const test = base.extend<{ api: ApiState }>({
  api: async ({}, use) => {
    await use({});
  },
});

export const { Given, When, Then } = createBdd(test);