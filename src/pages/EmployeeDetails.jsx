import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Avatar, StatusBadge, LoadingSpinner, ErrorState } from '../components/common';
import { Button } from '../components/ui/button';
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
  ArrowLeft,
  Pencil,
  Trash2,
  KeyRound,
  Mail,
  Phone,
  Building2,
  Briefcase,
  Calendar,
  Shield,
} from 'lucide-react';
import { useToast } from '../hooks/use-toast';

export default function EmployeeDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAdmin, user } = useAuth();
  const { toast } = useToast();

  const [employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showDelete, setShowDelete] = useState(false);
  const [showResetPassword, setShowResetPassword] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);

  const isOwnProfile = user?.id === id;

  /* ================= FETCH EMPLOYEE (REAL API) ================= */
  useEffect(() => {
    const fetchEmployee = async () => {
      setLoading(true);
      setError(null);

      try {
        const res = await fetch(`http://localhost:3000/admin/employee/${id}`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        });

        if (!res.ok) throw new Error('Failed to load employee');

        const json = await res.json();
        setEmployee(json.data);
      } catch (err) {
        setError(err.message || 'Failed to load employee details');
      } finally {
        setLoading(false);
      }
    };

    fetchEmployee();
  }, [id]);

  /* ================= DELETE EMPLOYEE ================= */
  const handleDelete = async () => {
    setActionLoading(true);
    try {
      const res = await fetch(`http://localhost:3000/admin/employee/${id}`, {
        method: 'DELETE',
      });
  
      const data = await res.json();
  
      if (!res.ok) {
        throw new Error(data.message || 'Delete failed');
      }
  
      toast({
        title: 'Employee deleted',
        description: 'The employee has been successfully removed.',
      });
  
      navigate('/employees');
    } catch (err) {
      toast({
        title: 'Error',
        description: err.message || 'Failed to delete employee.',
        variant: 'destructive',
      });
    } finally {
      setActionLoading(false);
      setShowDelete(false);
    }
  };
  

  /* ================= RESET PASSWORD (STILL DUMMY) ================= */
  const handleResetPassword = async () => {
    setActionLoading(true);
    try {
      await new Promise((r) => setTimeout(r, 500));
      toast({
        title: 'Password reset email sent',
        description: 'The employee will receive instructions to reset their password.',
      });
    } catch {
      toast({
        title: 'Error',
        description: 'Failed to send password reset email.',
        variant: 'destructive',
      });
    } finally {
      setActionLoading(false);
      setShowResetPassword(false);
    }
  };

  const formatDate = (date) =>
    new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });

  /* ================= UI (UNCHANGED) ================= */
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (error) {
    return <ErrorState message={error} onRetry={() => window.location.reload()} />;
  }

  if (!employee) {
    return (
      <ErrorState
        title="Employee not found"
        message="The employee you're looking for doesn't exist."
      />
    );
  }

  const infoItems = [
    { icon: Mail, label: 'Email', value: employee.email },
    { icon: Phone, label: 'Phone', value: employee.phone },
    { icon: Building2, label: 'Department', value: employee.department },
    { icon: Briefcase, label: 'Designation', value: employee.designation },
    { icon: Calendar, label: 'Joining Date', value: formatDate(employee.joiningDate) },
    {
      icon: Shield,
      label: 'Role',
      value: employee.role === 'admin' ? 'Administrator' : 'Employee',
    },
  ];

  return (
    <div className="animate-fade-up">
      <Button variant="ghost" onClick={() => navigate(-1)} className="mb-6">
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back
      </Button>

      <div className="bg-card rounded-xl border border-border p-6 mb-6">
        <div className="flex flex-col sm:flex-row gap-6">
          <Avatar src={employee.avatar} name={employee.name} size="xl" />
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <h1 className="text-2xl font-bold">{employee.name}</h1>
              <StatusBadge status={employee.status} />
            </div>
            <p className="text-muted-foreground">{employee.designation}</p>
            <p className="text-sm text-muted-foreground">{employee.department}</p>
          </div>

          {isAdmin && !isOwnProfile && (
            <div className="flex gap-2">
              <Button variant="outline" asChild>
                <Link to={`/employees/${id}/edit`}>
                  <Pencil className="w-4 h-4 mr-2" />
                  Edit
                </Link>
              </Button>
              <Button variant="outline" onClick={() => setShowResetPassword(true)}>
                <KeyRound className="w-4 h-4 mr-2" />
                Reset Password
              </Button>
              <Button
                variant="outline"
                onClick={() => setShowDelete(true)}
                className="text-destructive"
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Delete
              </Button>
            </div>
          )}
        </div>
      </div>

      <div className="bg-card rounded-xl border border-border p-6">
        <h2 className="text-lg font-semibold mb-6">Profile Information</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {infoItems.map((item) => (
            <div key={item.label} className="flex gap-3">
              <item.icon className="w-4 h-4 text-muted-foreground mt-1" />
              <div>
                <p className="text-sm text-muted-foreground">{item.label}</p>
                <p className="font-medium">{item.value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* dialogs unchanged */}
    </div>
  );
}
