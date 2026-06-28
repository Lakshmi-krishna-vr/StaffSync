import { connectDB } from '@/lib/mongodb';
import Employee from '@/models/Employee';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Edit, Mail, Phone, Building, Briefcase, DollarSign, Calendar } from 'lucide-react';

export default async function EmployeeDetailsPage({ params }) {
  // Connect to DB and fetch the specific employee
  await connectDB();
  const { id } = await params;
  const employee = await Employee.findById(id).lean();

  // If the employee doesn't exist, show Next.js built-in 404 page
  if (!employee) {
    notFound();
  }

  // Format the date nicely
  const formattedDate = new Date(employee.joiningDate).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header Section */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link 
            href="/dashboard/employees" 
            className="p-2 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
          >
            <ArrowLeft size={24} />
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Employee Details</h1>
            <p className="mt-1 text-gray-500">{employee.employeeId}</p>
          </div>
        </div>
        <Link 
          href={`/dashboard/employees/${employee._id}/edit`}
          className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors"
        >
          <Edit size={20} />
          Edit Profile
        </Link>
      </div>

      {/* Profile Card */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-8 border-b border-gray-100 bg-gray-50">
          <div className="flex items-center gap-6">
            {/* Avatar Placeholder */}
            <div className="w-24 h-24 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center text-3xl font-bold">
              {employee.fullName.charAt(0)}
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">{employee.fullName}</h2>
              <p className="text-lg text-gray-600">{employee.designation}</p>
              <span className="inline-block mt-2 bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-sm font-medium">
                {employee.department}
              </span>
            </div>
          </div>
        </div>

        {/* Details Grid */}
        <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-gray-50 rounded-lg text-gray-500">
              <Mail size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Email Address</p>
              <p className="text-gray-900 font-medium">{employee.email}</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="p-3 bg-gray-50 rounded-lg text-gray-500">
              <Phone size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Phone Number</p>
              <p className="text-gray-900 font-medium">{employee.phoneNumber}</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="p-3 bg-gray-50 rounded-lg text-gray-500">
              <Building size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Department</p>
              <p className="text-gray-900 font-medium">{employee.department}</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="p-3 bg-gray-50 rounded-lg text-gray-500">
              <Briefcase size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Designation</p>
              <p className="text-gray-900 font-medium">{employee.designation}</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="p-3 bg-gray-50 rounded-lg text-gray-500">
              <DollarSign size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Salary</p>
              <p className="text-gray-900 font-medium">${employee.salary.toLocaleString()}</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="p-3 bg-gray-50 rounded-lg text-gray-500">
              <Calendar size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Joining Date</p>
              <p className="text-gray-900 font-medium">{formattedDate}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}