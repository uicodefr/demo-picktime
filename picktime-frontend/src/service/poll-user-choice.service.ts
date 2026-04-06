import { PollUserSaveModel } from '@/model/poll-event/poll-user-save.model';
import { commonAPIService, HttpError } from '@/service/common-api.service';

class PollUserChoiceService {
  public async savePollUserChoices(pollKey: string, pollUserSave: PollUserSaveModel): Promise<PollUserSaveModel> {
    try {
      const baseUrl = commonAPIService.getBaseUrl();
      const url = pollUserSave.userId
        ? `${baseUrl}/polls/user-choices/${pollKey}/${pollUserSave.userId}`
        : `${baseUrl}/polls/user-choices/${pollKey}`;

      const response = await fetch(url, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(pollUserSave),
      });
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
}

export const pollUserChoiceService = new PollUserChoiceService();
