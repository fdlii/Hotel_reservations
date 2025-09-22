import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { DataService } from '../../shared/services/data.service';
import { TripService } from '../../shared/services/trip.service';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { Trip } from '../../shared/models/trip';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-payment',
  standalone: true,
  imports: [FormsModule, NgIf, ReactiveFormsModule],
  templateUrl: './payment.component.html',
  styleUrls: ['./payment.component.scss'],
})
export class PaymentComponent implements OnInit {
  paymentForm: FormGroup;
  price: number = 0;
  basePrice: number = 0;
  trip: Trip = new Trip(0, 0, '', '', 0);
  trips: Trip[] = [];
  login?: string;
  userId?: string;
  dateError: boolean = false;

  constructor(
    private router: Router,
    private dataService: DataService,
    private tripService: TripService,
    private fb: FormBuilder
  ) {
    this.paymentForm = this.fb.group({
      datein: ['', Validators.required],
      dateout: ['', Validators.required],
      cardNumber: ['', [
        Validators.required,
        Validators.pattern(/^\d{16}$/)
      ]],
      cardExpiry: ['', [
        Validators.required,
        Validators.pattern(/^(0[1-9]|1[0-2])\/?([0-9]{2})$/),
        this.validateCardExpiry
      ]],
      cardCvc: ['', [
        Validators.required,
        Validators.pattern(/^\d{3,4}$/)
      ]]
    });
  }

  ngOnInit() {
    this.login = this.dataService.getLogin();
    this.basePrice = this.dataService.getPrice() ?? 0;
    const today = new Date();
    
    this.paymentForm.patchValue({
      datein: this.formatDate(today),
      dateout: this.formatDate(new Date(today.getTime() + 24 * 60 * 60 * 1000))
    });
    
    this.calculatePrice();

    // Подписываемся на изменения дат для валидации
    this.paymentForm.get('datein')?.valueChanges.subscribe(() => {
      this.calculatePrice();
    });
    
    this.paymentForm.get('dateout')?.valueChanges.subscribe(() => {
      this.calculatePrice();
    });
  }

  formatDate(date: Date): string {
    return date.toISOString().split('T')[0];
  }

  calculatePrice() {
    const dateIn = new Date(this.paymentForm.get('datein')?.value);
    const dateOut = new Date(this.paymentForm.get('dateout')?.value);

    if (dateIn > dateOut) {
      this.dateError = true;
      this.price = 0;
    } else {
      this.dateError = false;
      const differenceInMs = dateOut.getTime() - dateIn.getTime();
      const differenceInDays = Math.ceil(differenceInMs / (1000 * 60 * 60 * 24));
      this.price = this.basePrice * (differenceInDays > 0 ? differenceInDays : 1);
    }
  }

  // Валидатор для срока действия карты
  validateCardExpiry(control: AbstractControl): ValidationErrors | null {
    if (control.value) {
      const [month, year] = control.value.split('/').map(Number);
      if (!month || !year) return null;
      
      const expiryDate = new Date(2000 + year, month - 1);
      const currentDate = new Date();
      
      if (expiryDate < currentDate) {
        return { expired: true };
      }
    }
    return null;
  }

  returnToMain() {
    if (this.paymentForm.invalid || this.dateError) {
      this.paymentForm.markAllAsTouched();
      alert('Пожалуйста, заполните все поля корректно');
      return;
    }

    const hotel = this.dataService.getHotel();
    const room = this.dataService.getRoom();

    if (!hotel || !room) {
      console.error('Hotel or Room is not defined');
      alert('Ошибка: Данные отеля или комнаты не найдены.');
      return;
    }

    this.tripService.getTrips(this.login!).subscribe(
      (user) => {
        if (user) {
          this.userId = user.id;
          this.trips = user.trips || [];
        } else {
          console.error('User not found');
          alert('Ошибка: Пользователь не найден.');
          return;
        }

        this.trip = new Trip(
          hotel.id,
          room.id,
          this.paymentForm.get('datein')?.value,
          this.paymentForm.get('dateout')?.value,
          this.price
        );
        
        this.trips.push(this.trip);
        
        this.tripService.setTrips({ ...user, trips: this.trips }, this.userId!).subscribe(
          (response) => {
            alert("Оплата прошла успешно!");
            this.router.navigate(['layout']);
          },
          (error) => {
            console.error(error);
            alert('Произошла ошибка при сохранении данных');
          }
        );
      },
      (error) => {
        console.error(error);
        alert('Произошла ошибка при получении данных пользователя');
      }
    );
  }
}
