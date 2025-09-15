import { useState } from 'react';
import { Employee, UnionTransaction } from '../types/employee';
import { mockTransactions } from '../data/mockData';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Badge } from './ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { ArrowLeft, Edit, MapPin, Phone, Mail, Building, DollarSign, Calendar, CreditCard } from 'lucide-react';

interface EmployeeProfileProps {
  employee: Employee;
  onBack: () => void;
  onEdit: (employee: Employee) => void;
}

export function EmployeeProfile({ employee, onBack, onEdit }: EmployeeProfileProps) {
  const [transactions] = useState<UnionTransaction[]>(
    mockTransactions.filter(t => t.employeeId === employee.id)
  );

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getTransactionIcon = (type: UnionTransaction['type']) => {
    switch (type) {
      case 'membership_fee':
        return <CreditCard className="w-4 h-4" />;
      case 'special_assessment':
        return <DollarSign className="w-4 h-4" />;
      case 'refund':
        return <ArrowLeft className="w-4 h-4" />;
      case 'fine':
        return <DollarSign className="w-4 h-4 text-destructive" />;
      default:
        return <CreditCard className="w-4 h-4" />;
    }
  };

  const totalPaid = transactions
    .filter(t => t.status === 'completed' && t.amount > 0)
    .reduce((sum, t) => sum + t.amount, 0);

  const totalRefunded = transactions
    .filter(t => t.status === 'completed' && t.amount < 0)
    .reduce((sum, t) => sum + Math.abs(t.amount), 0);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-4">
          <Button variant="outline" onClick={onBack}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to List
          </Button>
          <div>
            <h1>{employee.firstName} {employee.lastName}</h1>
            <p className="text-muted-foreground">Employee ID: {employee.employeeId}</p>
          </div>
        </div>
        <Button onClick={() => onEdit(employee)}>
          <Edit className="w-4 h-4 mr-2" />
          Edit Employee
        </Button>
      </div>

      <Tabs defaultValue="basic" className="space-y-6">
        <TabsList>
          <TabsTrigger value="basic">Basic Information</TabsTrigger>
          <TabsTrigger value="job">Job Information</TabsTrigger>
          <TabsTrigger value="transactions">Union Transactions</TabsTrigger>
        </TabsList>

        <TabsContent value="basic" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Personal Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm text-muted-foreground">First Name</label>
                    <p>{employee.firstName}</p>
                  </div>
                  <div>
                    <label className="text-sm text-muted-foreground">Last Name</label>
                    <p>{employee.lastName}</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm text-muted-foreground">Date of Birth</label>
                    <p>{formatDate(employee.dateOfBirth)}</p>
                  </div>
                  <div>
                    <label className="text-sm text-muted-foreground">Gender</label>
                    <p className="capitalize">{employee.gender}</p>
                  </div>
                </div>
                <div>
                  <label className="text-sm text-muted-foreground">National ID</label>
                  <p className="font-mono">{employee.nationalId}</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-muted-foreground" />
                  <div>
                    <label className="text-sm text-muted-foreground">Email</label>
                    <p>{employee.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-muted-foreground" />
                  <div>
                    <label className="text-sm text-muted-foreground">Phone</label>
                    <p>{employee.phone}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-muted-foreground mt-1" />
                  <div>
                    <label className="text-sm text-muted-foreground">Address</label>
                    <p>{employee.address}</p>
                    <p>{employee.city}, {employee.postcode}</p>
                    <p>{employee.country}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Union Membership</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="text-sm text-muted-foreground">Membership Status</label>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge variant={employee.unionMember ? "default" : "secondary"}>
                      {employee.unionMember ? 'Active Member' : 'Non-Member'}
                    </Badge>
                  </div>
                </div>
                {employee.unionMember && employee.membershipDate && (
                  <div>
                    <label className="text-sm text-muted-foreground">Member Since</label>
                    <p>{formatDate(employee.membershipDate)}</p>
                  </div>
                )}
                {employee.unionMember && (
                  <div>
                    <label className="text-sm text-muted-foreground">Status</label>
                    <Badge 
                      variant={employee.membershipStatus === 'active' ? 'default' : 
                               employee.membershipStatus === 'suspended' ? 'destructive' : 'secondary'}
                    >
                      {employee.membershipStatus}
                    </Badge>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="job" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Employment Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-2">
                  <Building className="w-4 h-4 text-muted-foreground" />
                  <div>
                    <label className="text-sm text-muted-foreground">Department</label>
                    <p>{employee.department}</p>
                  </div>
                </div>
                <div>
                  <label className="text-sm text-muted-foreground">Position</label>
                  <p>{employee.position}</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm text-muted-foreground">Employment Type</label>
                    <Badge variant="outline" className="capitalize">
                      {employee.employmentType}
                    </Badge>
                  </div>
                  <div>
                    <label className="text-sm text-muted-foreground">Hire Date</label>
                    <p>{formatDate(employee.hireDate)}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Compensation & Contact</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-2">
                  <DollarSign className="w-4 h-4 text-muted-foreground" />
                  <div>
                    <label className="text-sm text-muted-foreground">Annual Salary</label>
                    <p>{formatCurrency(employee.salary)}</p>
                  </div>
                </div>
                {employee.workPhone && (
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-muted-foreground" />
                    <div>
                      <label className="text-sm text-muted-foreground">Work Phone</label>
                      <p>{employee.workPhone}</p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="transactions" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-2">
                  <DollarSign className="w-4 h-4 text-green-600" />
                  <div>
                    <p className="text-sm text-muted-foreground">Total Paid</p>
                    <p className="text-2xl font-semibold text-green-600">{formatCurrency(totalPaid)}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-2">
                  <ArrowLeft className="w-4 h-4 text-blue-600" />
                  <div>
                    <p className="text-sm text-muted-foreground">Total Refunded</p>
                    <p className="text-2xl font-semibold text-blue-600">{formatCurrency(totalRefunded)}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-2">
                  <CreditCard className="w-4 h-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Total Transactions</p>
                    <p className="text-2xl font-semibold">{transactions.length}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Transaction History</CardTitle>
            </CardHeader>
            <CardContent>
              {transactions.length > 0 ? (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Date</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Payment Method</TableHead>
                      <TableHead>Reference</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {transactions.map((transaction) => (
                      <TableRow key={transaction.id}>
                        <TableCell>{formatDate(transaction.date)}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            {getTransactionIcon(transaction.type)}
                            <span className="capitalize">{transaction.type.replace('_', ' ')}</span>
                          </div>
                        </TableCell>
                        <TableCell>{transaction.description}</TableCell>
                        <TableCell>
                          <span className={transaction.amount < 0 ? 'text-red-600' : 'text-green-600'}>
                            {formatCurrency(Math.abs(transaction.amount))}
                          </span>
                        </TableCell>
                        <TableCell>
                          <Badge 
                            variant={transaction.status === 'completed' ? 'default' : 
                                   transaction.status === 'pending' ? 'secondary' : 'destructive'}
                          >
                            {transaction.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="capitalize">
                          {transaction.paymentMethod.replace('_', ' ')}
                        </TableCell>
                        <TableCell className="font-mono text-sm">
                          {transaction.reference}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <CreditCard className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>No transactions found for this employee.</p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}