import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { IMovie } from '../model/data';

@Injectable({
  providedIn: 'root'
})
export class MovieService {

  BASE_URL: string = environment.BASE_URL

  MOVIE_URL: string = `${this.BASE_URL}/movie.json`

  constructor(private _http: HttpClient) { }

  fetchAll(): Observable<IMovie[]> {
    return this._http.get<IMovie[]>(this.MOVIE_URL).pipe(
      map((obj: any) => {
        const movieArr: IMovie[] = []
        for (const key in obj) {
          movieArr.push({
            ...obj[key],
            movieId: key
          })
        }
        return movieArr
      })
    )
  }

  onAdd(movie: IMovie): Observable<{ name: string }> {
    return this._http.post<{ name: string }>(this.MOVIE_URL, movie)
  }
  fetchById(id: string): Observable<IMovie> {
    const URL = `${this.BASE_URL}/movie/${id}.json`;
    return this._http.get<IMovie>(URL);
  }

  onRemove(id: string): Observable<string> {
    const URL = `${this.BASE_URL}/movie/${id}.json`;
    return this._http.delete<string>(URL);
  }

  onUpdate(movie: IMovie): Observable<IMovie> {
    const URL = `${this.BASE_URL}/movie/${movie.movieId}.json`;
    return this._http.patch<IMovie>(URL, movie);
  }

}
