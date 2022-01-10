import { Component, OnDestroy, OnInit } from '@angular/core';
import { AppService } from 'src/app/app.service';

@Component({
  selector: 'app-market-hour-update',
  templateUrl: './market-hour-update.component.html',
  styleUrls: ['./market-hour-update.component.scss']
})
export class MarketHourUpdateComponent implements OnInit, OnDestroy {

  newsObj: any = [];
  newsObjOriginal: any = [];
  respStatus: String = 'loading';
  interValTag: ReturnType<typeof setTimeout>;
  searchText: String = "";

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
      this.newsObj = res.value;
      this.newsObjOriginal = res.value;
      this.respStatus = 'success';
    }, (err: any) => {
      this.respStatus = 'error';
    });
  }

  onSearchChange(event: any) {

    if (event.length == 0) {
      this.newsObj = JSON.parse(JSON.stringify(this.newsObjOriginal));
    }

    if (event.length < 3) {
      return;
    }

    let tempVal = this.newsObjOriginal.filter((obj: any) => obj.newsline.toLowerCase().indexOf(event.toLowerCase()) != -1);
    setTimeout(() => {
      this.newsObj = JSON.parse(JSON.stringify(tempVal));
    }, 100);
    // console.log(this.newsObj);

  }

  ngOnDestroy() {
    clearInterval(this.interValTag);
  }

}
