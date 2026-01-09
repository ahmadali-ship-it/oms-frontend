// Mock employee data for frontend development
export const MOCK_EMPLOYEES = [
  {
    id: '1',
    name: 'John Admin',
    email: 'admin@company.com',
    phone: '+1 234 567 890',
    department: 'Management',
    designation: 'System Administrator',
    joiningDate: '2020-01-15',
    status: 'active',
    role: 'admin',
    avatar: null,
  },
  {
    id: '2',
    name: 'Jane Employee',
    email: 'employee@company.com',
    phone: '+1 234 567 891',
    department: 'Engineering',
    designation: 'Software Developer',
    joiningDate: '2022-03-20',
    status: 'active',
    role: 'employee',
    avatar: null,
  },
  {
    id: '3',
    name: 'Michael Chen',
    email: 'michael.chen@company.com',
    phone: '+1 234 567 892',
    department: 'Engineering',
    designation: 'Senior Developer',
    joiningDate: '2021-06-10',
    status: 'active',
    role: 'employee',
    avatar: null,
  },
  {
    id: '4',
    name: 'Sarah Johnson',
    email: 'sarah.johnson@company.com',
    phone: '+1 234 567 893',
    department: 'Human Resources',
    designation: 'HR Manager',
    joiningDate: '2019-08-22',
    status: 'active',
    role: 'employee',
    avatar: null,
  },
  {
    id: '5',
    name: 'David Williams',
    email: 'david.williams@company.com',
    phone: '+1 234 567 894',
    department: 'Marketing',
    designation: 'Marketing Manager',
    joiningDate: '2020-11-05',
    status: 'active',
    role: 'employee',
    avatar: null,
  },
  {
    id: '6',
    name: 'Emily Brown',
    email: 'emily.brown@company.com',
    phone: '+1 234 567 895',
    department: 'Sales',
    designation: 'Sales Executive',
    joiningDate: '2023-01-15',
    status: 'active',
    role: 'employee',
    avatar: null,
  },
  {
    id: '7',
    name: 'Robert Taylor',
    email: 'robert.taylor@company.com',
    phone: '+1 234 567 896',
    department: 'Finance',
    designation: 'Financial Analyst',
    joiningDate: '2021-04-18',
    status: 'active',
    role: 'employee',
    avatar: null,
  },
  {
    id: '8',
    name: 'Lisa Anderson',
    email: 'lisa.anderson@company.com',
    phone: '+1 234 567 897',
    department: 'Product',
    designation: 'Product Manager',
    joiningDate: '2020-09-01',
    status: 'active',
    role: 'employee',
    avatar: null,
  },
  {
    id: '9',
    name: 'James Martinez',
    email: 'james.martinez@company.com',
    phone: '+1 234 567 898',
    department: 'Design',
    designation: 'UI/UX Designer',
    joiningDate: '2022-07-25',
    status: 'active',
    role: 'employee',
    avatar: null,
  },
  {
    id: '10',
    name: 'Jennifer Garcia',
    email: 'jennifer.garcia@company.com',
    phone: '+1 234 567 899',
    department: 'Customer Support',
    designation: 'Support Executive',
    joiningDate: '2023-03-10',
    status: 'active',
    role: 'employee',
    avatar: null,
  },
  {
    id: '11',
    name: 'William Lee',
    email: 'william.lee@company.com',
    phone: '+1 234 567 900',
    department: 'Engineering',
    designation: 'Tech Lead',
    joiningDate: '2019-12-01',
    status: 'active',
    role: 'employee',
    avatar: null,
  },
  {
    id: '12',
    name: 'Amanda White',
    email: 'amanda.white@company.com',
    phone: '+1 234 567 901',
    department: 'Legal',
    designation: 'Legal Counsel',
    joiningDate: '2021-02-14',
    status: 'inactive',
    role: 'employee',
    avatar: null,
  },
  {
    id: '13',
    name: 'Christopher Harris',
    email: 'chris.harris@company.com',
    phone: '+1 234 567 902',
    department: 'Operations',
    designation: 'Operations Manager',
    joiningDate: '2020-05-20',
    status: 'active',
    role: 'employee',
    avatar: null,
  },
  {
    id: '14',
    name: 'Stephanie Clark',
    email: 'stephanie.clark@company.com',
    phone: '+1 234 567 903',
    department: 'Marketing',
    designation: 'Marketing Executive',
    joiningDate: '2023-06-01',
    status: 'active',
    role: 'employee',
    avatar: null,
  },
  {
    id: '15',
    name: 'Daniel Robinson',
    email: 'daniel.robinson@company.com',
    phone: '+1 234 567 904',
    department: 'Engineering',
    designation: 'Junior Developer',
    joiningDate: '2024-01-08',
    status: 'active',
    role: 'employee',
    avatar: null,
  },
];

// Helper function to simulate API delay
export const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Mock API functions
export const mockEmployeesApi = {
  getAll: async ({ page = 1, search = '', sort = 'name', order = 'asc', department = '', designation = '', limit = 10 }) => {
    await delay(500);
    
    let filtered = [...MOCK_EMPLOYEES];
    
    // Search filter
    if (search) {
      const searchLower = search.toLowerCase();
      filtered = filtered.filter(emp => 
        emp.name.toLowerCase().includes(searchLower) ||
        emp.email.toLowerCase().includes(searchLower)
      );
    }
    
    // Department filter
    if (department) {
      filtered = filtered.filter(emp => emp.department === department);
    }
    
    // Designation filter
    if (designation) {
      filtered = filtered.filter(emp => emp.designation === designation);
    }
    
    // Sorting
    filtered.sort((a, b) => {
      let aVal = a[sort];
      let bVal = b[sort];
      
      if (sort === 'joiningDate') {
        aVal = new Date(aVal);
        bVal = new Date(bVal);
      } else {
        aVal = aVal?.toLowerCase?.() || aVal;
        bVal = bVal?.toLowerCase?.() || bVal;
      }
      
      if (order === 'asc') {
        return aVal > bVal ? 1 : -1;
      }
      return aVal < bVal ? 1 : -1;
    });
    
    // Pagination
    const total = filtered.length;
    const totalPages = Math.ceil(total / limit);
    const start = (page - 1) * limit;
    const data = filtered.slice(start, start + limit);
    
    return {
      data,
      pagination: {
        page,
        limit,
        total,
        totalPages,
      },
    };
  },
  
  getById: async (id) => {
    await delay(300);
    const employee = MOCK_EMPLOYEES.find(emp => emp.id === id);
    if (!employee) {
      throw new Error('Employee not found');
    }
    return employee;
  },
  
  create: async (data) => {
    await delay(500);
    const newEmployee = {
      ...data,
      id: String(MOCK_EMPLOYEES.length + 1),
      status: 'active',
      role: 'employee',
      avatar: null,
    };
    MOCK_EMPLOYEES.push(newEmployee);
    return newEmployee;
  },
  
  update: async (id, data) => {
    await delay(500);
    const index = MOCK_EMPLOYEES.findIndex(emp => emp.id === id);
    if (index === -1) {
      throw new Error('Employee not found');
    }
    MOCK_EMPLOYEES[index] = { ...MOCK_EMPLOYEES[index], ...data };
    return MOCK_EMPLOYEES[index];
  },
  
  delete: async (id) => {
    await delay(500);
    const index = MOCK_EMPLOYEES.findIndex(emp => emp.id === id);
    if (index === -1) {
      throw new Error('Employee not found');
    }
    MOCK_EMPLOYEES.splice(index, 1);
    return { success: true };
  },
};
