import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ShieldCheck, Shield, User, Plus } from 'lucide-react';
import AdminLayout from '../components/AdminLayout';

const RolesPage = () => {
  const roles = [
    {
      name: 'Super Admin',
      icon: ShieldCheck,
      description: 'Full system access and control',
      permissions: ['Manage Museums', 'Manage Accounts', 'View All Statistics', 'System Configuration'],
      color: 'text-primary',
    },
    {
      name: 'Museum Admin',
      icon: Shield,
      description: 'Manage specific museum',
      permissions: ['Manage Artifacts', 'Manage Areas', 'View Museum Statistics', 'Staff Management'],
      color: 'text-accent',
    },
    {
      name: 'Staff',
      icon: User,
      description: 'Limited museum access',
      permissions: ['View Artifacts', 'Update Displays', 'Visitor Assistance'],
      color: 'text-muted-foreground',
    },
  ];

  return (
    <AdminLayout>
      <div className="h-[calc(100vh-8rem)] overflow-y-auto px-1">
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-8">
          <div className="flex items-center justify-between">
            <div></div>
            <Button className="glow-gold-sm transition-smooth">
              <Plus className="w-4 h-4 mr-2" />
              Add Role
            </Button>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {roles.map((role, index) => {
              const Icon = role.icon;
              return (
                <Card
                  key={role.name}
                  className="transition-smooth hover:glow-gold-sm border-border/50"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-secondary">
                        <Icon className={`w-6 h-6 ${role.color}`} />
                      </div>
                      <div>
                        <CardTitle>{role.name}</CardTitle>
                        <CardDescription className="mt-1">{role.description}</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <p className="text-sm font-medium text-muted-foreground mb-3">Permissions:</p>
                      {role.permissions.map((permission) => (
                        <Badge key={permission} variant="secondary" className="mr-2 mb-2">
                          {permission}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default RolesPage;
