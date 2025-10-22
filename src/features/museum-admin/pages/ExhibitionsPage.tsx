import { useState } from 'react';
import { useParams } from 'react-router-dom';
import MuseumLayout from '../components/MuseumLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Plus, Eye, Pencil, Trash2, Calendar } from 'lucide-react';
import { toast } from 'sonner';
import { Exhibition } from '@/types';

const ITEMS_PER_PAGE = 10;

const ExhibitionsPage = () => {
  const { museumId } = useParams<{ museumId: string }>();
  const [currentPage, setCurrentPage] = useState(1);
  const [exhibitions, setExhibitions] = useState<Exhibition[]>([
    {
      id: 'ex1',
      museumId: museumId!,
      name: 'Ancient Bronze Age Treasures',
      description: 'A comprehensive display of bronze age artifacts from the Dong Son culture',
      startDate: '2025-09-01',
      endDate: '2025-12-31',
      status: 'active',
      artifactIds: ['a1', 'a6', 'a9'],
      createdAt: '2025-08-15T00:00:00Z',
    },
    {
      id: 'ex2',
      museumId: museumId!,
      name: 'Imperial Dynasty Collection',
      description: 'Royal artifacts from the Nguyen Dynasty period',
      startDate: '2025-10-15',
      endDate: '2026-03-31',
      status: 'active',
      artifactIds: ['a2', 'a4'],
      createdAt: '2025-10-01T00:00:00Z',
    },
  ]);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [selectedExhibition, setSelectedExhibition] = useState<Exhibition | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    startDate: '',
    endDate: '',
    status: 'active' as Exhibition['status'],
  });

  const totalPages = Math.ceil(exhibitions.length / ITEMS_PER_PAGE);
  const paginatedExhibitions = exhibitions.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const handleAdd = () => {
    const newExhibition: Exhibition = {
      id: `ex${Date.now()}`,
      museumId: museumId!,
      ...formData,
      artifactIds: [],
      createdAt: new Date().toISOString(),
    };
    setExhibitions([...exhibitions, newExhibition]);
    setIsAddDialogOpen(false);
    setFormData({ name: '', description: '', startDate: '', endDate: '', status: 'active' });
    toast.success('Exhibition created successfully');
  };

  const handleEdit = () => {
    if (!selectedExhibition) return;
    setExhibitions(exhibitions.map(ex =>
      ex.id === selectedExhibition.id
        ? { ...ex, ...formData }
        : ex
    ));
    setIsEditDialogOpen(false);
    toast.success('Exhibition updated successfully');
  };

  const handleDelete = (id: string) => {
    setExhibitions(exhibitions.filter(ex => ex.id !== id));
    toast.success('Exhibition deleted successfully');
  };

  const handleToggleStatus = (exhibition: Exhibition) => {
    const newStatus = exhibition.status === 'active' ? 'completed' : 'active';
    setExhibitions(exhibitions.map(ex =>
      ex.id === exhibition.id ? { ...ex, status: newStatus as Exhibition['status'] } : ex
    ));
    toast.success(`Exhibition ${newStatus === 'active' ? 'activated' : 'completed'}`);
  };

  const openEditDialog = (exhibition: Exhibition) => {
    setSelectedExhibition(exhibition);
    setFormData({
      name: exhibition.name,
      description: exhibition.description,
      startDate: exhibition.startDate,
      endDate: exhibition.endDate,
      status: exhibition.status,
    });
    setIsEditDialogOpen(true);
  };

  const getStatusColor = (status: Exhibition['status']) => {
    switch (status) {
      case 'active':
        return 'bg-green-500/10 text-green-500 border-green-500/20';
      case 'upcoming':
        return 'bg-blue-500/10 text-blue-500 border-blue-500/20';
      case 'completed':
        return 'bg-gray-500/10 text-gray-500 border-gray-500/20';
    }
  };

  return (
    <MuseumLayout museumId={museumId!}>
      <div className="h-[calc(100vh-12rem)] overflow-y-auto px-1">
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-8">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold">Exhibitions</h2>
            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="w-4 h-4 mr-2" />
                  Add Exhibition
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Add New Exhibition</DialogTitle>
                  <DialogDescription>Create a new exhibition for your museum</DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="name">Exhibition Name</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="startDate">Start Date</Label>
                      <Input
                        id="startDate"
                        type="date"
                        value={formData.startDate}
                        onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                      />
                    </div>
                    <div>
                      <Label htmlFor="endDate">End Date</Label>
                      <Input
                        id="endDate"
                        type="date"
                        value={formData.endDate}
                        onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="status">Status</Label>
                    <Select
                      value={formData.status}
                      onValueChange={(value) => setFormData({ ...formData, status: value as Exhibition['status'] })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="active">Active</SelectItem>
                        <SelectItem value="upcoming">Upcoming</SelectItem>
                        <SelectItem value="completed">Completed</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Button onClick={handleAdd} className="w-full">Create Exhibition</Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>All Exhibitions</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Period</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Artifacts</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {paginatedExhibitions.map((exhibition) => (
                    <TableRow key={exhibition.id}>
                      <TableCell className="font-medium">{exhibition.name}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <Calendar className="w-3 h-3" />
                          {new Date(exhibition.startDate).toLocaleDateString()} - {new Date(exhibition.endDate).toLocaleDateString()}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge className={getStatusColor(exhibition.status)}>
                          {exhibition.status}
                        </Badge>
                      </TableCell>
                      <TableCell>{exhibition.artifactIds.length} items</TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => {
                              setSelectedExhibition(exhibition);
                              setIsViewDialogOpen(true);
                            }}
                          >
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => openEditDialog(exhibition)}
                          >
                            <Pencil className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleToggleStatus(exhibition)}
                          >
                            <Badge className={getStatusColor(exhibition.status === 'active' ? 'completed' : 'active')}>
                              Toggle
                            </Badge>
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleDelete(exhibition.id)}
                          >
                            <Trash2 className="w-4 h-4 text-destructive" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>

              {totalPages > 1 && (
                <div className="flex justify-center gap-2 mt-4">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                    disabled={currentPage === 1}
                  >
                    Previous
                  </Button>
                  <span className="py-2 px-4 text-sm">
                    Page {currentPage} of {totalPages}
                  </span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                    disabled={currentPage === totalPages}
                  >
                    Next
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* View Dialog */}
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{selectedExhibition?.name}</DialogTitle>
          </DialogHeader>
          {selectedExhibition && (
            <div className="space-y-4">
              <div>
                <Label className="text-muted-foreground">Description</Label>
                <p>{selectedExhibition.description}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-muted-foreground">Start Date</Label>
                  <p>{new Date(selectedExhibition.startDate).toLocaleDateString()}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">End Date</Label>
                  <p>{new Date(selectedExhibition.endDate).toLocaleDateString()}</p>
                </div>
              </div>
              <div>
                <Label className="text-muted-foreground">Status</Label>
                <Badge className={getStatusColor(selectedExhibition.status)}>
                  {selectedExhibition.status}
                </Badge>
              </div>
              <div>
                <Label className="text-muted-foreground">Artifacts</Label>
                <p>{selectedExhibition.artifactIds.length} artifacts in this exhibition</p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Edit Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Exhibition</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="edit-name">Exhibition Name</Label>
              <Input
                id="edit-name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>
            <div>
              <Label htmlFor="edit-description">Description</Label>
              <Textarea
                id="edit-description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="edit-startDate">Start Date</Label>
                <Input
                  id="edit-startDate"
                  type="date"
                  value={formData.startDate}
                  onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="edit-endDate">End Date</Label>
                <Input
                  id="edit-endDate"
                  type="date"
                  value={formData.endDate}
                  onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                />
              </div>
            </div>
            <div>
              <Label htmlFor="edit-status">Status</Label>
              <Select
                value={formData.status}
                onValueChange={(value) => setFormData({ ...formData, status: value as Exhibition['status'] })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="upcoming">Upcoming</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button onClick={handleEdit} className="w-full">Save Changes</Button>
          </div>
        </DialogContent>
      </Dialog>
    </MuseumLayout>
  );
};

export default ExhibitionsPage;
