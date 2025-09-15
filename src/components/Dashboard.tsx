import { useState } from 'react';
import { Employee } from '../types/employee';
import { mockEmployees, mockTransactions } from '../data/mockData';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Users, UserCheck, DollarSign, TrendingUp, Building, AlertCircle } from 'lucide-react';

export function Dashboard() {
  const [employees] = useState<Employee[]>(mockEmployees);
  const [transactions] = useState(mockTransactions);

  const totalEmployees = employees.length;
  const unionMembers = employees.filter(emp => emp.unionMember).length;
  const activeMembers = employees.filter(emp => emp.unionMember && emp.membershipStatus === 'active').length;
  
  const totalCollected = transactions
    .filter(t => t.status === 'completed' && t.amount > 0)
    .reduce((sum, t) => sum + t.amount, 0);
  
  const pendingTransactions = transactions.filter(t => t.status === 'pending').length;
  
  const departmentCounts = employees.reduce((acc, emp) => {
    acc[emp.department] = (acc[emp.department] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const membershipRate = ((unionMembers / totalEmployees) * 100).toFixed(1);

  return (
    <div className="space-y-6">
      <div>
        <h1>Dashboard</h1>
        <p className="text-muted-foreground">Overview of union membership and employee information</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Employees</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalEmployees}</div>
            <p className="text-xs text-muted-foreground">
              Across all departments
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Union Members</CardTitle>
            <UserCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{unionMembers}</div>
            <p className="text-xs text-muted-foreground">
              {membershipRate}% membership rate
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Members</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeMembers}</div>
            <p className="text-xs text-muted-foreground">
              {unionMembers > 0 ? ((activeMembers / unionMembers) * 100).toFixed(1) : 0}% of union members
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Collected</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(totalCollected)}</div>
            <p className="text-xs text-muted-foreground">
              From union fees and assessments
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Building className="h-5 w-5" />
              Employees by Department
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {Object.entries(departmentCounts).map(([department, count]) => (
                <div key={department} className="flex justify-between items-center">
                  <span>{department}</span>
                  <div className="flex items-center gap-2">
                    <div className="w-16 h-2 bg-muted rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-primary rounded-full"
                        style={{ width: `${(count / totalEmployees) * 100}%` }}
                      />
                    </div>
                    <span className="text-sm font-medium w-8 text-right">{count}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertCircle className="h-5 w-5" />
              Recent Activity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm">Pending Transactions</span>
                <span className="font-medium">{pendingTransactions}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">New Members This Month</span>
                <span className="font-medium">2</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Membership Renewals Due</span>
                <span className="font-medium">5</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Outstanding Fees</span>
                <span className="font-medium text-amber-600">{formatCurrency(135.00)}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Quick Stats</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">{activeMembers}</div>
              <div className="text-sm text-muted-foreground">Active Members</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-amber-600">
                {employees.filter(emp => emp.unionMember && emp.membershipStatus === 'inactive').length}
              </div>
              <div className="text-sm text-muted-foreground">Inactive Members</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-red-600">
                {employees.filter(emp => emp.unionMember && emp.membershipStatus === 'suspended').length}
              </div>
              <div className="text-sm text-muted-foreground">Suspended Members</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-600">
                {employees.filter(emp => !emp.unionMember).length}
              </div>
              <div className="text-sm text-muted-foreground">Non-Members</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}