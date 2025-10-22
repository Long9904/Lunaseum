import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Shield, Eye, Lock, UserCheck } from 'lucide-react';

const PolicyPage = () => {
  return (
    <ScrollArea className="h-full">
      <div className="container mx-auto px-4 py-8 max-w-4xl space-y-6">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2">Privacy & Policy</h1>
          <p className="text-muted-foreground">Your privacy and security matter to us</p>
        </div>

        <Card className="border-border/50">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/10">
                <Shield className="w-5 h-5 text-primary" />
              </div>
              <CardTitle>Data Protection</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <p>
              We collect minimal information necessary to provide you with the best museum experience. 
              This includes your interaction with exhibits and optional feedback.
            </p>
            <p>
              Your data is encrypted and stored securely. We never share your personal information 
              with third parties without your explicit consent.
            </p>
          </CardContent>
        </Card>

        <Card className="border-border/50">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/10">
                <Eye className="w-5 h-5 text-primary" />
              </div>
              <CardTitle>Information We Collect</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <ul className="list-disc list-inside space-y-2 text-muted-foreground">
              <li>QR code scans and artifact viewing history</li>
              <li>Chat interactions with our AI assistant</li>
              <li>Optional feedback and ratings</li>
              <li>Device information for analytics purposes</li>
            </ul>
          </CardContent>
        </Card>

        <Card className="border-border/50">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/10">
                <Lock className="w-5 h-5 text-primary" />
              </div>
              <CardTitle>Your Rights</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <ul className="list-disc list-inside space-y-2 text-muted-foreground">
              <li>Access your personal data at any time</li>
              <li>Request deletion of your information</li>
              <li>Opt-out of data collection</li>
              <li>Export your data in a portable format</li>
            </ul>
          </CardContent>
        </Card>

        <Card className="border-border/50">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/10">
                <UserCheck className="w-5 h-5 text-primary" />
              </div>
              <CardTitle>Terms of Use</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <p>
              By using Lunaseum, you agree to respect museum guidelines and use the app 
              for educational and cultural enrichment purposes.
            </p>
            <p>
              Please do not photograph exhibits where prohibited. Follow staff instructions 
              and maintain appropriate behavior in museum premises.
            </p>
          </CardContent>
        </Card>

        <div className="text-center text-sm text-muted-foreground pt-4">
          <p>Last updated: October 2025</p>
          <p className="mt-2">For questions, contact us at privacy@lunaseum.com</p>
        </div>
      </div>
    </ScrollArea>
  );
};

export default PolicyPage;
