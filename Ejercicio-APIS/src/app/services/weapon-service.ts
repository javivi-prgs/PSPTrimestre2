import { inject, Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiResponseArmas, Arma } from '../model/weapons.model';
import { enviorment } from '../enviorments/enviorment';

@Service()
export class WeaponService {
  private readonly httpClient: HttpClient = inject(HttpClient);

  getWeapons(pagina: number, tamanoPagina: number): Observable<ApiResponseArmas> {
    const desde = (pagina - 1) * tamanoPagina + 1;
    const hasta = pagina * tamanoPagina;
    const query = JSON.stringify({ id: { $gte: desde, $lte: hasta } });
    const url = `${enviorment.URLWeapons}?q=${encodeURIComponent(query)}`;
    return this.httpClient.get<ApiResponseArmas>(url);
  }

  getWeaponById(id: string): Observable<Arma> {
    return this.httpClient.get<Arma>(`${enviorment.URLWeapons}/${id}`);
  }
}
