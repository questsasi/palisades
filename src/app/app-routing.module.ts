import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AboutUsComponent } from './components/about-us/about-us.component';
import { ContactUsComponent } from './components/contact-us/contact-us.component';
import { DisclaimerComponent } from './components/disclaimer/disclaimer.component';
import { ErrorComponent } from './components/error/error.component';
import { ForecastComponent } from './components/forecast/forecast.component';
import { HomeComponent } from './components/home/home.component';
import { MarketHourUpdateComponent } from './components/market-hour-update/market-hour-update.component';
import { NewsComponent } from './components/news/news.component';
import { PrivacyPolicyComponent } from './components/privacy-policy/privacy-policy.component';
import { StockDetailComponent } from './components/stock-detail/stock-detail.component';
import { TermsAndConditionsComponent } from './components/terms-and-conditions/terms-and-conditions.component';

const routes: Routes = [
  { path: 'privacy-policy', component: PrivacyPolicyComponent },
  { path: 'terms-and-conditions', component: TermsAndConditionsComponent },
  { path: 'disclaimer', component: DisclaimerComponent },
  { path: 'about-us', component: AboutUsComponent },
  { path: 'contact-us', component: ContactUsComponent },
  { path: "error/:code", component: ErrorComponent },
  { path: 'market-hour-update', component: MarketHourUpdateComponent },
  { path: 'stock-details/:code', component: StockDetailComponent },
  { path: 'forecast', component: ForecastComponent },
  { path: '', component: HomeComponent },
  { path: "**", redirectTo: "error/404", pathMatch: "full" }
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, {
      scrollPositionRestoration: 'enabled'
    })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
