import { useParams } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { TrendingUp, Eye, Users, Clock } from 'lucide-react';
import MuseumLayout from '../components/MuseumLayout';

const StatisticsPage = () => {
  const { museumId } = useParams<{ museumId: string }>();

  const widgets = [
    {
      title: 'Total Views',
      value: '8,247',
      change: '+12.5%',
      icon: Eye,
      color: 'text-primary',
    },
    {
      title: 'Visitors Today',
      value: '142',
      change: '+8.2%',
      icon: Users,
      color: 'text-accent',
    },
    {
      title: 'Avg. Visit Time',
      value: '24 min',
      change: '+5.1%',
      icon: Clock,
      color: 'text-primary',
    },
    {
      title: 'Engagement Rate',
      value: '78%',
      change: '+3.4%',
      icon: TrendingUp,
      color: 'text-accent',
    },
  ];

  const monthlyData = [
    { month: 'Jan', visitors: 1200 },
    { month: 'Feb', visitors: 1450 },
    { month: 'Mar', visitors: 1800 },
    { month: 'Apr', visitors: 1650 },
    { month: 'May', visitors: 2100 },
    { month: 'Jun', visitors: 2350 },
  ];

  const maxVisitors = Math.max(...monthlyData.map(d => d.visitors));

  return (
    <MuseumLayout museumId={museumId!}>
      <div className="h-[calc(100vh-12rem)] overflow-y-auto px-1">
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {widgets.map((widget, index) => {
              const Icon = widget.icon;
              return (
                <Card
                  key={widget.title}
                  className="border-border/50 transition-smooth hover:glow-gold-sm"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">{widget.title}</CardTitle>
                    <Icon className={`w-4 h-4 ${widget.color}`} />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{widget.value}</div>
                    <p className="text-xs text-primary mt-1">{widget.change} from last month</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <Card className="border-border/50">
            <CardHeader>
              <CardTitle>Visitor Analytics</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[400px] flex flex-col justify-end gap-2">
                <div className="flex items-end justify-around h-full gap-4">
                  {monthlyData.map((data, index) => {
                    const height = (data.visitors / maxVisitors) * 100;
                    return (
                      <div key={data.month} className="flex flex-col items-center flex-1 gap-2">
                        <div className="text-sm font-medium text-muted-foreground">
                          {data.visitors}
                        </div>
                        <div
                          className="w-full bg-primary/80 rounded-t-lg transition-all duration-500 hover:bg-primary"
                          style={{ 
                            height: `${height}%`,
                            animationDelay: `${index * 100}ms`
                          }}
                        />
                        <div className="text-sm font-medium">{data.month}</div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </MuseumLayout>
  );
};

export default StatisticsPage;
