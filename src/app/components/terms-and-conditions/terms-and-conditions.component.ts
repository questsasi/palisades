import { Component, OnInit } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { AppService } from 'src/app/app.service';

@Component({
  selector: 'app-terms-and-conditions',
  templateUrl: './terms-and-conditions.component.html',
  styleUrls: ['./terms-and-conditions.component.scss']
})
export class TermsAndConditionsComponent implements OnInit {

  constructor(private title: Title, private meta: Meta, private appService: AppService) {
    let contentText = this.appService.seoMeta().find((obj: any) => obj.name == 'description')?.content;
    this.meta.updateTag( { 
      name:'description', 
      content: contentText ? contentText + '- Terms and Conditions': ""
    },"name='description'");
    this.title.setTitle(this.appService.seoMeta() + "About Us");
    this.title.setTitle("Market Mowers - Terms and Conditions");
  }

  ngOnInit(): void {
  }

}
