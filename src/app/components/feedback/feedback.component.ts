import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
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

  feedbackForm: FormGroup;
  durationInSeconds = 5;

  constructor(public appService: AppService, private formBuilder: FormBuilder, private router: Router, private snackBar: MatSnackBar) { }

  ngOnInit() {
    this.feedbackForm = this.formBuilder.group({
      description: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(255)]]
    });
  }

  onPostFeedback() {
    let postData = {
      "path": this.router.url,
      "feedback": this.feedbackForm.get('description')?.value
    };
    this.appService.postFeedback(postData).subscribe((res: any) => {
      console.log(res);
      this.openSnackBar(
        "Thanks for your valuable feedback!",
        "Close",
        {
          horizontalPosition: 'end',
          verticalPosition: 'top',
          duration: 3000
        });

    }, (err: any) => {
      console.log(err);
      this.openSnackBar(
        "Feedback not submitted. Please try again after sometime.",
        "Close",
        {
          horizontalPosition: 'end',
          verticalPosition: 'top',
          duration: 3000
        });
    });
  }

  openSnackBar(message: string, action: string, params: object) {
    this.snackBar.open(message, action, params);
  }
}