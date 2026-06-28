import Link from 'next/link';
import { Eye, Edit, Trash2, Mail, Phone } from 'lucide-react';

export default function EmployeeCard({ employee, onDelete }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center text-lg font-bold">
            {employee.fullName.charAt(0)}
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">{employee.fullName}</h3>
            <p className="text-sm text-gray-500">{employee.designation}</p>
          </div>
        </div>
        <span className="bg-indigo-50 text-indigo-700 px-2.5 py-0.5 rounded-full text-xs font-medium">
          {employee.department}
        </span>
      </div>

      <div className="space-y-2 mb-6 flex-1">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Mail size={16} className="text-gray-400" />
          <span className="truncate">{employee.email}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Phone size={16} className="text-gray-400" />
          <span>{employee.phoneNumber}</span>
        </div>
      </div>

      <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-100">
        <Link 
          href={`/dashboard/employees/${employee._id}`}
          className="text-gray-400 hover:text-green-600 transition-colors p-2 hover:bg-green-50 rounded-md"
          title="View Details"
        >
          <Eye size={18} />
        </Link>
        <Link 
          href={`/dashboard/employees/${employee._id}/edit`}
          className="text-gray-400 hover:text-indigo-600 transition-colors p-2 hover:bg-indigo-50 rounded-md"
          title="Edit"
        >
          <Edit size={18} />
        </Link>
        <button 
          onClick={() => onDelete(employee._id)}
          className="text-gray-400 hover:text-red-600 transition-colors p-2 hover:bg-red-50 rounded-md"
          title="Delete"
        >
          <Trash2 size={18} />
        </button>
      </div>
    </div>
  );
}