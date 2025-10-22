import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { getMuseumDetails, getRecentActivities } from '@/services/apiService';
import { Museum, Artifact, Exhibition } from '@/types';
import { Building2, MapPin, Package, Calendar, Sparkles } from 'lucide-react';
import MuseumLayout from '../components/MuseumLayout';

const MuseumInfoPage = () => {
  const { museumId } = useParams<{ museumId: string }>();
  const [museum, setMuseum] = useState<Museum | null>(null);
  const [recentArtifacts, setRecentArtifacts] = useState<Artifact[]>([]);
  const [activeExhibitions, setActiveExhibitions] = useState<Exhibition[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (museumId) {
      Promise.all([
        getMuseumDetails(museumId),
        getRecentActivities(museumId)
      ]).then(([museumRes, activitiesRes]) => {
        setMuseum(museumRes.data || null);
        setRecentArtifacts(activitiesRes.data?.recentArtifacts || []);
        setActiveExhibitions(activitiesRes.data?.activeExhibitions || []);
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

              {/* Recent Activities Section */}
              <Card className="border-border/50 transition-smooth hover:glow-gold-sm">
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-primary" />
                    <CardTitle>Recent Activities</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Recently Created Artifacts */}
                  <div>
                    <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                      <Package className="w-4 h-4 text-primary" />
                      Recently Created Artifacts
                    </h3>
                    {recentArtifacts.length > 0 ? (
                      <div className="space-y-2">
                        {recentArtifacts.map((artifact) => (
                          <div
                            key={artifact.id}
                            className="flex items-center justify-between p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-smooth"
                          >
                            <div className="flex items-center gap-3">
                              {artifact.imageUrl && (
                                <img
                                  src={artifact.imageUrl}
                                  alt={artifact.name}
                                  className="w-12 h-12 rounded object-cover"
                                />
                              )}
                              <div>
                                <p className="font-medium">{artifact.name}</p>
                                <p className="text-sm text-muted-foreground">
                                  {new Date(artifact.createdAt).toLocaleDateString('en-US', {
                                    month: 'short',
                                    day: 'numeric',
                                    year: 'numeric'
                                  })}
                                </p>
                              </div>
                            </div>
                            <Badge variant="secondary">{artifact.status}</Badge>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-sm text-muted-foreground">No recent artifacts</p>
                    )}
                  </div>

                  {/* Active Exhibitions */}
                  <div>
                    <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-accent" />
                      Current Exhibitions
                    </h3>
                    {activeExhibitions.length > 0 ? (
                      <div className="space-y-2">
                        {activeExhibitions.map((exhibition) => (
                          <div
                            key={exhibition.id}
                            className="flex items-center justify-between p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-smooth"
                          >
                            <div>
                              <p className="font-medium">{exhibition.name}</p>
                              <p className="text-sm text-muted-foreground">
                                {new Date(exhibition.startDate).toLocaleDateString('en-US', {
                                  month: 'short',
                                  day: 'numeric'
                                })} - {new Date(exhibition.endDate).toLocaleDateString('en-US', {
                                  month: 'short',
                                  day: 'numeric',
                                  year: 'numeric'
                                })}
                              </p>
                            </div>
                            <Badge className="bg-primary/20 text-primary">Active</Badge>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-sm text-muted-foreground">No active exhibitions</p>
                    )}
                  </div>
                </CardContent>
              </Card>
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
