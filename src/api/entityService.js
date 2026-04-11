import { appParams } from '@/lib/app-params';

const BASE44_API_ROOT = 'https://base44.app/api/apps';
const ENTITY_NAME = 'EntityName';

function getDefaultHeaders() {
  const headers = {
    'Content-Type': 'application/json'
  };

  if (appParams.apiKey) {
    headers.api_key = appParams.apiKey;
  }

  return headers;
}

function getAppEntityUrl(entityName = ENTITY_NAME, entityId = '') {
  const suffix = entityId ? `/${entityId}` : '';
  return `${BASE44_API_ROOT}/${appParams.appId}/entities/${entityName}${suffix}`;
}

export async function fetchEntityNameEntities() {
  const response = await fetch(getAppEntityUrl(), {
    headers: getDefaultHeaders()
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Failed to fetch ${ENTITY_NAME} entities: ${response.status} ${response.statusText} ${errorText}`);
  }

  return await response.json();
}

export async function updateEntityNameEntity(entityId, updateData) {
  const response = await fetch(getAppEntityUrl(ENTITY_NAME, entityId), {
    method: 'PUT',
    headers: getDefaultHeaders(),
    body: JSON.stringify(updateData)
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Failed to update ${ENTITY_NAME} entity ${entityId}: ${response.status} ${response.statusText} ${errorText}`);
  }

  return await response.json();
}

export async function fetchEntities(entityName, filters = {}) {
  const searchParams = new URLSearchParams(filters).toString();
  const url = `${getAppEntityUrl(entityName)}${searchParams ? `?${searchParams}` : ''}`;

  const response = await fetch(url, {
    headers: getDefaultHeaders()
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Failed to fetch ${entityName} entities: ${response.status} ${response.statusText} ${errorText}`);
  }

  return await response.json();
}

export async function updateEntity(entityName, entityId, updateData) {
  const response = await fetch(getAppEntityUrl(entityName, entityId), {
    method: 'PUT',
    headers: getDefaultHeaders(),
    body: JSON.stringify(updateData)
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Failed to update ${entityName} entity ${entityId}: ${response.status} ${response.statusText} ${errorText}`);
  }

  return await response.json();
}
