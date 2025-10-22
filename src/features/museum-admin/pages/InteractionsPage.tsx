import { useState } from 'react';
import { useParams } from 'react-router-dom';
import MuseumLayout from '../components/MuseumLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { QrCode, Eye, MessageSquare, Star } from 'lucide-react';
import { VisitorInteraction } from '@/types';

const ITEMS_PER_PAGE = 10;

const InteractionsPage = () => {
  const { museumId } = useParams<{ museumId: string }>();
  const [currentPage, setCurrentPage] = useState(1);
  
  const [interactions] = useState<VisitorInteraction[]>([
    {
      id: 'int1',
      visitorId: 'v1',
      artifactId: 'a1',
      artifactName: 'Ancient Bronze Drum',
      interactionType: 'qr_scan',
      timestamp: '2025-10-22T10:30:00Z',
    },
    {
      id: 'int2',
      visitorId: 'v2',
      artifactId: 'a2',
      artifactName: 'Imperial Seal',
      interactionType: 'view',
      timestamp: '2025-10-22T11:15:00Z',
    },
    {
      id: 'int3',
      visitorId: 'v3',
      artifactId: 'a1',
      artifactName: 'Ancient Bronze Drum',
      interactionType: 'feedback',
      feedback: 'Amazing artifact! Very well preserved.',
      rating: 5,
      timestamp: '2025-10-22T12:00:00Z',
    },
    {
      id: 'int4',
      visitorId: 'v4',
      artifactId: 'a4',
      artifactName: 'Royal Garment',
      interactionType: 'qr_scan',
      timestamp: '2025-10-22T13:45:00Z',
    },
    {
      id: 'int5',
      visitorId: 'v5',
      artifactId: 'a6',
      artifactName: 'Stone Stele',
      interactionType: 'view',
      timestamp: '2025-10-22T14:20:00Z',
    },
    {
      id: 'int6',
      visitorId: 'v6',
      artifactId: 'a2',
      artifactName: 'Imperial Seal',
      interactionType: 'feedback',
      feedback: 'The historical context provided was excellent.',
      rating: 4,
      timestamp: '2025-10-22T15:10:00Z',
    },
    {
      id: 'int7',
      visitorId: 'v7',
      artifactId: 'a9',
      artifactName: 'War Gong',
      interactionType: 'qr_scan',
      timestamp: '2025-10-22T16:00:00Z',
    },
    {
      id: 'int8',
      visitorId: 'v8',
      artifactId: 'a1',
      artifactName: 'Ancient Bronze Drum',
      interactionType: 'view',
      timestamp: '2025-10-22T16:30:00Z',
    },
  ]);

  const totalPages = Math.ceil(interactions.length / ITEMS_PER_PAGE);
  const paginatedInteractions = interactions.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const getInteractionIcon = (type: VisitorInteraction['interactionType']) => {
    switch (type) {
      case 'qr_scan':
        return <QrCode className="w-4 h-4" />;
      case 'view':
        return <Eye className="w-4 h-4" />;
      case 'feedback':
        return <MessageSquare className="w-4 h-4" />;
    }
  };

  const getInteractionColor = (type: VisitorInteraction['interactionType']) => {
    switch (type) {
      case 'qr_scan':
        return 'bg-primary/10 text-primary border-primary/20';
      case 'view':
        return 'bg-accent/10 text-accent border-accent/20';
      case 'feedback':
        return 'bg-green-500/10 text-green-500 border-green-500/20';
    }
  };

  return (
    <MuseumLayout museumId={museumId!}>
      <div className="h-[calc(100vh-12rem)] overflow-y-auto px-1">
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-8">
          <div>
            <h2 className="text-2xl font-bold">Visitor Interactions</h2>
            <p className="text-muted-foreground">Track visitor engagement with artifacts</p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Recent Interactions</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Artifact</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Details</TableHead>
                    <TableHead>Time</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {paginatedInteractions.map((interaction) => (
                    <TableRow key={interaction.id}>
                      <TableCell className="font-medium">{interaction.artifactName}</TableCell>
                      <TableCell>
                        <Badge className={getInteractionColor(interaction.interactionType)}>
                          <span className="flex items-center gap-1">
                            {getInteractionIcon(interaction.interactionType)}
                            {interaction.interactionType.replace('_', ' ')}
                          </span>
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {interaction.interactionType === 'feedback' ? (
                          <div className="space-y-1">
                            <div className="flex items-center gap-1">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  className={`w-3 h-3 ${
                                    i < (interaction.rating || 0)
                                      ? 'fill-yellow-500 text-yellow-500'
                                      : 'text-muted'
                                  }`}
                                />
                              ))}
                            </div>
                            <p className="text-sm text-muted-foreground max-w-xs truncate">
                              {interaction.feedback}
                            </p>
                          </div>
                        ) : (
                          <span className="text-muted-foreground text-sm">
                            Visitor ID: {interaction.visitorId}
                          </span>
                        )}
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {new Date(interaction.timestamp).toLocaleString()}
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
    </MuseumLayout>
  );
};

export default InteractionsPage;
