import { connectDB } from '@/lib/mongodb';
import Employee from '@/models/Employee';
import EmployeeListClient from './EmployeeListClient';

export const dynamic = 'force-dynamic';

export default async function EmployeesPage() {
  await connectDB();
  const employeesData = await Employee.find().sort({ createdAt: -1 }).lean();
  
  // Make sure the data is serializable for client components
  const employees = employeesData.map((emp) => ({
    ...emp,
    _id: emp._id.toString(),
    joiningDate: emp.joiningDate ? emp.joiningDate.toISOString() : null,
    createdAt: emp.createdAt ? emp.createdAt.toISOString() : null,
    updatedAt: emp.updatedAt ? emp.updatedAt.toISOString() : null,
  }));

  return <EmployeeListClient initialEmployees={employees} />;
}