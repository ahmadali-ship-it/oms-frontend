import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  Users, 
  Building2, 
  UserPlus, 
  TrendingUp,
  ArrowRight,
  Settings
} from 'lucide-react';
import { Button } from '../components/ui/button';

export default function AdminDashboard() {
  const { user } = useAuth();

  const [stats, setStats] = useState({
    totalEmployees: 0,
    departments: 0,
    recentJoins: 0,
    activeEmployees: 0,
  });

  const [recentEmployees, setRecentEmployees] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch('http://localhost:3000/admin/dash', {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        });

        const json = await res.json();

        const apiStats = json?.data?.stats || {};
        const users = json?.data?.users || [];

        setStats({
          totalEmployees: apiStats.totalEmployees ?? 0,
          departments: apiStats.totalDepartments ?? 0,
          recentJoins: apiStats.newJoinsLast30Days ?? 0,
          activeEmployees: apiStats.totalActiveEmployees ?? 0,
        });

        setRecentEmployees(users.slice(0, 5));
      } catch (error) {
        console.error('Failed to fetch stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const statCards = [
    {
      title: 'Total Employees',
      value: stats.totalEmployees,
      icon: Users,
      color: 'text-primary',
      bgColor: 'bg-primary/10',
    },
    {
      title: 'Departments',
      value: stats.departments,
      icon: Building2,
      color: 'text-success',
      bgColor: 'bg-success/10',
    },
    {
      title: 'New Joins (30d)',
      value: stats.recentJoins,
      icon: TrendingUp,
      color: 'text-warning',
      bgColor: 'bg-warning/10',
    },
    {
      title: 'Active Employees',
      value: stats.activeEmployees,
      icon: Users,
      color: 'text-primary',
      bgColor: 'bg-primary/10',
    },
  ];

  return (
    <div className="animate-fade-up">
      {/* Page header */}
      <div className="page-header">
        <h1 className="page-title">Admin Dashboard</h1>
        <p className="page-subtitle">
          Welcome back, {user?.name?.split(' ')[0] || 'Admin'}! Manage your organization.
        </p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-8">
        {statCards.map((stat) => (
          <div key={stat.title} className="stat-card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">{stat.title}</p>
                {loading ? (
                  <div className="h-8 w-16 bg-muted-foreground/20 rounded animate-pulse" />
                ) : (
                  <p className="text-3xl font-bold text-foreground">{stat.value}</p>
                )}
              </div>
              <div className={`p-3 rounded-xl ${stat.bgColor}`}>
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick actions & Recent employees */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Quick actions */}
        <div className="bg-card rounded-xl border border-border p-6">
          <h2 className="text-lg font-semibold text-foreground mb-4">Admin Actions</h2>
          <div className="flex flex-col gap-3">
            <Button asChild className="justify-start">
              <Link to="/employees">
                <Users className="w-4 h-4 mr-2" />
                Manage Employees
                <ArrowRight className="w-4 h-4 ml-auto" />
              </Link>
            </Button>

            <Button variant="outline" asChild className="justify-start">
              <Link to="/employees/new">
                <UserPlus className="w-4 h-4 mr-2" />
                Add New Employee
                <ArrowRight className="w-4 h-4 ml-auto" />
              </Link>
            </Button>

            <Button variant="outline" asChild className="justify-start">
              <Link to="/profile">
                <Settings className="w-4 h-4 mr-2" />
                My Profile
                <ArrowRight className="w-4 h-4 ml-auto" />
              </Link>
            </Button>
          </div>
        </div>

        {/* Recent employees */}
        <div className="bg-card rounded-xl border border-border p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-foreground">Recent Employees</h2>
            <Button variant="ghost" size="sm" asChild>
              <Link to="/employees">View All</Link>
            </Button>
          </div>

          {loading ? (
            <div className="space-y-3">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="h-12 bg-muted-foreground/10 rounded animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="space-y-3">
              {recentEmployees.map((emp) => (
                <Link
                  key={emp.id}
                  to={`/employees/${emp.id}`}
                  className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted transition-colors"
                >
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-medium">
                    {emp.name?.charAt(0)}
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">
                      {emp.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {emp.designation}
                    </p>
                  </div>

                  <span
                    className={`text-xs px-2 py-1 rounded-full ${
                      emp.status === 'CURRENT'
                        ? 'bg-success/10 text-success'
                        : 'bg-muted text-muted-foreground'
                    }`}
                  >
                    {emp.status}
                  </span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
