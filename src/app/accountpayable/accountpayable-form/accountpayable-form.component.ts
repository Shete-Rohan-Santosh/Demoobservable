import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { AccountPayable } from '../account-payable.dto';
import { AccountPayableService } from '../account-payable.service';

@Component({
  selector: 'app-accountpayable-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './accountpayable-form.component.html',
  styleUrl: './accountpayable-form.component.css'
})
export class AccountpayableFormComponent implements OnInit {
  payable: AccountPayable = {
    id: 0,
    vendorName: '',
    invoiceNumber: '',
    amount: 0,
    dueDate: '',
    status: 'Pending',
    description: ''
  };
  isEditMode = false;
  loading = false;
  error = '';
  pageTitle = 'Add New Invoice';

  constructor(
    private service: AccountPayableService,
    private route: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.isEditMode = true;
      this.pageTitle = 'Edit Invoice';
      this.loading = true;
      this.service.getById(+idParam).subscribe({
        next: (data) => {
          this.payable = data;
          this.loading = false;
        },
        error: (err) => {
          this.error = 'Failed to load invoice details.';
          this.loading = false;
          console.error('Error loading payable:', err);
        }
      });
    }
  }

  onSubmit(): void {
    this.loading = true;
    this.error = '';

    if (this.isEditMode) {
      this.service.update(this.payable.id, this.payable).subscribe({
        next: () => {
          this.loading = false;
          this.router.navigate(['/account-payable']);
        },
        error: (err) => {
          this.error = 'Failed to update invoice. Please try again.';
          this.loading = false;
          console.error('Error updating payable:', err);
        }
      });
    } else {
      this.service.create(this.payable).subscribe({
        next: () => {
          this.loading = false;
          this.router.navigate(['/account-payable']);
        },
        error: (err) => {
          this.error = 'Failed to create invoice. Please try again.';
          this.loading = false;
          console.error('Error creating payable:', err);
        }
      });
    }
  }

  goBack(): void {
    this.router.navigate(['/account-payable']);
  }
}

