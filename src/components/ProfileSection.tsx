import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Settings, Check } from "lucide-react";

export function ProfileSection() {
  return (
    <div className="space-y-6">
      {/* Admin Profile Header */}
      <Card className="bg-vanquish-panel border-vanquish-border">
        <CardContent className="p-6">
          <div className="flex items-center gap-4">
            <Avatar className="w-16 h-16">
              <AvatarImage src="/api/placeholder/64/64" alt="Admin" />
              <AvatarFallback className="bg-primary text-primary-foreground text-xl">A</AvatarFallback>
            </Avatar>
            <div>
              <h2 className="text-2xl font-bold text-foreground">admin</h2>
              <p className="text-vanquish-text-muted">admin@celestial.xyz</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Connected Accounts */}
      <Card className="bg-vanquish-panel border-vanquish-border">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-foreground">Connected Accounts</CardTitle>
            <Badge className="bg-vanquish-success text-white">verified</Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-vanquish-accent/20 rounded-lg border border-vanquish-border">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-discord rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.222 0c1.406 0 2.54 1.137 2.607 2.475V24l-2.677-2.273-1.47-1.338-1.604-1.398.67 2.205H3.71c-1.402 0-2.54-1.065-2.54-2.476V2.48C1.17 1.142 2.31.003 3.715.003h16.5L20.222 0zm-6.118 5.683h-.03l-.202.2c2.073.6 3.076 1.537 3.076 1.537-1.336-.668-2.54-1.002-3.744-1.137-.87-.135-1.74-.064-2.475 0h-.2c-.47 0-1.47.2-2.81.735-.467.203-.735.336-.735.336s1.002-1.002 3.21-1.537l-.135-.135s-1.672-.064-3.477 1.27c0 0-1.805 3.144-1.805 7.02 0 0 1 1.74 3.743 1.806 0 0 .4-.533.805-1.002-1.54-.4-2.172-1.336-2.172-1.336s.135.068.335.2h.06c.03 0 .044.015.06.03v.006c.016.016.03.03.06.03.33.136.66.27.93.4.466.202 1.065.403 1.8.536.93.135 1.996.2 3.21 0 .6-.135 1.2-.267 1.8-.535.39-.2.87-.4 1.397-.737 0 0-.6.936-2.205 1.337.33.466.795 1 .795 1 2.744-.06 3.81-1.8 3.87-1.726 0-3.87-1.815-7.02-1.815-7.02-1.635-1.214-3.165-1.26-3.165-1.26l.056-.02zm.168 4.413c.703 0 1.27.6 1.27 1.335 0 .74-.57 1.34-1.27 1.34-.7 0-1.27-.6-1.27-1.34.002-.74.573-1.338 1.27-1.335zm-4.64 0c.7 0 1.266.6 1.266 1.335 0 .74-.57 1.34-1.27 1.34-.7 0-1.27-.6-1.27-1.34 0-.74.57-1.335 1.27-1.335z"/>
                </svg>
              </div>
              <div>
                <p className="font-medium text-foreground">Discord</p>
                <p className="text-sm text-vanquish-text-muted">136993148843851776</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge className="bg-vanquish-success text-white">connected</Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Profile Information */}
      <Card className="bg-vanquish-panel border-vanquish-border">
        <CardHeader>
          <CardTitle className="text-foreground">Profile Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="displayName" className="text-vanquish-text-muted">Display Name</Label>
            <Input 
              id="displayName" 
              defaultValue="Celestial"
              className="bg-vanquish-accent border-vanquish-border text-foreground focus:border-primary"
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="bio" className="text-vanquish-text-muted">Bio</Label>
            <Textarea 
              id="bio" 
              placeholder="Tell us about yourself..."
              className="bg-vanquish-accent border-vanquish-border text-foreground focus:border-primary min-h-[100px]"
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="profilePicture" className="text-vanquish-text-muted">Profile Picture</Label>
            <div className="flex gap-3">
              <Button 
                variant="outline" 
                className="bg-vanquish-accent border-vanquish-border text-foreground hover:bg-vanquish-accent/80"
              >
                Select file
              </Button>
              <Button 
                variant="outline"
                className="bg-vanquish-accent border-vanquish-border text-foreground hover:bg-vanquish-accent/80"
              >
                None selected
              </Button>
            </div>
            <p className="text-xs text-vanquish-text-muted">
              Maximum size: 2MB. Supported formats: .jpg, .png, .gif
            </p>
          </div>
          
          <div className="pt-4">
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
              <Check className="w-4 h-4 mr-2" />
              Save Changes
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}