import { ParameterModel } from '@/model/global/parameter.model';
import { commonAPIService } from '@/service/common-api.service';

class GlobalService {
  // Load Only Once
  parameters: Array<ParameterModel> | null = null;

  async getParameters(): Promise<Array<ParameterModel>> {
    if (Array.isArray(this.parameters)) {
      return this.parameters;
    }

    const baseUrl = commonAPIService.getBaseUrl();
    const response = await fetch(`${baseUrl}/global/parameters`);
    this.parameters = await response.json();
    return this.parameters ?? [];
  }
}

export const globalService = new GlobalService();
