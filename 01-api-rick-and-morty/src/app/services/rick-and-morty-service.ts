import { inject, Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { ApiResponseRickAndMorty, Character } from '../model/rick-and-morty';
import { enviorment } from '../enviorments/enviorment';

@Service()
export class RickAndMortyService {
  private readonly httpClient: HttpClient = inject(HttpClient);

  getCharacters(page: number): Observable<Character[]>{
    return this.httpClient.get<ApiResponseRickAndMorty>(
      enviorment.URLBase+'/character?page='+page).pipe(map(response=>response.results)
    );
  }

  getTotalCharacters(): Observable<number>{
    return this.httpClient.get <ApiResponseRickAndMorty>(
      enviorment.URLBase + '/character'
    ).pipe(
      map(response => response.info.count)
    );
  }
  getCharacter(id: number): Observable<Character>{
    return this.httpClient.get<Character>(enviorment.URLBase+'/character/'+id
    );
  }
}
