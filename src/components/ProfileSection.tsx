import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { User, Save } from 'lucide-react';
import { toast } from 'sonner';

interface Profile {
  name: string;
  email: string;
  bio: string;
}

export default function ProfileSection() {
  const [profile, setProfile] = useLocalStorage<Profile>('user-profile', {
    name: '',
    email: '',
    bio: '',
  });

  const [tempProfile, setTempProfile] = useState<Profile>(profile);

  const handleSave = () => {
    setProfile(tempProfile);
    toast.success('Profile saved locally!');
  };

  return (
    <Card className="p-6 shadow-[var(--shadow-md)] hover:shadow-[var(--shadow-lg)] transition-shadow">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 rounded-lg bg-gradient-to-br from-primary to-accent">
          <User className="w-5 h-5 text-primary-foreground" />
        </div>
        <div>
          <h2 className="text-xl font-semibold text-foreground">User Profile</h2>
          <p className="text-sm text-muted-foreground">Stored in localStorage</p>
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <Label htmlFor="name" className="text-foreground">Name</Label>
          <Input
            id="name"
            value={tempProfile.name}
            onChange={(e) => setTempProfile({ ...tempProfile, name: e.target.value })}
            placeholder="Enter your name"
            className="mt-1.5"
          />
        </div>

        <div>
          <Label htmlFor="email" className="text-foreground">Email</Label>
          <Input
            id="email"
            type="email"
            value={tempProfile.email}
            onChange={(e) => setTempProfile({ ...tempProfile, email: e.target.value })}
            placeholder="your.email@example.com"
            className="mt-1.5"
          />
        </div>

        <div>
          <Label htmlFor="bio" className="text-foreground">Bio</Label>
          <textarea
            id="bio"
            value={tempProfile.bio}
            onChange={(e) => setTempProfile({ ...tempProfile, bio: e.target.value })}
            placeholder="Tell us about yourself"
            className="mt-1.5 w-full min-h-[100px] px-3 py-2 rounded-md border border-input bg-background text-foreground resize-none focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>

        <Button onClick={handleSave} className="w-full gap-2">
          <Save className="w-4 h-4" />
          Save Profile
        </Button>
      </div>
    </Card>
  );
}
