import { Component, OnDestroy, OnInit } from '@angular/core';
import { AppService } from 'src/app/app.service';

@Component({
  selector: 'app-market-hour-update',
  templateUrl: './market-hour-update.component.html',
  styleUrls: ['./market-hour-update.component.scss']
})
export class MarketHourUpdateComponent implements OnInit, OnDestroy {

  respObj: any = [];
  respStatus: String = 'loading';
  interValTag: ReturnType<typeof setTimeout>;

  constructor(public appService: AppService) { }

  ngOnInit(): void {
    this.respStatus = 'loading';
    this.marketUpdate();
    this.interValTag = setInterval(() => {
      this.marketUpdate();
    }, 600 * 1000);
  }

  marketUpdate() {
    this.appService.marketUpdate().subscribe((res: any) => {
      this.respObj = res.value;
      this.respStatus = 'success';
    }, (err: any) => {
      this.respStatus = 'error';
    });
  }

  ngOnDestroy() {
    clearInterval(this.interValTag);
  }

}
