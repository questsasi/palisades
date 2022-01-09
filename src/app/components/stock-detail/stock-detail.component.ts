import { Component, OnInit } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRoute, Router } from '@angular/router';
import * as Highcharts from 'highcharts/highstock';
import { Options } from "highcharts/highstock";

import IndicatorsCore from "highcharts/indicators/indicators";
import IndicatorZigzag from "highcharts/indicators/zigzag";
import { AppService } from '../../app.service';
IndicatorsCore(Highcharts);
IndicatorZigzag(Highcharts);


@Component({
  selector: 'app-stock-detail',
  templateUrl: './stock-detail.component.html',
  styleUrls: ['./stock-detail.component.scss']
})
export class StockDetailComponent implements OnInit {

  code: string = '';
  codePrased: string = '';
  isHighcharts = false;
  Highcharts: typeof Highcharts = Highcharts;
  stockObj: any = {};
  stockStatus: String = 'loading';
  chartOptions: Options = {};
  updateFlag: Boolean = false;


  constructor(private route: ActivatedRoute, public appService: AppService, private router: Router, private meta: Meta, private title: Title) {
    this.route.paramMap.subscribe(params => {
      this.code = this.route.snapshot.paramMap.get('code')!;
      this.codePrased = unescape(this.code);
      let contentText = this.appService.seoMeta().find((obj: any) => obj.name == 'description')?.content;
      this.meta.updateTag({
        name: 'description',
        content: contentText ? (this.codePrased + ' ' + contentText) : ""
      }, "name='description'");
      this.title.setTitle(this.codePrased + " Market news and analysis");

      this.ngOnInit();
    });
  }

  ngOnInit(): void {
    this.fetechData();
  }

  fetechData() {
    this.stockStatus = 'loading';
    this.appService.getStockGraph(this.code).subscribe((res: any) => {
      if (res.symbol.length > 0) {
        this.stockObj = res;
        this.setChartOptions();
      } else {
        this.router.navigate(['/error/404']);
      }
    }, (err: any) => {
      this.stockStatus = 'error';
      this.router.navigate(['/error/404']);
    });
  }

  setChartOptions() {

    this.stockObj.news_flag_data.data.forEach((obj: any, i: any) => {
      obj.text = obj.title;
      obj.title = 'N';
      obj.x = obj.x
    });

    Highcharts.setOptions({
      lang: {
        thousandsSep: ','
      },
      time: {
        useUTC: false,
        timezone: 'Asia/Calcutta',
      }
    });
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
      tooltip: {
        xDateFormat: "%A, %b %e, %I:%M%p"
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
        {
          name: this.code.toUpperCase(),
          type: 'areaspline',
          id: 'dataseries',
          showInLegend: false,
          data: this.stockObj.ticker_data["1y"],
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
        },
        {
          type: 'flags',
          name: 'News',
          // stackDistance: 20,
          // width: 16,
          onSeries: 'dataseries',
          shape: 'circlepin',
          data: this.stockObj.news_flag_data.data
        }
      ]
    };

    this.stockStatus = 'success';
    setTimeout(() => {
      this.updateFlag = true;
    })
  }
}
