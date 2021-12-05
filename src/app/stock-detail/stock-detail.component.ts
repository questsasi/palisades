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

  constructor(private route: ActivatedRoute, public appService: AppService) { }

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
    this.chartOptions = {
      chart: {
        // height: 400,
        width: 1100
        // margin: 0
      },
      title: {
        text: ''
      },
      credits: {
        enabled: false
      },
      xAxis: {
        type: 'datetime',
        // minPadding: 0,
        // maxPadding: 0,
        // labels: {
        //   format: '{value:%d-%b-%y}'
        // },
        scrollbar: {
          // enabled: true
        },
        // opposite: false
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
          {
            type: "month",
            count: 3,
            text: "1 D",
            dataGrouping: {
              forced: true,
              units: [["day", [1]]]
            }
          },
          {
            type: "year",
            count: 1,
            text: "1 W",
            dataGrouping: {
              forced: true,
              units: [["week", [1]]]
            }
          },
          {
            type: "all",
            text: "1 M",
            dataGrouping: {
              forced: true,
              units: [["month", [1]]]
            }
          }
        ],
        selected: 2
      },

      // tooltip: {
      //   backgroundColor: '#ffffff',
      //   borderColor: '#ffffff',
      //   dateTimeLabelFormats: {
      //     minute: '',
      //     second: '',
      //     millisecond: '',
      //   },
      //   followPointer: false,
      //   headerFormat: '<span style="font-size: 10px">{point.key}</span><br/>',
      //   pointFormat: `
      //   <div class="chartComponent-tooltip">
      //     <span class="chartComponent-tooltipColor" style="background:{series.color}"></span><span class="chartComponent-tooltipName">
      //       {series.name}
      //     </span>
      //     <br />
      //     <span class="chartComponent-tooltipValue">{point.change}</span>
      //   </div>`,
      //   changeDecimals: 2,
      //   valueDecimals: 6,
      //   useHTML: true,
      // },

      series: [{
        name: this.code.toUpperCase(),
        type: 'area',
        showInLegend: false,
        // marker: {
        //   enabled: true, // auto
        //   radius: 3,
        //   lineWidth: 1,
        //   lineColor: "#FFFFFF"
        // },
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
            [0, "#a4d0fb"],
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
