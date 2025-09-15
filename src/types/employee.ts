export interface Employee {
  id: string;
  // Basic Information
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  gender: 'male' | 'female' | 'other';
  nationalId: string;
  email: string;
  phone: string;
  
  // Job Information
  employeeId: string;
  department: string;
  position: string;
  hireDate: string;
  employmentType: 'full-time' | 'part-time' | 'contract';
  salary: number;
  workPhone?: string;
  
  // Address Information
  address: string;
  city: string;
  postcode: string;
  country: string;
  
  // Union Information
  unionMember: boolean;
  membershipDate?: string;
  membershipStatus: 'active' | 'inactive' | 'suspended';
}

export interface UnionTransaction {
  id: string;
  employeeId: string;
  type: 'membership_fee' | 'special_assessment' | 'refund' | 'fine';
  amount: number;
  date: string;
  description: string;
  status: 'completed' | 'pending' | 'failed';
  paymentMethod: 'cash' | 'bank_transfer' | 'check' | 'payroll_deduction';
  reference?: string;
}