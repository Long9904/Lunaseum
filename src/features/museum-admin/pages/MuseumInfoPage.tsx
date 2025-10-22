import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { getMuseumDetails } from '@/services/apiService';
import { Museum } from '@/types';
import { Building2, MapPin, Package, Users } from 'lucide-react';
import MuseumLayout from '../components/MuseumLayout';

const MuseumInfoPage = () => {
  const { museumId } = useParams<{ museumId: string }>();
  const [museum, setMuseum] = useState<Museum | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (museumId) {
      getMuseumDetails(museumId).then(res => {
        setMuseum(res.data || null);
        setLoading(false);
      });
    }
  }, [museumId]);

  return (
    <MuseumLayout museumId={museumId!}>
      <div className="h-[calc(100vh-12rem)] overflow-y-auto px-1">
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-8">
          {loading ? (
            <p className="text-muted-foreground">Loading...</p>
          ) : museum ? (
            <>
              <Card className="border-border/50 transition-smooth hover:glow-gold-sm">
                <CardHeader>
                  <CardTitle className="text-2xl">{museum.name}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-muted-foreground mt-0.5" />
                    <div>
                      <p className="font-medium">Address</p>
                      <p className="text-muted-foreground">{museum.address}</p>
                    </div>
                  </div>
                  {museum.description && (
                    <div className="flex items-start gap-3">
                      <Building2 className="w-5 h-5 text-muted-foreground mt-0.5" />
                      <div>
                        <p className="font-medium">Description</p>
                        <p className="text-muted-foreground">{museum.description}</p>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              <div className="grid gap-6 md:grid-cols-3">
                <Card className="border-border/50 transition-smooth hover:glow-gold-sm">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-primary/10">
                        <Package className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <CardTitle>{museum.artifactCount}</CardTitle>
                        <p className="text-sm text-muted-foreground">Artifacts</p>
                      </div>
                    </div>
                  </CardHeader>
                </Card>

                <Card className="border-border/50 transition-smooth hover:glow-gold-sm">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-accent/10">
                        <Building2 className="w-6 h-6 text-accent" />
                      </div>
                      <div>
                        <CardTitle>{museum.areas.length}</CardTitle>
                        <p className="text-sm text-muted-foreground">Exhibition Areas</p>
                      </div>
                    </div>
                  </CardHeader>
                </Card>

                <Card className="border-border/50 transition-smooth hover:glow-gold-sm">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-primary/10">
                        <Package className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <CardTitle>{museum.exhibitionCount}</CardTitle>
                        <p className="text-sm text-muted-foreground">Exhibitions</p>
                      </div>
                    </div>
                  </CardHeader>
                </Card>
              </div>
            </>
          ) : (
            <p className="text-muted-foreground">Museum not found</p>
          )}
        </div>
      </div>
    </MuseumLayout>
  );
};

export default MuseumInfoPage;
