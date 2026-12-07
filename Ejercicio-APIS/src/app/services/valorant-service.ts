import { inject, Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Agente, ApiResponseValorant } from '../model/valorant.model';
import { enviorment } from '../enviorments/enviorment';

@Service()
export class ValorantService {
  private readonly httpClient: HttpClient = inject(HttpClient);

  getAgentesValorant(): Observable<ApiResponseValorant> {
    return this.httpClient.get<ApiResponseValorant>(enviorment.URLValorant);
  }

  getAgentById(id: string): Observable<Agente> {
    return this.httpClient.get<Agente>(`${enviorment.URLValorant}/${id}`);
  }
}
