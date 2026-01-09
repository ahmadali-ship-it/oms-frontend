export const DEPARTMENTS = [
  'ENGINEERING',
  'HR',
  'MARKETING',
  'SALES',
  'FINANCE',
  'OPERATIONS',
];

export const DESIGNATIONS = [
  'INTERN',
  'JUNIOR',
  'SENIOR',
  'LEAD',
  'MANAGER',
];

export const EMPLOYEE_STATUS = {
  ACTIVE: 'ACTIVE',
  INACTIVE: 'INACTIVE',
};

export const ROLES = {
  ADMIN: 'ADMIN',
  EMPLOYEE: 'EMPLOYEE',
};

export const ITEMS_PER_PAGE = 10;

export const SORT_OPTIONS = {
  NAME_ASC: { field: 'name', order: 'asc' },
  NAME_DESC: { field: 'name', order: 'desc' },
  DEPARTMENT_ASC: { field: 'department', order: 'asc' },
  DEPARTMENT_DESC: { field: 'department', order: 'desc' },
  JOINING_DATE_ASC: { field: 'joiningDate', order: 'asc' },
  JOINING_DATE_DESC: { field: 'joiningDate', order: 'desc' },
};
