import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import * as Highcharts from 'highcharts/highstock';
import { Options } from "highcharts/highstock";

import IndicatorsCore from "highcharts/indicators/indicators";
import IndicatorZigzag from "highcharts/indicators/zigzag";
import { AppService } from '../app.service';
IndicatorsCore(Highcharts);
IndicatorZigzag(Highcharts);


@Component({
  selector: 'app-stock-detail',
  templateUrl: './stock-detail.component.html',
  styleUrls: ['./stock-detail.component.scss']
})
export class StockDetailComponent implements OnInit {

  code: string = '';
  isHighcharts = false;
  Highcharts: typeof Highcharts = Highcharts;
  stockObj: any = {};
  stockStatus: String = 'loading';
  chartOptions: Options = {};
  updateFlag: Boolean = false;

  constructor(private route: ActivatedRoute, public appService: AppService) {
    this.route.paramMap.subscribe(params => {
      //fetch your new parameters here, on which you are switching the routes and call ngOnInit()
      this.ngOnInit();
     });
   }

  ngOnInit(): void {
    this.code = this.route.snapshot.paramMap.get('code')!;
    this.fetechData();
  }

  fetechData() {
    this.stockStatus = 'loading';
    this.appService.getStockGraph(this.code).subscribe((res: {}) => {
      this.stockObj = res;
      this.setChartOptions();
    }, (err: any) => {
      this.stockStatus = 'error';
    });
  }

  setChartOptions() {
    // let x = this.stockObj.news_flag_data.data.forEach((obj: any, i: any) => {
    //   // console.log();
    //   // obj[i].x = obj[i].x + '000';
    //   // return obj;
    //   obj.x = 1637785580000; // parseInt(obj.x + '000');
    // })
    // console.log(this.stockObj.news_flag_data.data);

    this.chartOptions = {
      chart: {
        events: {
          load: function () {
            setTimeout(() => {
              this.reflow();
            });
          }
        }
      },
      title: {
        text: ''
      },
      credits: {
        enabled: false
      },
      xAxis: {
        type: 'datetime'
      },
      yAxis: {
        title: {
          text: null
        }
      },
      navigator: {
        enabled: true
      },
      rangeSelector: {
        enabled: true,
        inputEnabled: true,
        x: 0,
        verticalAlign: "top",
        buttonPosition: {
          align: "left"
        },
        allButtonsEnabled: true,
        buttons: [
          // {
          //   type: 'day',
          //   count: 1,
          //   text: '1 D',
          //   dataGrouping: {
          //     forced: true,
          //     units: [['day', [1]]]
          //   }
          // },
          {
            type: "week",
            count: 1,
            text: "1 W",
            dataGrouping: {
              forced: true,
              units: [["week", [1]]]
            }
          },
          {
            type: "month",
            count: 1,
            text: "1 M",
            dataGrouping: {
              forced: true,
              units: [["day", [1]]]
            }
          },
          {
            type: "all",
            text: "1 Y",
            dataGrouping: {
              forced: true,
              units: [["month", [1]]]
            }
          }
        ],
        selected: 3
      },
      series: [
      // {
      //   type: 'flags',
      //   name: 'Flags on series',
      //   data: this.stockObj.news_flag_data.data,
      //   onSeries: 'dataseries',
      //   shape: 'squarepin'
      // }, 
      {
        name: this.code.toUpperCase(),
        type: 'area',
        showInLegend: false,
        data: this.stockObj.ticker_data["1y"],
        gapSize: 5,
        tooltip: {
          valueDecimals: 2
        },
        fillColor: {
          linearGradient: {
            x1: 0,
            y1: 0,
            x2: 0,
            y2: 1
          },
          stops: [
            [0, "#f4f5f8"],
            [1, "#bfedff"]
          ]
        },
        threshold: null
      }]
    };

    this.stockStatus = 'success';
    setTimeout(() => {
      this.updateFlag = true;
    })
  }
}
