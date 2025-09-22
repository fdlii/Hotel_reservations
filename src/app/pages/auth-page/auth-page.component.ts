import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { RouterModule } from '@angular/router';
import { RouterLinkActive } from '@angular/router';
import { RegisterService } from '../../shared/services/register.service';
import { NgIf } from '@angular/common';
import { DataService } from '../../shared/services/data.service';

@Component({
  selector: 'app-auth-page',
  standalone: true,
  imports: [ReactiveFormsModule, NgIf, RouterLinkActive, RouterModule],
  templateUrl: './auth-page.component.html',
  styleUrls: ['./auth-page.component.scss']
})
export class AuthPageComponent implements OnInit {
  loginForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private registerService: RegisterService,
    private router: Router,
    private dataService: DataService
  ) {}

  ngOnInit(): void {
    this.loginForm = this.fb.group({
      login: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8)]]
    });

    // Извлечение данных пользователя из localStorage при инициализации компонента
    /* const savedLogin = localStorage.getItem('login');
    if (savedLogin) {
      this.dataService.setLogin(savedLogin);
      this.router.navigate(['/layout']);
    } */
  }

  getUserData(login: string, password: string): void {
    this.registerService.loginUser({ login: login, password: password }).subscribe(
      (response: any) => {
        if (response && response.length > 0) {
          if (response[0].login === login && response[0].password === password) {
            if (response[0].adminstatus === true) {
              this.router.navigate(['admin']);
            } else {
              this.dataService.setLogin(login);
              // Сохранение данных пользователя в localStorage
              localStorage.setItem('login', login);
              this.router.navigate(['/layout']);
            }
          } else {
            alert("Пользователя с такими данными не существует!");
          }
        } else {
          alert("Пользователя с такими данными не существует!");
        }
      },
      (error: any) => {
        console.error('Error retrieving user data', error);
      }
    );
  }

  onSubmit(): void {
    if (this.loginForm.valid) {
      const login = this.loginForm.value.login;
      const password = this.loginForm.value.password;
      this.getUserData(login, password);
    }
  }
}
