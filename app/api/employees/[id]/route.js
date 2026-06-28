import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import Employee from '@/models/Employee';
import jwt from 'jsonwebtoken';

function isAuthenticated(req) {
  try {
    const token = req.cookies.get('token')?.value;
    if (!token) return false;
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    return decoded;
  } catch (error) {
    return false;
  }
}

export async function GET(req, { params }) {
  try {
    if (!isAuthenticated(req)) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    await connectDB();
    const { id } = await params;
    const employee = await Employee.findById(id).lean();
    if (!employee) {
      return NextResponse.json({ message: 'Employee not found.' }, { status: 404 });
    }

    return NextResponse.json({ employee }, { status: 200 });
  } catch (error) {
    console.error("GET EMPLOYEE ID ERROR:", error);
    return NextResponse.json(
      { message: 'Failed to fetch employee.', error: error.message },
      { status: 500 }
    );
  }
}

export async function PUT(req, { params }) {
  try {
    if (!isAuthenticated(req)) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    await connectDB();
    const { id } = await params;
    const body = await req.json();
    const { employeeId, fullName, email, phoneNumber, department, designation, salary, joiningDate } = body;

    // Validate inputs
    if (!employeeId || !fullName || !email || !phoneNumber || !department || !designation || salary === undefined || !joiningDate) {
      return NextResponse.json({ message: 'All fields are required.' }, { status: 400 });
    }

    // Check if employeeId or email already exists in OTHER records
    const existingId = await Employee.findOne({ employeeId, _id: { $ne: id } });
    if (existingId) {
      return NextResponse.json({ message: 'Employee ID already exists.' }, { status: 409 });
    }

    const existingEmail = await Employee.findOne({ email, _id: { $ne: id } });
    if (existingEmail) {
      return NextResponse.json({ message: 'Employee email already exists.' }, { status: 409 });
    }

    const updatedEmployee = await Employee.findByIdAndUpdate(
      id,
      {
        employeeId,
        fullName,
        email,
        phoneNumber,
        department,
        designation,
        salary: Number(salary),
        joiningDate: new Date(joiningDate),
      },
      { new: true }
    );

    if (!updatedEmployee) {
      return NextResponse.json({ message: 'Employee not found.' }, { status: 404 });
    }

    return NextResponse.json({ message: 'Employee updated successfully!', employee: updatedEmployee }, { status: 200 });
  } catch (error) {
    console.error("PUT EMPLOYEE ERROR:", error);
    return NextResponse.json(
      { message: 'Failed to update employee.', error: error.message },
      { status: 500 }
    );
  }
}

export async function DELETE(req, { params }) {
  try {
    if (!isAuthenticated(req)) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    await connectDB();
    const { id } = await params;
    const deletedEmployee = await Employee.findByIdAndDelete(id);

    if (!deletedEmployee) {
      return NextResponse.json({ message: 'Employee not found.' }, { status: 404 });
    }

    return NextResponse.json({ message: 'Employee deleted successfully!' }, { status: 200 });
  } catch (error) {
    console.error("DELETE EMPLOYEE ERROR:", error);
    return NextResponse.json(
      { message: 'Failed to delete employee.', error: error.message },
      { status: 500 }
    );
  }
}
