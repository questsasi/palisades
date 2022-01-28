import { Component, OnInit } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { AppService } from 'src/app/app.service';
import { MarketInterface } from '../stock-index/stock-index.component';

@Component({
  selector: 'app-forecast',
  templateUrl: './forecast.component.html',
  styleUrls: ['./forecast.component.scss']
})
export class ForecastComponent implements OnInit {

  respStatus: String;
  forecastObj: any = [];
  respIndexStatus: String = 'loading';
  interValTag: ReturnType<typeof setTimeout>;
  respIndexObj: any = [];

  constructor(public appService: AppService, private meta: Meta, private title: Title) {
    this.meta.updateTag({
      name: 'description',
      content: "Nifty forecast"
    }, "name='description'");
    this.title.setTitle("Nifty forecast of the day");
  }

  ngOnInit(): void {
    this.respStatus = 'loading';
    this.appService.getForecast().subscribe((res: any) => {
      this.forecastObj = res;
      this.respStatus = 'success';
    }, (err: any) => {
      this.respStatus = 'error';
    });


    // Index
    this.respIndexStatus = 'loading';
    this.getIndex();
    this.interValTag = setInterval(() => {
      this.getIndex();
    }, 600 * 1000);
  }

  onGetVal(model: String, type: String) {
    return this.forecastObj.forecast.find((obj: any) => {
      return obj.model_name == model && obj.price_type == type
    }).pred_value;
  }

  getIndex() {
    this.appService.getIndex().subscribe((res: MarketInterface) => {
      this.respIndexObj = this.praseData(res.market_indices_data).filter((obj: any) => obj.symbol == 'NIFTY 50');
      this.respIndexStatus = 'success';
    }, (err: any) => {
      this.respIndexStatus = 'error';
    });
  }

  praseData(data: any) {
    data.map((obj: any) => {
      let val;
      switch (obj.symbol) {
        case "NIFTY MIDCAP 100":
          val = "NIFTY MIDCAP";
          break;
        case "NIFTY SMLCAP 100":
          val = "NIFTY SMALLCAP";
          break;
        case "NIFTY 50":
        case "NIFTY BANK":
        default:
          val = obj.symbol;
      }
      obj.label = val;
    })
    return data;
  }

  ngOnDestroy() {
    clearInterval(this.interValTag);
  }

}
