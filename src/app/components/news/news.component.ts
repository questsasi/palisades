import { Component, OnDestroy, OnInit } from '@angular/core';
import { AppService } from '../../app.service';

@Component({
  selector: 'app-news',
  templateUrl: './news.component.html',
  styleUrls: ['./news.component.scss']
})
export class NewsComponent implements OnInit, OnDestroy {
  newsObj: any = { value: [] };
  newsObjOriginal: any = { value: [] };
  newsSource = ['business-standard', 'livemint', 'economictimes', 'moneycontrol', 'cnbctv18'];
  searchText: String = "";
  newsStatus: String = 'loading';
  selectedFilter: String = "";
  loadCount: number = 20;
  loadFilterCount: number = 5;
  interValTag: ReturnType<typeof setTimeout>;

  constructor(public appService: AppService) {
    if (window.innerWidth < 768) {
      this.loadFilterCount = 2;
    } 
   }

  ngOnInit(): void {
    this.getNews();
    this.interValTag = setInterval(() => {
      this.getNews();
    }, 5 * 60000);
  }

  getNews() {
    this.newsStatus = 'loading';
    this.appService.getNews().subscribe((res: {}) => {
      this.newsObj = res;
      this.parseNewsData();
      this.newsObjOriginal = JSON.parse(JSON.stringify(this.newsObj));
      this.newsStatus = 'success';
    }, (err: any) => {
      this.newsStatus = 'error';
    });
  }

  parseNewsData() {
    for (var i = 0; i < this.newsObj.value.length; i++) {
      switch (this.newsObj.value[i].news_source) {
        case 'business-standard':
          this.newsObj.value[i].class = 'business-standard';
          break;
        case 'livemint':
          this.newsObj.value[i].class = 'livemint';
          break;
        case 'economictimes':
          this.newsObj.value[i].class = 'economictimes';
          break;
        case 'moneycontrol':
          this.newsObj.value[i].class = 'moneycontrol';
          break;
        case 'cnbctv18':
          this.newsObj.value[i].class = 'cnbctv18';
          break;
        default:
          this.newsObj.value[i].class = 'unknown-source';
          break;
      }
    }
  }

  onSearchChange(event: any) {
    this.selectedFilter = '';

    if (event.length == 0) {
      this.newsObj.value = JSON.parse(JSON.stringify(this.newsObjOriginal.value));
    }

    if (event.length < 3) {
      return;
    }

    let tempVal = this.newsObjOriginal.value.filter((obj: any) => obj.title.toLowerCase().indexOf(event.toLowerCase()) != -1);
    setTimeout(() => {
      this.newsObj.value = JSON.parse(JSON.stringify(tempVal));
    }, 100);
    // console.log(this.newsObj.value);

    this.loadCount = 50;
  }

  onTagFilter(filterObj: any) {
    let tempVal: any[] = [];
    if (filterObj == '') {
      this.selectedFilter = '';
      tempVal = JSON.parse(JSON.stringify(this.newsObjOriginal.value));
    } else {
      this.selectedFilter = filterObj.tag;
      tempVal = this.newsObjOriginal.value.filter((obj: any) => obj.tags.indexOf(filterObj.tag) != -1);
    }
    setTimeout(() => {
      this.newsObj.value = JSON.parse(JSON.stringify(tempVal));
    }, 100);
    this.searchText = '';

    this.loadCount = 50;
  }

  onLoadMore() {
    this.loadCount += 50;
  }

  onShowAllFilter() {
    this.loadFilterCount = this.newsObj.trending.length;
  }

  ngOnDestroy() {
    clearInterval(this.interValTag);
  }

}
