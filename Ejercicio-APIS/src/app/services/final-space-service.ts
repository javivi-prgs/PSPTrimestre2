import { inject, Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiResponseFinalSpace, Character } from '../model/finalspace.model';
import { enviorment } from '../enviorments/enviorment';

@Service()
export class FinalSpaceService {
  private readonly httpClient: HttpClient = inject(HttpClient);

  getFinalSpace(): Observable<ApiResponseFinalSpace> {
    return this.httpClient.get<ApiResponseFinalSpace>(enviorment.URLFinalSpace);
  }
  getCharacterById(id: string): Observable<Character> {
    return this.httpClient.get<Character>(`${enviorment.URLFinalSpace}/${id}`);
  }
}
