import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ReactiveFormsModule, Validators } from '@angular/forms';
import { FormGroup } from '@angular/forms';
import { NgIf } from '@angular/common';
import { FormBuilder } from '@angular/forms';

@Component({
  selector: 'app-passport',
  standalone: true,
  imports: [ReactiveFormsModule, NgIf],
  templateUrl: './passport.component.html',
  styleUrl: './passport.component.scss'
})
export class PassportComponent {
  passportForm!: FormGroup;
  namePattern: string | RegExp;
  seriesPattern: RegExp;

  constructor(private router: Router, private formbuilder: FormBuilder) {
    this.namePattern = "^[А-ЯЁ][а-яё]+ [А-ЯЁ][а-яё]+ [А-ЯЁ][а-яё]+$";
    this.seriesPattern = new RegExp("^\\d{4}\\s*\\d{6}$");
  }

  ngOnInit(){
    this.passportForm = this.formbuilder.group({
      fullName: ['', [Validators.required, Validators.pattern(this.namePattern)]],
      seriesAndNumber: ['', [Validators.required, Validators.pattern(this.seriesPattern)]],
      gettingDate: ['', [Validators.required]]
    })
  }
  goToPayment() {
    this.router.navigate(['layout', 'payment']);
   }

}
