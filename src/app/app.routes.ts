import { Routes } from '@angular/router';
import { AccountpayableListComponent } from './accountpayable/accountpayable-list/accountpayable-list.component';
import { AccountpayableFormComponent } from './accountpayable/accountpayable-form/accountpayable-form.component';

export const routes: Routes = [
  { path: '', redirectTo: '/account-payable', pathMatch: 'full' },
  { path: 'account-payable', component: AccountpayableListComponent },
  { path: 'account-payable/new', component: AccountpayableFormComponent },
  { path: 'account-payable/edit/:id', component: AccountpayableFormComponent }
];
