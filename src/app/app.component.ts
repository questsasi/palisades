import { Component, HostListener, OnInit } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { Router, NavigationStart } from '@angular/router';
import { AppService } from './app.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {

  public layoutOption: string = '';
  showHeader: boolean = true;
  showFooter: boolean = true;
  bodyMinHeight: string;
  showScroll: Boolean = false;

  constructor(private router: Router, private meta: Meta, private title: Title, private appService: AppService) {
    this.meta.addTags(this.appService.seoMeta());
    this.title.setTitle("Market news and analysis" + this.appService.seoTitle());

    // Removing Sidebar, Navbar, Footer for Documentation, Error and Auth pages
    router.events.forEach((event) => {
      if (event instanceof NavigationStart) {
        if ((event['url'] == '/general-pages/signin') || (event['url'] == '/general-pages/signup') || (event['url'] == '/general-pages/page-404')) {
          this.showHeader = false;
          this.showFooter = false;
        } else {
          this.showHeader = true;
          this.showFooter = true;
        }

        if (window.matchMedia('(max-width: 991px)').matches) {
          document.querySelector('body')!.classList.remove('az-header-menu-show');
        }
      }
    });
  }

  ngOnInit() {

    // navbar backdrop for mobile only
    const navbarBackdrop = document.createElement('div');
    navbarBackdrop.classList.add('az-navbar-backdrop');
    document.querySelector('body')!.appendChild(navbarBackdrop);
  }

  getMinHeight() {
    return window.innerHeight - 137;
  }

  @HostListener('window:scroll', ['$event'])
  scrollHandler(event: any) {
    if (window) {
      this.showScroll = window.pageYOffset > 300 ? true : false;
    }
  }

}
