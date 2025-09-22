import { Routes } from '@angular/router';
import { AuthPageComponent } from './pages/auth-page/auth-page.component';
import { MainPageComponent } from './pages/main-page/main-page.component';
import { LayoutComponent } from './common-ui/layout/layout.component';
import { DataPageComponent } from './pages/data-page/data-page.component';
import { RegisterPageComponent } from './pages/register-page/register-page.component';
import { AboutComponent } from './pages/about/about.component';
import { PoliticsComponent } from './pages/politics/politics.component';
import { PassportComponent } from './pages/passport/passport.component';
import { PaymentComponent } from './pages/payment/payment.component';
import { AdminPageComponent } from './pages/admin-page/admin-page.component';
import { TripPageComponent } from './pages/trip-page/trip-page.component';

export const routes: Routes = [
    {path:'',  component: AuthPageComponent},
    {path:'layout', component: LayoutComponent, children: [
        {path: '', component: MainPageComponent},
        {path:'data', component: DataPageComponent},
        {path: 'passport', component: PassportComponent},
        {path: 'about', component: AboutComponent},
        {path: 'politics', component: PoliticsComponent},
        {path: 'payment', component: PaymentComponent},
        {path: 'trip', component: TripPageComponent}
    ]},
    {path:'register', component: RegisterPageComponent},
    {path: 'admin', component: AdminPageComponent}
];
