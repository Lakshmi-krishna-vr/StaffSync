import { connectDB } from '@/lib/mongodb';
import Employee from '@/models/Employee';
import Link from 'next/link';
import LogoutButton from './LogoutButton'; // Import your new client component

// Forces the page to re-fetch data dynamically instead of caching it statically
export const dynamic = 'force-dynamic';

export default async function DashboardPage() {
  // Connect to the database on the server
  await connectDB();
  
  // Fetch statistics directly from MongoDB
  const totalEmployees = await Employee.countDocuments();
  
  // Get distinct departments and their counts using MongoDB Aggregation
  const deptStats = await Employee.aggregate([
    { $group: { _id: "$department", count: { $sum: 1 } } }
  ]);
  
  const totalDepartments = deptStats.length;

  // Fetch the 5 most recently added employees for the preview list
  const recentEmployees = await Employee.find()
    .sort({ createdAt: -1 })
    .limit(5)
    .lean();

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard Overview</h1>
          <p className="mt-1 text-gray-500">Welcome back! Here is what's happening today.</p>
        </div>
        {/* Insert your client-side Logout Button here! */}
        <LogoutButton />
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-gray-500 text-sm font-medium">Total Employees</h3>
          <p className="text-3xl font-bold text-gray-900 mt-2">{totalEmployees}</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-gray-500 text-sm font-medium">Departments</h3>
          <p className="text-3xl font-bold text-gray-900 mt-2">{totalDepartments}</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-center">
          <Link 
            href="/dashboard/employees/new" 
            className="w-full text-center bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition-colors"
          >
            + Add New Employee
          </Link>
        </div>
      </div>

      {/* Employee List Preview */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden mt-8">
        <div className="flex justify-between items-center p-6 border-b border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900">Recently Added Employees</h2>
          <Link href="/dashboard/employees" className="text-blue-600 hover:underline text-sm font-medium">
            View All
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-500">
            <thead className="bg-gray-50 text-gray-700 uppercase">
              <tr>
                <th className="px-6 py-3">Name</th>
                <th className="px-6 py-3">Department</th>
                <th className="px-6 py-3">Designation</th>
              </tr>
            </thead>
            <tbody>
              {recentEmployees.length === 0 ? (
                <tr>
                  <td colSpan="3" className="px-6 py-8 text-center text-gray-500">
                    No employees added yet.
                  </td>
                </tr>
              ) : (
                recentEmployees.map((emp) => (
                  <tr key={emp._id.toString()} className="border-b hover:bg-gray-50">
                    <td className="px-6 py-4 font-medium text-gray-900">{emp.fullName}</td>
                    <td className="px-6 py-4">{emp.department}</td>
                    <td className="px-6 py-4">{emp.designation}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}