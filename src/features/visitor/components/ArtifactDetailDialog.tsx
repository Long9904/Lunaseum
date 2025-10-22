import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Artifact } from '@/types';
import { Calendar, Eye, MapPin } from 'lucide-react';

interface ArtifactDetailDialogProps {
  artifact: Artifact | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const ArtifactDetailDialog = ({ artifact, open, onOpenChange }: ArtifactDetailDialogProps) => {
  if (!artifact) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh]">
        <DialogHeader>
          <DialogTitle className="text-2xl">{artifact.name}</DialogTitle>
        </DialogHeader>
        
        <ScrollArea className="max-h-[70vh]">
          <div className="space-y-6">
            {/* Image */}
            <div className="aspect-video relative overflow-hidden rounded-lg bg-secondary">
              <img
                src={artifact.imageUrl}
                alt={artifact.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3 right-3">
                <Badge variant={artifact.status === 'displayed' ? 'default' : 'secondary'}>
                  {artifact.status}
                </Badge>
              </div>
            </div>

            {/* Metadata */}
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-2 text-sm">
                <Calendar className="w-4 h-4 text-primary" />
                <div>
                  <p className="text-muted-foreground">Era</p>
                  <p className="font-medium">{artifact.era}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Eye className="w-4 h-4 text-primary" />
                <div>
                  <p className="text-muted-foreground">Views</p>
                  <p className="font-medium">{artifact.viewCount.toLocaleString()}</p>
                </div>
              </div>
            </div>

            {/* Description */}
            <div>
              <h3 className="text-lg font-semibold mb-2">Description</h3>
              <p className="text-muted-foreground leading-relaxed">{artifact.description}</p>
            </div>

            {/* QR Code */}
            {artifact.qrCodeUrl && (
              <div>
                <h3 className="text-lg font-semibold mb-3">QR Code</h3>
                <div className="flex justify-center p-4 bg-secondary/30 rounded-lg">
                  <img
                    src={artifact.qrCodeUrl}
                    alt="QR Code"
                    className="w-48 h-48"
                  />
                </div>
              </div>
            )}
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
};

export default ArtifactDetailDialog;
