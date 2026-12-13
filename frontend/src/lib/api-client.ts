import { SITE_CONFIG } from '@/config/site';

export class ApiClientError extends Error {
  readonly status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = 'ApiClientError';
    this.status = status;
  }
}

export interface EarlyAccessPayload {
  email: string;
  companyType: string;
  consentAccepted: boolean;
}

export interface EarlyAccessResponse {
  status: 'accepted_local_preview' | 'submitted';
  message: string;
  submittedAt: string;
}

/**
 * Typed REST client prepared for future FastAPI integration.
 * When NEXT_PUBLIC_API_BASE_URL is unset (static/local landing mode),
 * early-access submissions remain honest local previews without pretending
 * backend persistence exists.
 */
async function requestJson<T>(path: string, init?: RequestInit): Promise<T> {
  if (!SITE_CONFIG.apiBaseUrl) {
    throw new ApiClientError('Backend API base URL is not configured.', 503);
  }

  const baseUrl = SITE_CONFIG.apiBaseUrl.replace(/\/+$/, '');
  const response = await fetch(`${baseUrl}${path}`, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers ?? {}),
    },
  });

  if (!response.ok) {
    let errorMessage = `Request failed with status ${response.status}`;
    try {
      const body = (await response.json()) as { detail?: string };
      if (body.detail) {
        errorMessage = body.detail;
      }
    } catch {
      // Keep generic HTTP error message when response body is not JSON
    }
    throw new ApiClientError(errorMessage, response.status);
  }

  return (await response.json()) as T;
}

export async function submitEarlyAccessRequest(
  payload: EarlyAccessPayload,
): Promise<EarlyAccessResponse> {
  if (!SITE_CONFIG.apiBaseUrl) {
    return {
      status: 'accepted_local_preview',
      message:
        'Preview validated locally. Connect NEXT_PUBLIC_API_BASE_URL to persist early-access signups to the FastAPI backend.',
      submittedAt: new Date().toISOString(),
    };
  }

  return requestJson<EarlyAccessResponse>('/api/early-access', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}
