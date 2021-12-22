import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { AppService } from 'src/app/app.service';

@Component({
  selector: 'app-feedback',
  templateUrl: './feedback.component.html',
  styleUrls: ['./feedback.component.scss']
})
export class FeedbackComponent {

  constructor(public dialog: MatDialog) { }

  openDialog() {
    const dialogRef = this.dialog.open(DialogFeedbackComponent);

    dialogRef.afterClosed().subscribe(result => {
      console.log(`Dialog result: ${result}`);
    });
  }

}


@Component({
  selector: 'dialog-feedback-popup',
  templateUrl: 'dialog-feedback-popup.html',
})
export class DialogFeedbackComponent implements OnInit {

  respStatus = '';
  feedbackForm: FormGroup;

  constructor(public appService: AppService, private formBuilder: FormBuilder, private router: Router) { }

  ngOnInit() {
    this.feedbackForm = this.formBuilder.group({
      description: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(255)]]
    })
  }

  onPostFeedback() {
    this.respStatus = 'loading';
    let postData = {
      "path": this.router.url,
      "feedback": this.feedbackForm.get('description')?.value
    };
    console.log(postData);
    this.appService.postFeedback(postData).subscribe((res: any) => {
      this.respStatus = 'success';
    }, (err: any) => {
      this.respStatus = 'error';
    });
  }
}