import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-stocks-picked',
  templateUrl: './stocks-picked.component.html',
  styleUrls: ['./stocks-picked.component.scss']
})
export class StocksPickedComponent implements OnInit {

  stockList = ["RELIANCE", "TCS", "HDFCBANK", "INFY", "HINDUNILVR", "HDFC", "ICICIBANK", "KOTAKBANK"];

  constructor() { }

  ngOnInit(): void {
  }

}
