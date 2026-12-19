import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { SITE_CONFIG, isConfiguredUrl } from '../data/site.config';
import { ContactPayload, ContactSubmitResult } from '../models/portfolio.models';

@Injectable({ providedIn: 'root' })
export class ContactService {
  private readonly http = inject(HttpClient);

  get isEndpointConfigured(): boolean {
    return isConfiguredUrl(SITE_CONFIG.contactEndpoint);
  }

  async submit(payload: ContactPayload): Promise<ContactSubmitResult> {
    // Honeypot check: silently ignore automated bot submissions
    if (payload.website && payload.website.trim().length > 0) {
      return {
        status: 'success',
        messageKey: 'sentSuccess',
      };
    }

    if (!this.isEndpointConfigured) {
      return {
        status: 'fallback',
        messageKey: 'fallbackNotice',
      };
    }

    try {
      const headers = new HttpHeaders({
        'Content-Type': 'application/json',
        Accept: 'application/json',
      });

      await firstValueFrom(
        this.http.post(
          SITE_CONFIG.contactEndpoint,
          {
            name: payload.name.trim(),
            email: payload.email.trim(),
            type: payload.type,
            message: payload.message.trim(),
            source: 'CodeMSA Portfolio',
          },
          { headers },
        ),
      );

      return {
        status: 'success',
        messageKey: 'sentSuccess',
      };
    } catch {
      return {
        status: 'error',
        messageKey: 'sentError',
      };
    }
  }
}
