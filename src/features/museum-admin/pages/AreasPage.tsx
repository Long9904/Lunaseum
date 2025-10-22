import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { getMuseumDetails, getArtifactsByMuseum } from '@/services/apiService';
import { Area, Artifact } from '@/types';
import { Plus, Package } from 'lucide-react';
import { toast } from 'sonner';
import MuseumLayout from '../components/MuseumLayout';

const AreasPage = () => {
  const { museumId } = useParams<{ museumId: string }>();
  const [areas, setAreas] = useState<Area[]>([]);
  const [artifacts, setArtifacts] = useState<Artifact[]>([]);
  const [selectedArea, setSelectedArea] = useState<Area | null>(null);
  const [loading, setLoading] = useState(true);
  const [assignDialogOpen, setAssignDialogOpen] = useState(false);
  const [selectedPosition, setSelectedPosition] = useState<string | null>(null);

  useEffect(() => {
    if (museumId) {
      Promise.all([
        getMuseumDetails(museumId),
        getArtifactsByMuseum(museumId),
      ]).then(([museumRes, artifactsRes]) => {
        setAreas(museumRes.data?.areas || []);
        setArtifacts(artifactsRes.data);
        if (museumRes.data?.areas.length) {
          setSelectedArea(museumRes.data.areas[0]);
        }
        setLoading(false);
      });
    }
  }, [museumId]);

  const getArtifactById = (id?: string) => {
    return artifacts.find(a => a.id === id);
  };

  const unassignedArtifacts = artifacts.filter(
    a => a.status === 'storage' || !a.displayPositionId
  );

  const handleAssignArtifact = (artifactId: string) => {
    toast.success('Artifact assigned successfully!');
    setAssignDialogOpen(false);
    // In real app, update state here
  };

  return (
    <MuseumLayout museumId={museumId!}>
      <div className="h-[calc(100vh-12rem)] overflow-y-auto px-1">
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-8">
          {loading ? (
            <p className="text-muted-foreground">Loading...</p>
          ) : (
            <div className="grid gap-6 lg:grid-cols-3">
              {/* Areas List */}
              <Card className="border-border/50">
                <CardHeader>
                  <CardTitle>Exhibition Areas</CardTitle>
                  <CardDescription>Select an area to view displays</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {areas.map((area) => (
                      <Button
                        key={area.id}
                        variant={selectedArea?.id === area.id ? 'default' : 'ghost'}
                        className={`w-full justify-start transition-smooth ${
                          selectedArea?.id === area.id ? 'glow-gold-sm' : ''
                        }`}
                        onClick={() => setSelectedArea(area)}
                      >
                        <Package className="w-4 h-4 mr-2" />
                        {area.name}
                      </Button>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Display Positions */}
              <div className="lg:col-span-2">
                {selectedArea ? (
                  <Card className="border-border/50">
                    <CardHeader>
                      <CardTitle>{selectedArea.name}</CardTitle>
                      <CardDescription>{selectedArea.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="grid gap-4 md:grid-cols-2">
                        {selectedArea.displayPositions.map((position, index) => {
                          const artifact = getArtifactById(position.artifactId);
                          
                          return (
                            <Card
                              key={position.id}
                              className="transition-smooth hover:glow-gold-sm border-border/50"
                              style={{ animationDelay: `${index * 50}ms` }}
                            >
                              <CardHeader>
                                <div className="flex items-center justify-between">
                                  <CardTitle className="text-sm">Position {position.position}</CardTitle>
                                  <Badge variant={position.isEmpty ? 'secondary' : 'default'}>
                                    {position.isEmpty ? 'Empty' : 'Occupied'}
                                  </Badge>
                                </div>
                              </CardHeader>
                              <CardContent>
                                {position.isEmpty ? (
                                  <div className="space-y-3">
                                    <div className="aspect-video bg-secondary/30 rounded-lg flex items-center justify-center">
                                      <Package className="w-8 h-8 text-muted-foreground" />
                                    </div>
                                    <Dialog open={assignDialogOpen && selectedPosition === position.id} onOpenChange={setAssignDialogOpen}>
                                      <DialogTrigger asChild>
                                        <Button
                                          size="sm"
                                          className="w-full"
                                          onClick={() => setSelectedPosition(position.id)}
                                        >
                                          <Plus className="w-4 h-4 mr-2" />
                                          Assign Artifact
                                        </Button>
                                      </DialogTrigger>
                                      <DialogContent>
                                        <DialogHeader>
                                          <DialogTitle>Assign Artifact</DialogTitle>
                                          <DialogDescription>
                                            Select an artifact for position {position.position}
                                          </DialogDescription>
                                        </DialogHeader>
                                        <div className="space-y-2 max-h-[400px] overflow-y-auto">
                                          {unassignedArtifacts.map((artifact) => (
                                            <Button
                                              key={artifact.id}
                                              variant="ghost"
                                              className="w-full justify-start h-auto p-3"
                                              onClick={() => handleAssignArtifact(artifact.id)}
                                            >
                                              <div className="flex items-center gap-3">
                                                <img
                                                  src={artifact.imageUrl}
                                                  alt={artifact.name}
                                                  className="w-12 h-12 rounded object-cover"
                                                />
                                                <div className="text-left">
                                                  <p className="font-medium">{artifact.name}</p>
                                                  <p className="text-xs text-muted-foreground">{artifact.era}</p>
                                                </div>
                                              </div>
                                            </Button>
                                          ))}
                                        </div>
                                      </DialogContent>
                                    </Dialog>
                                  </div>
                                ) : artifact ? (
                                  <div className="space-y-3">
                                    <div className="aspect-video bg-secondary rounded-lg overflow-hidden">
                                      <img
                                        src={artifact.imageUrl}
                                        alt={artifact.name}
                                        className="w-full h-full object-cover"
                                      />
                                    </div>
                                    <div>
                                      <p className="font-medium text-sm">{artifact.name}</p>
                                      <p className="text-xs text-muted-foreground">{artifact.era}</p>
                                    </div>
                                    <div className="flex gap-2">
                                      <Button size="sm" variant="outline" className="flex-1">
                                        Change
                                      </Button>
                                      <Button size="sm" variant="outline" className="flex-1">
                                        Remove
                                      </Button>
                                    </div>
                                  </div>
                                ) : null}
                              </CardContent>
                            </Card>
                          );
                        })}
                      </div>
                    </CardContent>
                  </Card>
                ) : (
                  <Card className="border-border/50">
                    <CardContent className="flex items-center justify-center h-[400px]">
                      <p className="text-muted-foreground">Select an area to view displays</p>
                    </CardContent>
                  </Card>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </MuseumLayout>
  );
};

export default AreasPage;
