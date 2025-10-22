import { useParams } from 'react-router-dom';
import MuseumLayout from '../components/MuseumLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Settings } from 'lucide-react';

const SettingsPage = () => {
  const { museumId } = useParams<{ museumId: string }>();

  return (
    <MuseumLayout museumId={museumId!}>
      <div className="h-[calc(100vh-12rem)] overflow-y-auto px-1">
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-8">
          <div>
            <h2 className="text-2xl font-bold">Settings</h2>
            <p className="text-muted-foreground">Manage museum settings and preferences</p>
          </div>

          <Card>
            <CardHeader>
              <div className="flex items-center gap-3">
                <Settings className="w-5 h-5 text-primary" />
                <div>
                  <CardTitle>Museum Configuration</CardTitle>
                  <CardDescription>Settings coming soon</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8 text-muted-foreground">
                <p>Museum settings will be available here</p>
                <Button variant="outline" className="mt-4">Configure</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </MuseumLayout>
  );
};

export default SettingsPage;
