import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  User, 
  Users, 
  Mail,
  Phone,
  Building2,
  Calendar,
  ArrowRight
} from 'lucide-react';
import { Button } from '../components/ui/button';

export default function EmployeeDashboard() {
  const { user } = useAuth();

  const profileInfo = [
    { label: 'Email', value: user?.email, icon: Mail },
    { label: 'Phone', value: user?.phone || 'Not set', icon: Phone },
    { label: 'Department', value: user?.department || 'Not assigned', icon: Building2 },
    { label: 'Designation', value: user?.designation || 'Not assigned', icon: User },
    { label: 'Joining Date', value: user?.joiningDate || 'Not set', icon: Calendar },
  ];

  return (
    <div className="animate-fade-up">
      {/* Page header */}
      <div className="page-header">
        <h1 className="page-title">My Dashboard</h1>
        <p className="page-subtitle">
          Welcome back, {user?.name?.split(' ')[0] || 'User'}!
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile card */}
        <div className="lg:col-span-2 bg-card rounded-xl border border-border p-6">
          <div className="flex items-start gap-4 mb-6">
            <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center text-primary text-2xl font-bold">
              {user?.name?.charAt(0).toUpperCase() || 'U'}
            </div>
            <div>
              <h2 className="text-xl font-semibold text-foreground">{user?.name}</h2>
              <p className="text-muted-foreground">{user?.designation || 'Employee'}</p>
              <span className="inline-block mt-2 text-xs px-2 py-1 rounded-full bg-success/10 text-success">
                Active
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {profileInfo.map((info) => (
              <div key={info.label} className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                <div className="p-2 rounded-lg bg-primary/10">
                  <info.icon className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">{info.label}</p>
                  <p className="text-sm font-medium text-foreground">{info.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick actions */}
        <div className="bg-card rounded-xl border border-border p-6">
          <h2 className="text-lg font-semibold text-foreground mb-4">Quick Actions</h2>
          <div className="flex flex-col gap-3">
            <Button asChild className="justify-start">
              <Link to="/profile">
                <User className="w-4 h-4 mr-2" />
                Edit My Profile
                <ArrowRight className="w-4 h-4 ml-auto" />
              </Link>
            </Button>
            
            <Button variant="outline" asChild className="justify-start">
              <Link to="/employees">
                <Users className="w-4 h-4 mr-2" />
                View Directory
                <ArrowRight className="w-4 h-4 ml-auto" />
              </Link>
            </Button>
          </div>
          
          <div className="mt-6 p-4 rounded-lg bg-muted/50">
            <p className="text-sm text-muted-foreground">
              Need to update your profile? Click "Edit My Profile" to update your name, phone, and avatar.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
