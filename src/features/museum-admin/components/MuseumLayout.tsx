import { ReactNode } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Info, Package, Map, BarChart3, MessageSquare, Settings, LogOut, Calendar } from 'lucide-react';
import { toast } from 'sonner';
import MoonIcon from '@/components/MoonIcon';

interface MuseumLayoutProps {
  children: ReactNode;
  museumId: string;
}

const MuseumLayout = ({ children, museumId }: MuseumLayoutProps) => {
  const navigate = useNavigate();
  const location = useLocation();

  const tabs = [
    { value: 'info', label: 'Info', icon: Info, path: `/museum/${museumId}` },
    { value: 'artifacts', label: 'Artifacts', icon: Package, path: `/museum/${museumId}/artifacts` },
    { value: 'areas', label: 'Areas', icon: Map, path: `/museum/${museumId}/areas` },
    { value: 'exhibitions', label: 'Exhibitions', icon: Calendar, path: `/museum/${museumId}/exhibitions` },
    { value: 'statistics', label: 'Statistics', icon: BarChart3, path: `/museum/${museumId}/statistics` },
    { value: 'interactions', label: 'Interactions', icon: MessageSquare, path: `/museum/${museumId}/interactions` },
    { value: 'settings', label: 'Settings', icon: Settings, path: `/museum/${museumId}/settings` },
  ];

  const currentTab = tabs.find(tab => location.pathname === tab.path)?.value || 'info';

  const handleLogout = () => {
    toast.success('Logged out successfully');
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <MoonIcon className="w-7 h-7 text-primary" />
              <div>
                <h1 className="text-xl font-bold text-gradient-gold">Lunaseum</h1>
                <p className="text-xs text-muted-foreground">Museum Dashboard</p>
              </div>
            </div>
            <Button variant="ghost" size="sm" onClick={handleLogout}>
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      {/* Tabs Navigation */}
      <div className="border-b border-border bg-card/30">
        <div className="container mx-auto px-6">
          <Tabs value={currentTab} onValueChange={(value) => {
            const tab = tabs.find(t => t.value === value);
            if (tab) navigate(tab.path);
          }}>
            <TabsList className="h-12 bg-transparent">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <TabsTrigger
                    key={tab.value}
                    value={tab.value}
                  >
                    <Icon className="w-4 h-4 mr-2" />
                    {tab.label}
                  </TabsTrigger>
                );
              })}
            </TabsList>
          </Tabs>
        </div>
      </div>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-8">
        {children}
      </main>
    </div>
  );
};

export default MuseumLayout;
