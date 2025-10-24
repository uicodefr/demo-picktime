import { PollEventCreatedModel, PollEventSaveModel } from '@/model/poll-event/poll-event-save.model';
import { alertStore, HttpError } from '@/store/alert.store';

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
      const response = await fetch(process.env.NEXT_PUBLIC_API_BASE_URL + '/polls/events', fetchOptions);
      const bodyJson = await response.json();

      if (response.status < 400) {
        return bodyJson;
      } else {
        throw new HttpError({ message: bodyJson.error, details: bodyJson.message });
      }
    } catch (error) {
      alertStore.addAlertFromError(error);
      throw error;
    }
  }
}

export const pollEventService = new PollEventService();
