import { expect } from '@playwright/test';
import { Given, When, Then } from './fixtures';

Given('the meter API is available', async ({ request }) => {
  const response = await request.get('/api/health');
  expect(response.status()).toBe(200);
});

Given(
  'I have created a meter for customer {string} with reading {int}',
  async ({ request, api }, customerId: string, reading: number) => {
    const response = await request.post('/api/meters', { data: { customerId, reading } });
    expect(response.status()).toBe(201);
    api.createdMeterId = (await response.json()).id;
  },
);

When('I request the list of meters', async ({ request, api }) => {
  api.response = await request.get('/api/meters');
});

When('I request the list of meters', async ({ request, api }) => {
  api.response = await request.get('/api/meters');
  console.log('API response:', await api.response!.text());
});

When('I request meter {string}', async ({ request, api }, id: string) => {
  api.response = await request.get(`/api/meters/${id}`);
});

When('I request the created meter', async ({ request, api }) => {
  api.response = await request.get(`/api/meters/${api.createdMeterId}`);
});

When(
  'I create a meter for customer {string} with reading {int}',
  async ({ request, api }, customerId: string, reading: number) => {
    api.response = await request.post('/api/meters', { data: { customerId, reading } });
  },
);

When('I create a meter with payload {string}', async ({ request, api }, payload: string) => {
  api.response = await request.post('/api/meters', { data: JSON.parse(payload) });
});

Then('the response status is {int}', async ({ api }, status: number) => {
  const response = api.response!;
  console.log(`Response status: ${response.status()}`);
  console.log(`Response body: ${await response.text()}`);
  expect(response.status()).toBe(status);
});

Then(
  'the meter list contains meter {string} for customer {string} with reading {int} and status {string}',
  async ({ api }, id: string, customerId: string, reading: number, status: string) => {
    const meters = await api.response!.json();
    expect(meters).toContainEqual({ id, customerId, reading, status });
  },
);

Then(
  'the response is meter {string} for customer {string} with reading {int} and status {string}',
  async ({ api }, id: string, customerId: string, reading: number, status: string) => {
    await expect(api.response!.json()).resolves.toMatchObject({ id, customerId, reading, status });
  },
);

Then('the response has a new meter ID', async ({ api }) => {
  const meter = await api.response!.json();
  expect(meter.id).toMatch(/^MTR-/);
});

Then(
  'the response is for customer {string} with reading {int} and status {string}',
  async ({ api }, customerId: string, reading: number, status: string) => {
    await expect(api.response!.json()).resolves.toMatchObject({ customerId, reading, status });
  },
);

Then('the response has an error message', async ({ api }) => {
  await expect(api.response!.json()).resolves.toMatchObject({ error: expect.any(String) });
});