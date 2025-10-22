import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { getMuseums, createMuseum } from '@/services/apiService';
import { Museum } from '@/types';
import { Plus, Eye, Edit, Power } from 'lucide-react';
import { toast } from 'sonner';
import AdminLayout from '../components/AdminLayout';

const MuseumsPage = () => {
  const [museums, setMuseums] = useState<Museum[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [updateDialogOpen, setUpdateDialogOpen] = useState(false);
  const [selectedMuseum, setSelectedMuseum] = useState<Museum | null>(null);
  const [newMuseum, setNewMuseum] = useState({ name: '', address: '', description: '' });
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  useEffect(() => {
    loadMuseums();
  }, []);

  const loadMuseums = async () => {
    const res = await getMuseums();
    setMuseums(res.data);
    setLoading(false);
  };

  const handleCreateMuseum = async (e: React.FormEvent) => {
    e.preventDefault();
    await createMuseum({
      ...newMuseum,
      adminId: 'u2',
      status: 'active',
      artifactCount: 0,
      areas: [],
    });
    toast.success('Museum created successfully!');
    setDialogOpen(false);
    setNewMuseum({ name: '', address: '', description: '' });
    loadMuseums();
  };

  const handleUpdateMuseum = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMuseum) return;
    toast.success('Museum updated successfully!');
    setUpdateDialogOpen(false);
    setSelectedMuseum(null);
    loadMuseums();
  };

  const handleToggleStatus = async (museum: Museum) => {
    const newStatus = museum.status === 'active' ? 'inactive' : 'active';
    toast.success(`Museum ${newStatus === 'active' ? 'activated' : 'deactivated'} successfully!`);
    loadMuseums();
  };

  const handleViewDetails = (museum: Museum) => {
    setSelectedMuseum(museum);
    setViewDialogOpen(true);
  };

  const handleEditClick = (museum: Museum) => {
    setSelectedMuseum(museum);
    setUpdateDialogOpen(true);
  };

  const totalPages = Math.ceil(museums.length / itemsPerPage);
  const paginatedMuseums = museums.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <AdminLayout>
      <div className="h-[calc(100vh-8rem)] overflow-y-auto px-1">
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-8">
          <div className="flex items-center justify-between">
            <div></div>
            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
              <DialogTrigger asChild>
                <Button className="transition-smooth">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Museum
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Create New Museum</DialogTitle>
                  <DialogDescription>
                    Add a new museum to the network
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleCreateMuseum} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Museum Name</Label>
                    <Input
                      id="name"
                      value={newMuseum.name}
                      onChange={(e) => setNewMuseum({ ...newMuseum, name: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="address">Address</Label>
                    <Input
                      id="address"
                      value={newMuseum.address}
                      onChange={(e) => setNewMuseum({ ...newMuseum, address: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="description">Description</Label>
                    <Input
                      id="description"
                      value={newMuseum.description}
                      onChange={(e) => setNewMuseum({ ...newMuseum, description: e.target.value })}
                    />
                  </div>
                  <Button type="submit" className="w-full">Create Museum</Button>
                </form>
              </DialogContent>
            </Dialog>
          </div>

          <Card className="border-border/50">
            <CardHeader>
              <CardTitle>All Museums</CardTitle>
              <CardDescription>Overview of registered museums</CardDescription>
            </CardHeader>
            <CardContent>
              {loading ? (
                <p className="text-muted-foreground">Loading...</p>
              ) : (
                <>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Museum Name</TableHead>
                        <TableHead>Address</TableHead>
                        <TableHead>Artifacts</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {paginatedMuseums.map((museum) => (
                        <TableRow key={museum.id} className="transition-smooth hover:bg-secondary/50">
                          <TableCell className="font-medium">{museum.name}</TableCell>
                          <TableCell className="text-muted-foreground">{museum.address}</TableCell>
                          <TableCell>
                            <Badge variant="secondary">{museum.artifactCount}</Badge>
                          </TableCell>
                          <TableCell>
                            <Badge variant={museum.status === 'active' ? 'default' : 'secondary'}>
                              {museum.status}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right">
                            <div className="flex justify-end gap-2">
                              <Button variant="ghost" size="sm" onClick={() => handleViewDetails(museum)}>
                                <Eye className="w-4 h-4" />
                              </Button>
                              <Button variant="ghost" size="sm" onClick={() => handleEditClick(museum)}>
                                <Edit className="w-4 h-4" />
                              </Button>
                              <Button variant="ghost" size="sm" onClick={() => handleToggleStatus(museum)}>
                                <Power className="w-4 h-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                  
                  {totalPages > 1 && (
                    <div className="mt-4">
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
            </CardContent>
          </Card>
        </div>
      </div>

      {/* View Details Dialog */}
      <Dialog open={viewDialogOpen} onOpenChange={setViewDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Museum Details</DialogTitle>
          </DialogHeader>
          {selectedMuseum && (
            <div className="space-y-4">
              <div>
                <Label className="text-muted-foreground">Museum Name</Label>
                <p className="text-lg font-medium">{selectedMuseum.name}</p>
              </div>
              <Separator />
              <div>
                <Label className="text-muted-foreground">Address</Label>
                <p>{selectedMuseum.address}</p>
              </div>
              <Separator />
              <div>
                <Label className="text-muted-foreground">Description</Label>
                <p>{selectedMuseum.description}</p>
              </div>
              <Separator />
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-muted-foreground">Artifacts</Label>
                  <p className="text-lg font-medium">{selectedMuseum.artifactCount}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Status</Label>
                  <Badge variant={selectedMuseum.status === 'active' ? 'default' : 'secondary'}>
                    {selectedMuseum.status}
                  </Badge>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Update Dialog */}
      <Dialog open={updateDialogOpen} onOpenChange={setUpdateDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Update Museum</DialogTitle>
            <DialogDescription>
              Modify museum information
            </DialogDescription>
          </DialogHeader>
          {selectedMuseum && (
            <form onSubmit={handleUpdateMuseum} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="update-name">Museum Name</Label>
                <Input
                  id="update-name"
                  defaultValue={selectedMuseum.name}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="update-address">Address</Label>
                <Input
                  id="update-address"
                  defaultValue={selectedMuseum.address}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="update-description">Description</Label>
                <Input
                  id="update-description"
                  defaultValue={selectedMuseum.description}
                />
              </div>
              <Button type="submit" className="w-full">Update Museum</Button>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </AdminLayout>
  );
};

export default MuseumsPage;
