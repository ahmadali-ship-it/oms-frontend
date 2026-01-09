import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useUrlParams } from '../hooks/useUrlParams';
import { DEPARTMENTS, DESIGNATIONS } from '../utils/constants';
import {
  SearchInput,
  FilterSelect,
  Pagination,
  SortableHeader,
  TableSkeleton,
  EmptyState,
  ErrorState,
  StatusBadge,
  Avatar,
} from '../components/common';
import { Button } from '../components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../components/ui/table';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '../components/ui/alert-dialog';
import {
  Eye,
  Pencil,
  Trash2,
  UserPlus,
  X,
  Users,
} from 'lucide-react';
import { useToast } from '../hooks/use-toast';

export default function EmployeeDirectory() {
  const { isAdmin } = useAuth();
  const { toast } = useToast();

  const {
    page,
    search,
    sortField,
    sortOrder,
    department,
    designation,
    setPage,
    setSearch,
    setSort,
    setDepartment,
    setDesignation,
    resetFilters,
    itemsPerPage,
  } = useUrlParams();

  const [employees, setEmployees] = useState([]);
  const [pagination, setPagination] = useState({ total: 0, totalPages: 1 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const fetchEmployees = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch('http://localhost:3000/admin/dash', {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });

      if (!res.ok) throw new Error('API failed');

      const json = await res.json();
      let data = json.data?.users || [];


      // 🔍 search
      if (search) {
        const q = search.toLowerCase();
        data = data.filter(
          (e) =>
            e.name?.toLowerCase().includes(q) ||
            e.email?.toLowerCase().includes(q)
        );
      }

      // 🏢 filters
      if (department) {
        data = data.filter((e) => e.department === department);
      }

      if (designation) {
        data = data.filter((e) => e.designation === designation);
      }

      // ↕️ sorting
      if (sortField) {
        data.sort((a, b) => {
          const aVal = a[sortField];
          const bVal = b[sortField];
          if (aVal < bVal) return sortOrder === 'asc' ? -1 : 1;
          if (aVal > bVal) return sortOrder === 'asc' ? 1 : -1;
          return 0;
        });
      }

      // 📄 pagination
      const total = data.length;
      const start = (page - 1) * itemsPerPage;
      const paginated = data.slice(start, start + itemsPerPage);

      setEmployees(paginated);
      setPagination({
        total,
        totalPages: Math.ceil(total / itemsPerPage) || 1,
      });
    } catch (err) {
      setError('Failed to load employees');
    } finally {
      setLoading(false);
    }
  }, [
    page,
    search,
    sortField,
    sortOrder,
    department,
    designation,
    itemsPerPage,
  ]);

  useEffect(() => {
    fetchEmployees();
  }, [fetchEmployees]);

  const handleDelete = async () => {
    if (!deleteId) return;

    setDeleting(true);
    try {
      await fetch(`http://localhost:3000/admin/employee/${deleteId}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });

      toast({
        title: 'Employee deleted',
        description: 'The employee has been successfully removed.',
      });

      fetchEmployees();
    } catch {
      toast({
        title: 'Error',
        description: 'Failed to delete employee.',
        variant: 'destructive',
      });
    } finally {
      setDeleting(false);
      setDeleteId(null);
    }
  };

  const hasFilters = search || department || designation;

  const formatDate = (date) =>
    new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });

  /* ================= UI BELOW — UNCHANGED ================= */
  
return (
  <div className="animate-fade-up">
    {/* Page header */}
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
      <div className="page-header mb-0">
        <h1 className="page-title">Employee Directory</h1>
        <p className="page-subtitle">
          {loading ? 'Loading...' : `${pagination.total} employees`}
        </p>
      </div>
      
      {isAdmin && (
        <Button asChild>
          <Link to="/employees/new">
            <UserPlus className="w-4 h-4 mr-2" />
            Add Employee
          </Link>
        </Button>
      )}
    </div>

    {/* Filters */}
    <div className="bg-card rounded-xl border border-border p-4 mb-6">
      <div className="flex flex-col lg:flex-row gap-4">
        <SearchInput
          value={search}
          onChange={setSearch}
          placeholder="Search by name or email..."
          className="w-full lg:w-80"
        />
        
        <div className="flex flex-wrap gap-3 flex-1">
          <FilterSelect
            value={department}
            onChange={setDepartment}
            options={DEPARTMENTS}
            placeholder="Department"
            allLabel="All Departments"
            className="w-full sm:w-44"
          />
          
          <FilterSelect
            value={designation}
            onChange={setDesignation}
            options={DESIGNATIONS}
            placeholder="Designation"
            allLabel="All Designations"
            className="w-full sm:w-44"
          />
          
          {hasFilters && (
            <Button variant="ghost" onClick={resetFilters} className="gap-2">
              <X className="w-4 h-4" />
              Clear Filters
            </Button>
          )}
        </div>
      </div>
    </div>

    {/* Table */}
    {loading ? (
      <TableSkeleton rows={5} columns={6} />
    ) : error ? (
      <ErrorState message={error} onRetry={fetchEmployees} />
    ) : employees.length === 0 ? (
      <EmptyState
        icon={Users}
        title="No employees found"
        description={
          hasFilters
            ? 'Try adjusting your search or filter criteria.'
            : 'No employees have been added yet.'
        }
        action={
          isAdmin && !hasFilters ? (
            <Button asChild>
              <Link to="/employees/new">
                <UserPlus className="w-4 h-4 mr-2" />
                Add First Employee
              </Link>
            </Button>
          ) : null
        }
      />
    ) : (
      <>
        <div className="bg-card rounded-xl border border-border overflow-hidden">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-table-header hover:bg-table-header">
                  <TableHead className="w-12"></TableHead>
                  <TableHead>
                    <SortableHeader
                      label="Name"
                      field="name"
                      currentSort={sortField}
                      currentOrder={sortOrder}
                      onSort={setSort}
                    />
                  </TableHead>
                  <TableHead className="hidden md:table-cell">
                    <SortableHeader
                      label="Department"
                      field="department"
                      currentSort={sortField}
                      currentOrder={sortOrder}
                      onSort={setSort}
                    />
                  </TableHead>
                  <TableHead className="hidden lg:table-cell">Designation</TableHead>
                  <TableHead className="hidden xl:table-cell">
                    <SortableHeader
                      label="Joining Date"
                      field="joiningDate"
                      currentSort={sortField}
                      currentOrder={sortOrder}
                      onSort={setSort}
                    />
                  </TableHead>
                  <TableHead className="hidden sm:table-cell">Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {employees.map((employee) => (
                  <TableRow key={employee.id} className="data-table-row">
                    <TableCell>
                      <Avatar src={employee.avatar} name={employee.name} size="md" />
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium text-foreground">{employee.name}</p>
                        <p className="text-sm text-muted-foreground">{employee.email}</p>
                      </div>
                    </TableCell>
                    <TableCell className="hidden md:table-cell text-muted-foreground">
                      {employee.department}
                    </TableCell>
                    <TableCell className="hidden lg:table-cell text-muted-foreground">
                      {employee.designation}
                    </TableCell>
                    <TableCell className="hidden xl:table-cell text-muted-foreground">
                      {formatDate(employee.joiningDate)}
                    </TableCell>
                    <TableCell className="hidden sm:table-cell">
                      <StatusBadge status={employee.status} />
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center justify-end gap-1">
                        <Button variant="ghost" size="icon" asChild>
                          <Link to={`/employees/${employee.id}`}>
                            <Eye className="w-4 h-4" />
                          </Link>
                        </Button>
                        
                        {isAdmin && (
                          <>
                            <Button variant="ghost" size="icon" asChild>
                              <Link to={`/employees/${employee.id}/edit`}>
                                <Pencil className="w-4 h-4" />
                              </Link>
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => setDeleteId(employee.id)}
                              className="text-destructive hover:text-destructive"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>

        {/* Pagination */}
        <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            Showing {(page - 1) * itemsPerPage + 1} to{' '}
            {Math.min(page * itemsPerPage, pagination.total)} of {pagination.total} employees
          </p>
          <Pagination
            currentPage={page}
            totalPages={pagination.totalPages}
            onPageChange={setPage}
          />
        </div>
      </>
    )}

    {/* Delete confirmation dialog */}
    <AlertDialog open={!!deleteId} onOpenChange={(open) => !open && setDeleteId(null)}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete Employee</AlertDialogTitle>
          <AlertDialogDescription>
            Are you sure you want to delete this employee? This action cannot be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={deleting}>Cancel</AlertDialogCancel>
          <AlertDialogAction
            onClick={handleDelete}
            disabled={deleting}
            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
          >
            {deleting ? 'Deleting...' : 'Delete'}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  </div>
);
}

