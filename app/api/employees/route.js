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

export async function GET(req) {
  try {
    if (!isAuthenticated(req)) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    await connectDB();
    const employees = await Employee.find().sort({ createdAt: -1 }).lean();
    return NextResponse.json({ employees }, { status: 200 });
  } catch (error) {
    console.error("GET EMPLOYEES ERROR:", error);
    return NextResponse.json(
      { message: 'Failed to fetch employees.', error: error.message },
      { status: 500 }
    );
  }
}

export async function POST(req) {
  try {
    if (!isAuthenticated(req)) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    await connectDB();
    const body = await req.json();
    const { employeeId, fullName, email, phoneNumber, department, designation, salary, joiningDate } = body;

    // Validate inputs
    if (!employeeId || !fullName || !email || !phoneNumber || !department || !designation || salary === undefined || !joiningDate) {
      return NextResponse.json({ message: 'All fields are required.' }, { status: 400 });
    }

    // Check if employeeId or email already exists
    const existingId = await Employee.findOne({ employeeId });
    if (existingId) {
      return NextResponse.json({ message: 'Employee ID already exists.' }, { status: 409 });
    }

    const existingEmail = await Employee.findOne({ email });
    if (existingEmail) {
      return NextResponse.json({ message: 'Employee email already exists.' }, { status: 409 });
    }

    // Create the employee
    const newEmployee = await Employee.create({
      employeeId,
      fullName,
      email,
      phoneNumber,
      department,
      designation,
      salary: Number(salary),
      joiningDate: new Date(joiningDate),
    });

    return NextResponse.json({ message: 'Employee added successfully!', employee: newEmployee }, { status: 201 });
  } catch (error) {
    console.error("POST EMPLOYEE ERROR:", error);
    return NextResponse.json(
      { message: 'Failed to add employee.', error: error.message },
      { status: 500 }
    );
  }
}
