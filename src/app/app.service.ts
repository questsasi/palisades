import { Injectable } from '@angular/core';

import { retry, catchError } from 'rxjs/operators';
import { Observable, throwError } from 'rxjs';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})

export class AppService {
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
      .pipe(retry(0))
  }

  getIndex(): Observable<any> {
    let url = 'https://j46inoymgc.execute-api.us-west-2.amazonaws.com/default/api_market_data_indices';
    return this.httpClient.get<any>(url)
      .pipe(retry(0))
  }

  getForecast(): Observable<any> {
    let url = 'https://7lfxmyi13m.execute-api.us-west-2.amazonaws.com/test_stock_forecast_api/';
    return this.httpClient.get<any>(url)
      .pipe(retry(0))
  }

  marketUpdate(): Observable<any> {
    let url = 'https://9m1lvzcpnj.execute-api.us-west-2.amazonaws.com/default/api_live_news?time=12';
    return this.httpClient.get<any>(url)
      .pipe(retry(0))
  }

  postFeedback(postData: object): Observable<any> {
    let url = 'https://a3l8azeogk.execute-api.us-west-2.amazonaws.com/test_postfeedback_api/postfeedback';
    return this.httpClient.post<any>(url, postData);
  }

  getStockSimulation() {
    let url = 'https://4ip11w26ni.execute-api.us-west-2.amazonaws.com/Test_stock_simulation_api/';
    return this.httpClient.get<any>(url);
  }

  seoMeta() {
    return [
      { name: 'description', content: 'Stock latest news headlines from multiple source and analysis in India' },
      { name: 'keywords', content: 'Market news, Market analysis, Stock news, Stock analysis, Stock Current News, Stock latest news, Market mowers, Marketmowers, Nifty Prediction, , Nifty Prediction of the Day' }
    ]
  }

  seoTitle() {
    return "";
  }

}