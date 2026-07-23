export interface AccountPayable {
  id: number;
  vendorName: string;
  invoiceNumber: string;
  amount: number;
  dueDate: string;
  status: 'Pending' | 'Paid' | 'Overdue';
  description: string;
}

