import { Component, OnInit } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { AppService } from 'src/app/app.service';

@Component({
  selector: 'app-forecast',
  templateUrl: './forecast.component.html',
  styleUrls: ['./forecast.component.scss']
})
export class ForecastComponent implements OnInit {

  respStatus: String;
  forecastObj: any = [];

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
  }

  onGetVal(model: String, type: String) {
    return this.forecastObj.forecast.find((obj: any) => {
      return obj.model_name == model && obj.price_type == type
    }).pred_value;
  }

}
