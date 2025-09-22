import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { RegisterService } from '../../shared/services/register.service';
import { NgIf } from '@angular/common';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-register-page',
  standalone: true,
  imports: [ReactiveFormsModule, NgIf, RouterModule],
  templateUrl: './register-page.component.html',
  styleUrls: ['./register-page.component.scss']
})
export class RegisterPageComponent implements OnInit {
  loginForm!: FormGroup;
  result: Observable<any> | null;

  constructor(private fb: FormBuilder, private registerService: RegisterService) { 
    this.result = null;
  }

  ngOnInit(): void {
    this.loginForm = this.fb.group({
      login: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8)]],
      passwordconfirm: ['', [Validators.required, Validators.minLength(8)]]
    });
  }

  onSubmit(): void {
    if (this.loginForm.valid && this.loginForm.value.password === this.loginForm.value.passwordconfirm) {
      const userData = {
        login: this.loginForm.value.login,
        password: this.loginForm.value.password
      };
  
      this.registerService.registerUser(userData)!.subscribe(
        (response: any) => {
          alert('Регистрация прошла успешно!');
        },
        (error: any) => {
          if (error.message === 'Пользователь с таким логином уже существует') {
            alert('Пользователь с таким логином уже существует!');
          } else {
            alert('Произошла ошибка при регистрации. Попробуйте снова.');
          }
        }
      );
    } else {
      alert('Пароли должны совпадать!');
    }
  }
  
}
