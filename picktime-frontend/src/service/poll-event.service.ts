import { PollEventCreatedModel, PollEventSaveModel } from '@/model/poll-event/poll-event-save.model';
import { PollEventModel } from '@/model/poll-event/poll-event.model';
import { commonAPIService, HttpError } from '@/service/common-api.service';

class PollEventService {
  async createPollEvent(pollEvent: PollEventSaveModel): Promise<PollEventCreatedModel> {
    const fetchOptions = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(pollEvent),
    };

    try {
      const baseUrl = commonAPIService.getBaseUrl();
      const response = await fetch(baseUrl + '/polls/events', fetchOptions);
      const bodyJson = await response.json();

      if (response.status < 400) {
        return bodyJson;
      } else {
        throw new HttpError({ message: bodyJson.error, details: bodyJson.message });
      }
    } catch (error) {
      throw commonAPIService.handleAPIError(error);
    }
  }

  async getPollEvent(pollEventKey: string): Promise<PollEventModel | null> {
    try {
      const baseUrl = commonAPIService.getBaseUrl();
      const response = await fetch(`${baseUrl}/polls/events/${pollEventKey}`);
      const bodyJson = await response.json();

      if (response.status === 404) {
        return null;
      } else if (response.status < 400) {
        return bodyJson;
      } else {
        throw new HttpError({ message: bodyJson.error, details: bodyJson.message });
      }
    } catch (error) {
      throw commonAPIService.handleAPIError(error);
    }
  }
}

export const pollEventService = new PollEventService();
