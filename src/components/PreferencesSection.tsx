import { Card } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { Settings } from 'lucide-react';
import { toast } from 'sonner';

interface Preferences {
  notifications: boolean;
  autoSave: boolean;
  darkMode: boolean;
  animations: boolean;
}

export default function PreferencesSection() {
  const [preferences, setPreferences] = useLocalStorage<Preferences>('preferences', {
    notifications: true,
    autoSave: true,
    darkMode: false,
    animations: true,
  });

  const togglePreference = (key: keyof Preferences) => {
    setPreferences({ ...preferences, [key]: !preferences[key] });
    toast.success(`${key} ${!preferences[key] ? 'enabled' : 'disabled'}`);
  };

  return (
    <Card className="p-6 shadow-[var(--shadow-md)] hover:shadow-[var(--shadow-lg)] transition-shadow">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 rounded-lg bg-gradient-to-br from-primary to-accent">
          <Settings className="w-5 h-5 text-primary-foreground" />
        </div>
        <div>
          <h2 className="text-xl font-semibold text-foreground">Preferences</h2>
          <p className="text-sm text-muted-foreground">App settings storage</p>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors">
          <div>
            <Label htmlFor="notifications" className="text-foreground font-medium cursor-pointer">
              Enable Notifications
            </Label>
            <p className="text-sm text-muted-foreground">Receive app notifications</p>
          </div>
          <Switch
            id="notifications"
            checked={preferences.notifications}
            onCheckedChange={() => togglePreference('notifications')}
          />
        </div>

        <div className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors">
          <div>
            <Label htmlFor="autoSave" className="text-foreground font-medium cursor-pointer">
              Auto-Save
            </Label>
            <p className="text-sm text-muted-foreground">Automatically save changes</p>
          </div>
          <Switch
            id="autoSave"
            checked={preferences.autoSave}
            onCheckedChange={() => togglePreference('autoSave')}
          />
        </div>

        <div className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors">
          <div>
            <Label htmlFor="darkMode" className="text-foreground font-medium cursor-pointer">
              Dark Mode Preference
            </Label>
            <p className="text-sm text-muted-foreground">Store dark mode choice</p>
          </div>
          <Switch
            id="darkMode"
            checked={preferences.darkMode}
            onCheckedChange={() => togglePreference('darkMode')}
          />
        </div>

        <div className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors">
          <div>
            <Label htmlFor="animations" className="text-foreground font-medium cursor-pointer">
              Enable Animations
            </Label>
            <p className="text-sm text-muted-foreground">Smooth UI transitions</p>
          </div>
          <Switch
            id="animations"
            checked={preferences.animations}
            onCheckedChange={() => togglePreference('animations')}
          />
        </div>
      </div>
    </Card>
  );
}
