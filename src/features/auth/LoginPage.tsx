import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, Smartphone } from 'lucide-react';
import { toast } from 'sonner';

const LoginPage = () => {
  const navigate = useNavigate();
  const [managementEmail, setManagementEmail] = useState('');
  const [managementPassword, setManagementPassword] = useState('');
  const [visitorCode, setVisitorCode] = useState('');

  const handleManagementLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simple mock authentication
    if (managementEmail === 'superadmin@gmail.com' && managementPassword === '123') {
      toast.success('Welcome, Super Admin!');
      navigate('/super-admin');
    } else if (managementEmail === 'admin@gmail.com' && managementPassword === '123') {
      toast.success('Welcome back!');
      navigate('/museum/m1');
    } else {
      toast.error('Invalid credentials');
    }
  };

  const handleVisitorLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (visitorCode === '0000') {
      toast.success('Welcome to Lunaseum!');
      navigate('/visitor');
    } else {
      toast.error('Please enter a valid code');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-background to-secondary p-4">
      <div className="w-full max-w-md space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
        {/* Logo & Title */}
        <div className="text-center space-y-3">
          <h1 className="text-4xl font-bold tracking-tight text-gradient-gold">
            Lunaseum
          </h1>
          <p className="text-muted-foreground">Where moonlight illuminates history</p>
        </div>

        {/* Login Tabs */}
        <Tabs defaultValue="management" className="w-full">
          <TabsList className="grid w-full grid-cols-2 bg-card">
            <TabsTrigger value="management">
              <Users className="w-4 h-4 mr-2" />
              Management
            </TabsTrigger>
            <TabsTrigger value="visitor">
              <Smartphone className="w-4 h-4 mr-2" />
              Visitor
            </TabsTrigger>
          </TabsList>

          <TabsContent value="management" className="mt-6">
            <Card className="border-border/50 transition-smooth">
              <CardHeader>
                <CardTitle>Management Portal</CardTitle>
                <CardDescription>
                  Sign in to access admin dashboard
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleManagementLogin} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="admin@lunaseum.com"
                      value={managementEmail}
                      onChange={(e) => setManagementEmail(e.target.value)}
                      className="transition-smooth"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="password">Password</Label>
                    <Input
                      id="password"
                      type="password"
                      placeholder="••••••••"
                      value={managementPassword}
                      onChange={(e) => setManagementPassword(e.target.value)}
                      className="transition-smooth"
                      required
                    />
                  </div>
                  <Button type="submit" className="w-full transition-smooth">
                    Sign In
                  </Button>
                  <p className="text-xs text-center text-muted-foreground">
                    Demo: superadmin@gmail.com / admin@gmail.com (pass: 123)
                  </p>
                </form>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="visitor" className="mt-6">
            <Card className="border-border/50 transition-smooth">
              <CardHeader>
                <CardTitle>Visitor Access</CardTitle>
                <CardDescription>
                  Enter your access code to explore
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleVisitorLogin} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="code">Access Code</Label>
                    <Input
                      id="code"
                      type="text"
                      placeholder="Enter code"
                      value={visitorCode}
                      onChange={(e) => setVisitorCode(e.target.value)}
                      className="transition-smooth text-center text-2xl tracking-widest"
                      maxLength={6}
                      required
                    />
                  </div>
                  <Button type="submit" className="w-full transition-smooth">
                    Enter Museum
                  </Button>
                  <p className="text-xs text-center text-muted-foreground">
                    Demo: 0000
                  </p>
                </form>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default LoginPage;
