import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { getStatistics } from '@/services/apiService';
import { Statistics } from '@/types';
import { Building2, Package, Users, TrendingUp } from 'lucide-react';
import AdminLayout from '../components/AdminLayout';
import { cn } from '@/lib/utils';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const DashboardPage = () => {
  const [stats, setStats] = useState<Statistics | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getStatistics().then(res => {
      setStats(res.data);
      setLoading(false);
    });
  }, []);

  const statCards = [
    {
      title: 'Total Museums',
      value: stats?.totalMuseums || 0,
      icon: Building2,
      description: 'Active institutions',
      color: 'text-primary',
    },
    {
      title: 'Total Artifacts',
      value: stats?.totalArtifacts || 0,
      icon: Package,
      description: 'Cataloged items',
      color: 'text-accent',
    },
    {
      title: 'Total Visitors',
      value: stats?.totalVisitors || 0,
      icon: Users,
      description: 'All-time visits',
      color: 'text-primary',
    },
    {
      title: 'Monthly Visits',
      value: stats?.monthlyVisits || 0,
      icon: TrendingUp,
      description: 'This month',
      color: 'text-accent',
    },
  ];

  const museumData = [
    { name: 'National Heritage', accounts: 3, artifacts: 7 },
    { name: 'Ancient Civilizations', accounts: 2, artifacts: 3 },
    { name: 'Royal Palace', accounts: 2, artifacts: 2 },
  ];

  return (
    <AdminLayout>
      <div className="h-[calc(100vh-8rem)] overflow-y-auto px-1">
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-8">
          {/* Stats Grid */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {statCards.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <Card
                  key={stat.title}
                  className="transition-smooth hover:glow-gold-sm border-border/50"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">
                      {stat.title}
                    </CardTitle>
                    <Icon className={cn('w-4 h-4', stat.color)} />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{loading ? '...' : stat.value.toLocaleString()}</div>
                    <p className="text-xs text-muted-foreground mt-1">
                      {stat.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Museum Overview Chart */}
          <Card className="transition-smooth hover:glow-gold-sm border-border/50">
            <CardHeader>
              <CardTitle>Visitor Analytics</CardTitle>
              <CardDescription>Daily visitor trends over the past 15 days</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={stats?.visitorAnalytics || []}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis 
                    dataKey="date" 
                    stroke="hsl(var(--muted-foreground))"
                    tickFormatter={(value) => new Date(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  />
                  <YAxis stroke="hsl(var(--muted-foreground))" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--card))', 
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '0.5rem'
                    }}
                    labelFormatter={(value) => new Date(value).toLocaleDateString()}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="visitors" 
                    stroke="hsl(var(--primary))" 
                    strokeWidth={2}
                    dot={{ fill: 'hsl(var(--primary))', r: 4 }}
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Museum Overview */}
          <Card className="transition-smooth hover:glow-gold-sm border-border/50">
            <CardHeader>
              <CardTitle>Museum Overview</CardTitle>
              <CardDescription>Accounts and artifacts by museum</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {museumData.map((museum, index) => (
                  <div
                    key={museum.name}
                    className="flex items-center justify-between p-4 rounded-lg bg-secondary/30 transition-smooth hover:bg-secondary/50"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                        <Building2 className="w-5 h-5 text-primary" />
                      </div>
                      <span className="font-medium">{museum.name}</span>
                    </div>
                    <div className="flex gap-6 text-sm">
                      <div className="text-center">
                        <p className="text-2xl font-bold text-primary">{museum.accounts}</p>
                        <p className="text-muted-foreground">Accounts</p>
                      </div>
                      <div className="text-center">
                        <p className="text-2xl font-bold text-accent">{museum.artifacts}</p>
                        <p className="text-muted-foreground">Artifacts</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
};

export default DashboardPage;
