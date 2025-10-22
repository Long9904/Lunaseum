import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { getArtifactsByMuseum } from '@/services/apiService';
import { Artifact } from '@/types';
import { Plus, Search, Edit, Trash2, Eye, LayoutGrid, List, Grid3x3, Maximize2, Power } from 'lucide-react';
import { toast } from 'sonner';
import MuseumLayout from '../components/MuseumLayout';
import ArtifactDetailDialog from '@/features/visitor/components/ArtifactDetailDialog';

type ViewMode = 'extra-large' | 'large' | 'medium' | 'detail' | 'content';

const ArtifactsPage = () => {
  const { museumId } = useParams<{ museumId: string }>();
  const [artifacts, setArtifacts] = useState<Artifact[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedArtifact, setSelectedArtifact] = useState<Artifact | null>(null);
  const [detailOpen, setDetailOpen] = useState(false);
  const [updateOpen, setUpdateOpen] = useState(false);
  const [viewMode, setViewMode] = useState<ViewMode>('large');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = viewMode === 'detail' || viewMode === 'content' ? 10 : 12;

  useEffect(() => {
    if (museumId) {
      getArtifactsByMuseum(museumId).then(res => {
        setArtifacts(res.data);
        setLoading(false);
      });
    }
  }, [museumId]);

  const filteredArtifacts = artifacts.filter(artifact => {
    const matchesSearch = artifact.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || artifact.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleViewDetail = (artifact: Artifact) => {
    setSelectedArtifact(artifact);
    setDetailOpen(true);
  };

  const handleUpdateClick = (artifact: Artifact) => {
    setSelectedArtifact(artifact);
    setUpdateOpen(true);
  };

  const handleUpdateArtifact = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Artifact updated successfully!');
    setUpdateOpen(false);
    setSelectedArtifact(null);
  };

  const handleDeleteArtifact = (artifact: Artifact) => {
    if (confirm(`Delete ${artifact.name}?`)) {
      toast.success('Artifact deleted successfully!');
    }
  };

  const handleToggleStatus = (artifact: Artifact) => {
    const statuses = ['displayed', 'storage', 'maintenance'];
    const currentIndex = statuses.indexOf(artifact.status);
    const newStatus = statuses[(currentIndex + 1) % statuses.length];
    toast.success(`Status changed to ${newStatus}`);
  };

  const totalPages = Math.ceil(filteredArtifacts.length / itemsPerPage);
  const paginatedArtifacts = filteredArtifacts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const renderArtifacts = () => {
    if (viewMode === 'extra-large') {
      return (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {paginatedArtifacts.map((artifact) => (
            <Card key={artifact.id} className="border-border/50 overflow-hidden group">
              <div className="aspect-video relative overflow-hidden bg-secondary">
                <img src={artifact.imageUrl} alt={artifact.name} className="w-full h-full object-cover transition-smooth group-hover:scale-110" />
                <Badge className="absolute top-2 right-2" variant={artifact.status === 'displayed' ? 'default' : 'secondary'}>
                  {artifact.status}
                </Badge>
              </div>
              <CardHeader>
                <CardTitle className="line-clamp-1">{artifact.name}</CardTitle>
                <CardDescription className="line-clamp-2">{artifact.era}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Eye className="w-4 h-4" />
                    <span>{artifact.viewCount}</span>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="ghost" onClick={() => handleViewDetail(artifact)}><Eye className="w-4 h-4" /></Button>
                    <Button size="sm" variant="ghost" onClick={() => handleUpdateClick(artifact)}><Edit className="w-4 h-4" /></Button>
                    <Button size="sm" variant="ghost" onClick={() => handleToggleStatus(artifact)}><Power className="w-4 h-4" /></Button>
                    <Button size="sm" variant="ghost" onClick={() => handleDeleteArtifact(artifact)}><Trash2 className="w-4 h-4" /></Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      );
    }

    if (viewMode === 'large') {
      return (
        <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {paginatedArtifacts.map((artifact) => (
            <Card key={artifact.id} className="border-border/50 overflow-hidden group">
              <div className="aspect-square relative overflow-hidden bg-secondary">
                <img src={artifact.imageUrl} alt={artifact.name} className="w-full h-full object-cover transition-smooth group-hover:scale-110" />
              </div>
              <CardContent className="p-3">
                <p className="font-medium text-sm line-clamp-1">{artifact.name}</p>
                <div className="flex items-center justify-between mt-2">
                  <Badge variant="secondary" className="text-xs">{artifact.status}</Badge>
                  <div className="flex gap-1">
                    <Button size="sm" variant="ghost" className="h-7 w-7 p-0" onClick={() => handleViewDetail(artifact)}><Eye className="w-3 h-3" /></Button>
                    <Button size="sm" variant="ghost" className="h-7 w-7 p-0" onClick={() => handleUpdateClick(artifact)}><Edit className="w-3 h-3" /></Button>
                    <Button size="sm" variant="ghost" className="h-7 w-7 p-0" onClick={() => handleToggleStatus(artifact)}><Power className="w-3 h-3" /></Button>
                    <Button size="sm" variant="ghost" className="h-7 w-7 p-0" onClick={() => handleDeleteArtifact(artifact)}><Trash2 className="w-3 h-3" /></Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      );
    }

    if (viewMode === 'medium') {
      return (
        <div className="grid gap-3 grid-cols-4 sm:grid-cols-6 lg:grid-cols-8">
          {paginatedArtifacts.map((artifact) => (
            <div key={artifact.id} className="group cursor-pointer" onClick={() => handleViewDetail(artifact)}>
              <div className="aspect-square relative overflow-hidden bg-secondary rounded-md">
                <img src={artifact.imageUrl} alt={artifact.name} className="w-full h-full object-cover transition-smooth group-hover:scale-110" />
              </div>
              <p className="text-xs mt-1 line-clamp-1 text-center">{artifact.name}</p>
            </div>
          ))}
        </div>
      );
    }

    if (viewMode === 'detail') {
      return (
        <Card className="border-border/50">
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-16"></TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Era</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Views</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paginatedArtifacts.map((artifact) => (
                  <TableRow key={artifact.id} className="transition-smooth hover:bg-secondary/50">
                    <TableCell>
                      <div className="w-12 h-12 rounded bg-secondary overflow-hidden">
                        <img src={artifact.imageUrl} alt={artifact.name} className="w-full h-full object-cover" />
                      </div>
                    </TableCell>
                    <TableCell className="font-medium">{artifact.name}</TableCell>
                    <TableCell className="text-muted-foreground">{artifact.era}</TableCell>
                    <TableCell><Badge variant={artifact.status === 'displayed' ? 'default' : 'secondary'}>{artifact.status}</Badge></TableCell>
                    <TableCell className="text-muted-foreground">{artifact.viewCount}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button size="sm" variant="ghost" onClick={() => handleViewDetail(artifact)}><Eye className="w-4 h-4" /></Button>
                        <Button size="sm" variant="ghost" onClick={() => handleUpdateClick(artifact)}><Edit className="w-4 h-4" /></Button>
                        <Button size="sm" variant="ghost" onClick={() => handleToggleStatus(artifact)}><Power className="w-4 h-4" /></Button>
                        <Button size="sm" variant="ghost" onClick={() => handleDeleteArtifact(artifact)}><Trash2 className="w-4 h-4" /></Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      );
    }

    if (viewMode === 'content') {
      return (
        <Card className="border-border/50">
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Era</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paginatedArtifacts.map((artifact) => (
                  <TableRow key={artifact.id} className="transition-smooth hover:bg-secondary/50">
                    <TableCell className="font-medium">{artifact.name}</TableCell>
                    <TableCell className="text-muted-foreground">{artifact.era}</TableCell>
                    <TableCell className="text-muted-foreground line-clamp-2 max-w-md">{artifact.description}</TableCell>
                    <TableCell><Badge variant={artifact.status === 'displayed' ? 'default' : 'secondary'}>{artifact.status}</Badge></TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button size="sm" variant="ghost" onClick={() => handleViewDetail(artifact)}><Eye className="w-4 h-4" /></Button>
                        <Button size="sm" variant="ghost" onClick={() => handleUpdateClick(artifact)}><Edit className="w-4 h-4" /></Button>
                        <Button size="sm" variant="ghost" onClick={() => handleToggleStatus(artifact)}><Power className="w-4 h-4" /></Button>
                        <Button size="sm" variant="ghost" onClick={() => handleDeleteArtifact(artifact)}><Trash2 className="w-4 h-4" /></Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      );
    }
  };

  return (
    <MuseumLayout museumId={museumId!}>
      <div className="h-[calc(100vh-12rem)] overflow-y-auto px-1">
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-8">
          <div className="flex items-center justify-between">
            <div></div>
            <Button className="transition-smooth">
              <Plus className="w-4 h-4 mr-2" />
              Add Artifact
            </Button>
          </div>

          {/* Filters & View Modes */}
          <Card className="border-border/50">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Filters</CardTitle>
                <div className="flex gap-2">
                  <Button size="sm" variant={viewMode === 'extra-large' ? 'default' : 'ghost'} onClick={() => setViewMode('extra-large')}>
                    <Maximize2 className="w-4 h-4" />
                  </Button>
                  <Button size="sm" variant={viewMode === 'large' ? 'default' : 'ghost'} onClick={() => setViewMode('large')}>
                    <LayoutGrid className="w-4 h-4" />
                  </Button>
                  <Button size="sm" variant={viewMode === 'medium' ? 'default' : 'ghost'} onClick={() => setViewMode('medium')}>
                    <Grid3x3 className="w-4 h-4" />
                  </Button>
                  <Button size="sm" variant={viewMode === 'detail' ? 'default' : 'ghost'} onClick={() => setViewMode('detail')}>
                    <List className="w-4 h-4" />
                  </Button>
                  <Button size="sm" variant={viewMode === 'content' ? 'default' : 'ghost'} onClick={() => setViewMode('content')}>
                    <List className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      placeholder="Search artifacts..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-9"
                    />
                  </div>
                </div>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="displayed">Displayed</SelectItem>
                    <SelectItem value="storage">Storage</SelectItem>
                    <SelectItem value="maintenance">Maintenance</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Artifacts Display */}
          {loading ? (
            <p className="text-muted-foreground">Loading...</p>
          ) : (
            <>
              {renderArtifacts()}
              
              {totalPages > 1 && (
                <div className="flex justify-center mt-6">
                  <Pagination>
                    <PaginationContent>
                      <PaginationItem>
                        <PaginationPrevious 
                          onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                          className={currentPage === 1 ? 'pointer-events-none opacity-50' : 'cursor-pointer'}
                        />
                      </PaginationItem>
                      {[...Array(totalPages)].map((_, i) => (
                        <PaginationItem key={i}>
                          <PaginationLink
                            onClick={() => setCurrentPage(i + 1)}
                            isActive={currentPage === i + 1}
                            className="cursor-pointer"
                          >
                            {i + 1}
                          </PaginationLink>
                        </PaginationItem>
                      ))}
                      <PaginationItem>
                        <PaginationNext 
                          onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                          className={currentPage === totalPages ? 'pointer-events-none opacity-50' : 'cursor-pointer'}
                        />
                      </PaginationItem>
                    </PaginationContent>
                  </Pagination>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      <ArtifactDetailDialog
        artifact={selectedArtifact}
        open={detailOpen}
        onOpenChange={setDetailOpen}
      />

      {/* Update Dialog */}
      <Dialog open={updateOpen} onOpenChange={setUpdateOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Update Artifact</DialogTitle>
            <DialogDescription>Modify artifact information</DialogDescription>
          </DialogHeader>
          {selectedArtifact && (
            <form onSubmit={handleUpdateArtifact} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="update-name">Artifact Name</Label>
                <Input id="update-name" defaultValue={selectedArtifact.name} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="update-era">Era</Label>
                <Input id="update-era" defaultValue={selectedArtifact.era} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="update-description">Description</Label>
                <Input id="update-description" defaultValue={selectedArtifact.description} />
              </div>
              <Button type="submit" className="w-full">Update Artifact</Button>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </MuseumLayout>
  );
};

export default ArtifactsPage;
