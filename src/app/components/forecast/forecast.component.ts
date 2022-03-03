import { Component, OnInit } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import * as moment from 'moment';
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
  highValMin: Number;
  highValMax: Number;
  lowValMin: Number;
  lowValMax: Number;
  stockSimul: any;
  simulDate: String;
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
    this.forecast();
    this.getStockSimulation();

    // Index
    this.respIndexStatus = 'loading';
    this.getIndex();
    this.interValTag = setInterval(() => {
      this.getIndex();
    }, 600 * 1000);


  }

  forecast() {
    this.respStatus = 'loading';
    this.appService.getForecast().subscribe((res: any) => {
      this.forecastObj = res;
      let sortedVal = res.forecast.sort((a:any, b:any) => { return a.pred_value - b.pred_value });
      this.highValMin = sortedVal.filter((obj:any) => obj.price_type == "HIGH")[0].pred_value;
      this.highValMax = sortedVal.filter((obj:any) => obj.price_type == "HIGH")[1].pred_value;
      this.lowValMin = sortedVal.filter((obj:any) => obj.price_type == "LOW")[0].pred_value;
      this.lowValMax = sortedVal.filter((obj:any) => obj.price_type == "LOW")[1].pred_value;

      this.respStatus = 'success';
    }, (err: any) => {
      this.respStatus = 'error';
    });
  }

  getStockSimulation() {
    this.appService.getStockSimulation().subscribe((res: any) => {
      this.stockSimul = res?.simulation['NIFTY 50'];
      let rawDate = res?.simulation['NIFTY 50']?.recent_data[0].expiry_date;
      this.simulDate = moment(rawDate).format('YYYY-MM-DD');

    }, (err: any) => {
    });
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
