import { animate, sequence, state, style, transition, trigger } from '@angular/animations';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { AppService } from 'src/app/app.service';

@Component({
  selector: 'app-stock-index',
  templateUrl: './stock-index.component.html',
  styleUrls: ['./stock-index.component.scss'],
  // animations: [
  //   trigger('anim', [
  //     transition('* => void', [
  //       style({ opacity: '0', transform: 'translateY(0)' }),
  //       sequence([
  //         animate(".1s ease-in", style({ transform: 'translateZ(-35vw) rotateY(0)' })),
  //         animate(".1s ease-in", style({ transform: 'translateZ(-35vw) rotateY(-120deg)' })),
  //         animate(".1s ease-in", style({ transform: 'translateZ(-35vw) rotateY(-240deg)' })),
  //         animate(".1s ease-in", style({ transform: 'translateZ(-35vw) rotateY(-360deg)' }))
  //       ])
  //     ])
  //   ])
  // ]
})
export class StockIndexComponent implements OnInit, OnDestroy {

  respObj: any = {};
  respStatus: String = 'loading';
  interValTag: ReturnType<typeof setTimeout>;

  constructor(public appService: AppService) { }

  ngOnInit(): void {
    this.respStatus = 'loading';
    this.getIndex();
    this.interValTag = setInterval(() => {
      this.getIndex();
    }, 600 * 1000);
  }

  getIndex() {
    this.appService.getIndex().subscribe((res: MarketInterface) => {
      this.respObj = this.praseData(res.market_indices_data);
      this.respStatus = 'success';
    }, (err: any) => {
      this.respStatus = 'error';
    });
  }

  praseData(data: any) {
    data.map((obj: any) => {
      let val;
      switch (obj.symbol) {
        case "NIFTY BANK":
          val = "BANK NIFTY";
          break;
        case "NIFTY MIDCAP 100":
          val = "NIFTY MIDCAP";
          break;
        case "NIFTY SMLCAP 100":
          val = "NIFTY SMALLCAP";
          break;
        case "NIFTY 50":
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

export interface MarketInterface {
  market_indices_data: [],
  type: string
}