import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Camera, X, Eye } from 'lucide-react';
import { getArtifactByQR } from '@/services/apiService';
import { Artifact } from '@/types';
import { toast } from 'sonner';
import { Html5Qrcode } from 'html5-qrcode';

const QRScanner = () => {
  const [scanning, setScanning] = useState(false);
  const [selectedArtifact, setSelectedArtifact] = useState<Artifact | null>(null);
  const html5QrCodeRef = useRef<Html5Qrcode | null>(null);

  const startScanning = async () => {
    try {
      setScanning(true);
      const html5QrCode = new Html5Qrcode("qr-reader");
      html5QrCodeRef.current = html5QrCode;

      await html5QrCode.start(
        { facingMode: "environment" },
        {
          fps: 10,
          qrbox: { width: 250, height: 250 }
        },
        async (decodedText) => {
          // QR code scanned successfully
          await stopScanning();
          const result = await getArtifactByQR(decodedText);
          
          if (result.data) {
            setSelectedArtifact(result.data);
            toast.success('Artifact found!');
          } else {
            toast.error('QR code not recognized');
          }
        },
        (errorMessage) => {
          // Ignore scanning errors
        }
      );
    } catch (err) {
      console.error('Error starting scanner:', err);
      toast.error('Unable to access camera');
      setScanning(false);
    }
  };

  const stopScanning = async () => {
    if (html5QrCodeRef.current) {
      try {
        await html5QrCodeRef.current.stop();
        html5QrCodeRef.current = null;
      } catch (err) {
        console.error('Error stopping scanner:', err);
      }
    }
    setScanning(false);
  };

  useEffect(() => {
    return () => {
      if (html5QrCodeRef.current) {
        html5QrCodeRef.current.stop().catch(console.error);
      }
    };
  }, []);

  const handleDemoScan = async () => {
    // Demo scan with mock data
    const mockQRData = 'artifact-a1';
    const result = await getArtifactByQR(mockQRData);
    
    if (result.data) {
      setSelectedArtifact(result.data);
      toast.success('Demo artifact loaded!');
    }
  };

  return (
    <div className="h-full flex flex-col bg-background">
      {/* Camera View */}
      <div className="flex-1 relative flex items-center justify-center p-8">
        {scanning ? (
          <div className="w-full max-w-md">
            <div id="qr-reader" className="rounded-2xl overflow-hidden border-4 border-primary/50" />
            <Button
              onClick={stopScanning}
              variant="destructive"
              className="w-full mt-6"
              size="lg"
            >
              <X className="w-5 h-5 mr-2" />
              Stop Scanning
            </Button>
          </div>
        ) : (
          <div className="text-center space-y-6 max-w-md w-full">
            <div className="w-32 h-32 mx-auto rounded-3xl bg-primary/10 flex items-center justify-center border-2 border-primary/20">
              <Camera className="w-16 h-16 text-primary" />
            </div>
            
            <div className="space-y-2">
              <h2 className="text-2xl font-bold">Scan QR Code</h2>
              <p className="text-muted-foreground">
                Point your camera at an artifact's QR code to learn more
              </p>
            </div>

            <Button 
              onClick={startScanning}
              size="lg"
              className="w-full max-w-xs glow-gold-sm"
            >
              <Camera className="w-5 h-5 mr-2" />
              Open Camera
            </Button>

            <Button
              onClick={handleDemoScan}
              variant="outline"
              size="sm"
              className="w-full max-w-xs"
            >
              Try Demo Scan
            </Button>
          </div>
        )}
      </div>

      {/* Artifact Details Sheet */}
      <Sheet open={!!selectedArtifact} onOpenChange={() => setSelectedArtifact(null)}>
        <SheetContent side="bottom" className="h-[90vh] overflow-y-auto">
          {selectedArtifact && (
            <>
              <SheetHeader>
                <SheetTitle className="text-2xl">{selectedArtifact.name}</SheetTitle>
                <SheetDescription>{selectedArtifact.era}</SheetDescription>
              </SheetHeader>
              
              <div className="mt-6 space-y-6">
                {/* Image */}
                <div className="aspect-video rounded-lg overflow-hidden bg-secondary">
                  <img
                    src={selectedArtifact.imageUrl}
                    alt={selectedArtifact.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Stats */}
                <div className="flex gap-4">
                  <Badge variant="secondary" className="flex items-center gap-2">
                    <Eye className="w-3 h-3" />
                    {selectedArtifact.viewCount.toLocaleString()} views
                  </Badge>
                  <Badge variant="secondary">
                    {selectedArtifact.status}
                  </Badge>
                </div>

                {/* Description */}
                <Card>
                  <CardHeader>
                    <CardTitle>About this Artifact</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground leading-relaxed">
                      {selectedArtifact.description}
                    </p>
                  </CardContent>
                </Card>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
};

export default QRScanner;
