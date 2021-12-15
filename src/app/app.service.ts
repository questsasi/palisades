import { Injectable } from '@angular/core';

import { retry, catchError } from 'rxjs/operators';
import { Observable, throwError } from 'rxjs';
import { HttpClient, HttpHeaders } from '@angular/common/http';

// export class User {
//     type: String, 
//     value: Object
// }

@Injectable({
  providedIn: 'root'
})

export class AppService {

  // REST API
  endpoint = 'http://localhost:3000';

  constructor(private httpClient: HttpClient) { }

  httpHeader = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json'
    })
  }

  getNews(): Observable<any> {
    let url = 'https://7nkbilgcsl.execute-api.us-west-2.amazonaws.com/Test_newsfeed_api/newsfeed?time=24';
    return this.httpClient.get<any>(url)
      .pipe(
        retry(0),
        //   catchError(s)
      )
  }

  getStockGraph(symbol: string): Observable<any> {
    let url = 'https://inv5j7es55.execute-api.us-west-2.amazonaws.com/default/api_market_data_charts?symbol=' + symbol;
    return this.httpClient.get<any>(url)
      .pipe(
        retry(0),
        //   catchError(s)
      )
  }

  getIndex(): Observable<any> {
    let url = 'https://j46inoymgc.execute-api.us-west-2.amazonaws.com/default/api_market_data_indices';
    return this.httpClient.get<any>(url)
      .pipe(
        retry(0),
        //   catchError(s)
      )
  }

}