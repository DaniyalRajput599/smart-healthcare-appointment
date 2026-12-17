import React, { useState, useEffect } from 'react';
import { PageHeader } from '../../../components/common/PageHeader';
import { Card, CardContent } from '../../../components/ui/Card';
import { Button } from '../../../components/ui/Button';
import { Input } from '../../../components/ui/Input';
import { Avatar } from '../../../components/ui/Avatar';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '../../../components/ui/Dialog';
import { useAuthStore } from '../../../stores/authStore';
import { useUIStore } from '../../../stores/uiStore';
import { INITIAL_FAMILY_MEMBERS, FamilyMember } from '../../../mocks/mockData';
import { patientService } from '../services/patientService';
import {
  User,
  Users,
  Bell,
  Globe,
  Plus,
  Trash2,
  CheckCircle2,
  Save,
  Shield,
} from 'lucide-react';

export const PatientSettingsPage: React.FC = () => {
  const { user } = useAuthStore();
  const { theme, toggleTheme, language, setLanguage } = useUIStore();

  const [familyMembers, setFamilyMembers] = useState<FamilyMember[]>(INITIAL_FAMILY_MEMBERS);
  const [activeTab, setActiveTab] = useState<'profile' | 'family' | 'notifications' | 'preferences'>('profile');

  // Profile Form State
  const [name, setName] = useState(user?.name || 'Alex Johnson');
  const [email, setEmail] = useState(user?.email || 'alex.johnson@healthcare.io');
  const [phone, setPhone] = useState(user?.phone || '+1 (555) 234-8901');
  const [bloodGroup, setBloodGroup] = useState('O+ Positive');
  const [emergencyContact, setEmergencyContact] = useState('+1 (555) 902-3341 (Sarah)');

  // Notification Toggles
  const [smsAlerts, setSmsAlerts] = useState(true);
  const [queuePings, setQueuePings] = useState(true);
  const [emailDigest, setEmailDigest] = useState(false);

  // Add Family Modal
  const [isAddFamilyOpen, setIsAddFamilyOpen] = useState(false);
  const [newMemberName, setNewMemberName] = useState('');
  const [newMemberRel, setNewMemberRel] = useState<'Spouse' | 'Child' | 'Parent' | 'Other'>('Child');
  const [newMemberAge, setNewMemberAge] = useState('10');
  const [newMemberGender, setNewMemberGender] = useState<'male' | 'female'>('female');

  useEffect(() => {
    patientService.getFamilyMembers().then(setFamilyMembers);
  }, []);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Patient profile preferences successfully updated.');
  };

  const handleAddMember = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMemberName.trim()) return;

    const added = await patientService.addFamilyMember({
      name: newMemberName,
      relationship: newMemberRel,
      age: Number(newMemberAge) || 12,
      gender: newMemberGender,
    });

    setFamilyMembers((prev) => [...prev, added]);
    setIsAddFamilyOpen(false);
    setNewMemberName('');
  };

  const handleRemoveMember = async (id: string) => {
    await patientService.removeFamilyMember(id);
    setFamilyMembers((prev) => prev.filter((m) => m.id !== id));
  };

  return (
    <div className="space-y-6 pb-12 max-w-4xl mx-auto">
      <PageHeader
        title="Account & Settings"
        description="Manage your clinical profile, family dependants, alert notifications, and language."
      />

      {/* Tabs Row */}
      <div className="flex items-center gap-1.5 p-1 rounded-xl bg-card border border-border overflow-x-auto">
        <button
          onClick={() => setActiveTab('profile')}
          className={`px-3.5 py-2 rounded-lg text-xs font-semibold flex items-center gap-2 whitespace-nowrap transition-all ${
            activeTab === 'profile' ? 'bg-primary text-white shadow-sm font-bold' : 'text-muted-foreground hover:text-foreground'
          }`}
        >
          <User className="h-4 w-4" />
          <span>Patient Profile</span>
        </button>
        <button
          onClick={() => setActiveTab('family')}
          className={`px-3.5 py-2 rounded-lg text-xs font-semibold flex items-center gap-2 whitespace-nowrap transition-all ${
            activeTab === 'family' ? 'bg-primary text-white shadow-sm font-bold' : 'text-muted-foreground hover:text-foreground'
          }`}
        >
          <Users className="h-4 w-4" />
          <span>Family Dependants ({familyMembers.length})</span>
        </button>
        <button
          onClick={() => setActiveTab('notifications')}
          className={`px-3.5 py-2 rounded-lg text-xs font-semibold flex items-center gap-2 whitespace-nowrap transition-all ${
            activeTab === 'notifications' ? 'bg-primary text-white shadow-sm font-bold' : 'text-muted-foreground hover:text-foreground'
          }`}
        >
          <Bell className="h-4 w-4" />
          <span>Notifications</span>
        </button>
        <button
          onClick={() => setActiveTab('preferences')}
          className={`px-3.5 py-2 rounded-lg text-xs font-semibold flex items-center gap-2 whitespace-nowrap transition-all ${
            activeTab === 'preferences' ? 'bg-primary text-white shadow-sm font-bold' : 'text-muted-foreground hover:text-foreground'
          }`}
        >
          <Globe className="h-4 w-4" />
          <span>Language & Theme</span>
        </button>
      </div>

      {/* Tab 1: Profile */}
      {activeTab === 'profile' && (
        <Card className="shadow-card">
          <CardContent className="p-6">
            <form onSubmit={handleSaveProfile} className="space-y-6">
              <div className="flex items-center gap-4 pb-4 border-b border-border">
                <Avatar
                  src={user?.avatarUrl}
                  alt={user?.name}
                  fallbackText={user?.name}
                  size="xl"
                />
                <div>
                  <h3 className="font-heading text-lg font-bold text-foreground">{name}</h3>
                  <span className="text-xs text-primary font-mono">{user?.mrn || 'MRN-84920'}</span>
                  <p className="text-xs text-muted-foreground mt-0.5">Primary Insurance: BlueShield Platinum</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="font-bold text-foreground block mb-1.5">Full Name</label>
                  <Input value={name} onChange={(e) => setName(e.target.value)} />
                </div>
                <div>
                  <label className="font-bold text-foreground block mb-1.5">Email Address</label>
                  <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>
                <div>
                  <label className="font-bold text-foreground block mb-1.5">Phone Number</label>
                  <Input value={phone} onChange={(e) => setPhone(e.target.value)} />
                </div>
                <div>
                  <label className="font-bold text-foreground block mb-1.5">Blood Group</label>
                  <Input value={bloodGroup} onChange={(e) => setBloodGroup(e.target.value)} />
                </div>
                <div className="sm:col-span-2">
                  <label className="font-bold text-foreground block mb-1.5">Emergency Contact Details</label>
                  <Input value={emergencyContact} onChange={(e) => setEmergencyContact(e.target.value)} />
                </div>
              </div>

              <div className="flex justify-end pt-2 border-t border-border">
                <Button type="submit" className="gap-2 font-semibold">
                  <Save className="h-4 w-4" />
                  Save Changes
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Tab 2: Family Dependants */}
      {activeTab === 'family' && (
        <Card className="shadow-card">
          <CardContent className="p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-heading text-lg font-bold text-foreground">Family Profiles</h3>
                <p className="text-xs text-muted-foreground">Book and manage clinic appointments on behalf of your family.</p>
              </div>
              <Button size="sm" onClick={() => setIsAddFamilyOpen(true)} className="gap-1.5">
                <Plus className="h-4 w-4" />
                Add Member
              </Button>
            </div>

            <div className="divide-y divide-border/60">
              {familyMembers.map((member) => (
                <div key={member.id} className="py-3 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-full bg-primary/10 text-primary">
                      <User className="h-4 w-4" />
                    </div>
                    <div>
                      <h5 className="font-bold text-sm text-foreground">{member.name}</h5>
                      <p className="text-xs text-muted-foreground capitalize">
                        {member.relationship} &bull; {member.age} years &bull; {member.gender}
                      </p>
                    </div>
                  </div>
                  {member.relationship !== 'Self' && (
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleRemoveMember(member.id)}
                      className="text-destructive hover:bg-destructive/10 h-8 w-8"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Tab 3: Notifications */}
      {activeTab === 'notifications' && (
        <Card className="shadow-card">
          <CardContent className="p-6 space-y-4">
            <h3 className="font-heading text-lg font-bold text-foreground">Communication & Alerts</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3.5 rounded-xl border border-border bg-muted/20">
                <div>
                  <h5 className="text-sm font-bold text-foreground">Live Queue SMS Alerts</h5>
                  <p className="text-xs text-muted-foreground">Receive real-time text updates when 3 patients remain ahead.</p>
                </div>
                <input
                  type="checkbox"
                  checked={queuePings}
                  onChange={(e) => setQueuePings(e.target.checked)}
                  className="accent-primary h-4 w-4 cursor-pointer"
                />
              </div>

              <div className="flex items-center justify-between p-3.5 rounded-xl border border-border bg-muted/20">
                <div>
                  <h5 className="text-sm font-bold text-foreground">Appointment Reminders</h5>
                  <p className="text-xs text-muted-foreground">Automated notification 24 hours and 2 hours prior to visit.</p>
                </div>
                <input
                  type="checkbox"
                  checked={smsAlerts}
                  onChange={(e) => setSmsAlerts(e.target.checked)}
                  className="accent-primary h-4 w-4 cursor-pointer"
                />
              </div>

              <div className="flex items-center justify-between p-3.5 rounded-xl border border-border bg-muted/20">
                <div>
                  <h5 className="text-sm font-bold text-foreground">Email Prescriptions & Invoices</h5>
                  <p className="text-xs text-muted-foreground">Send PDF copies automatically upon doctor session completion.</p>
                </div>
                <input
                  type="checkbox"
                  checked={emailDigest}
                  onChange={(e) => setEmailDigest(e.target.checked)}
                  className="accent-primary h-4 w-4 cursor-pointer"
                />
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Tab 4: Language & Theme */}
      {activeTab === 'preferences' && (
        <Card className="shadow-card">
          <CardContent className="p-6 space-y-6">
            <div>
              <h3 className="font-heading text-lg font-bold text-foreground">Language & Regional Preferences</h3>
              <p className="text-xs text-muted-foreground">Select your preferred clinical language. Urdu triggers automatic RTL alignment.</p>
              <div className="grid grid-cols-2 gap-3 mt-3">
                <Button
                  variant={language === 'en' ? 'default' : 'outline'}
                  onClick={() => setLanguage('en')}
                  className="font-bold"
                >
                  English (Default LTR)
                </Button>
                <Button
                  variant={language === 'ur' ? 'default' : 'outline'}
                  onClick={() => setLanguage('ur')}
                  className="font-bold"
                >
                  اردو (Urdu RTL)
                </Button>
              </div>
            </div>

            <div className="pt-4 border-t border-border">
              <h3 className="font-heading text-lg font-bold text-foreground">Appearance Theme</h3>
              <p className="text-xs text-muted-foreground">Choose between soft clinical light mode and dark clinical theme.</p>
              <div className="grid grid-cols-2 gap-3 mt-3">
                <Button
                  variant={theme === 'light' ? 'default' : 'outline'}
                  onClick={() => theme === 'dark' && toggleTheme()}
                  className="font-bold"
                >
                  Light Medical Mode
                </Button>
                <Button
                  variant={theme === 'dark' ? 'default' : 'outline'}
                  onClick={() => theme === 'light' && toggleTheme()}
                  className="font-bold"
                >
                  Dark Clinical Mode
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Add Family Member Modal */}
      <Dialog open={isAddFamilyOpen} onOpenChange={setIsAddFamilyOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Add Family Dependant</DialogTitle>
            <DialogDescription>Register a family member to book appointments on their behalf.</DialogDescription>
          </DialogHeader>

          <form onSubmit={handleAddMember} className="space-y-4 py-2 text-xs">
            <div>
              <label className="font-bold text-foreground block mb-1">Full Name</label>
              <Input
                required
                value={newMemberName}
                onChange={(e) => setNewMemberName(e.target.value)}
                placeholder="e.g. Sarah Johnson"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="font-bold text-foreground block mb-1">Relationship</label>
                <select
                  value={newMemberRel}
                  onChange={(e) => setNewMemberRel(e.target.value as 'Spouse' | 'Child' | 'Parent' | 'Other')}
                  className="w-full h-10 px-3 rounded-xl border border-input bg-card text-foreground"
                >
                  <option value="Spouse">Spouse</option>
                  <option value="Child">Child</option>
                  <option value="Parent">Parent</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div>
                <label className="font-bold text-foreground block mb-1">Age</label>
                <Input
                  type="number"
                  min="0"
                  max="120"
                  value={newMemberAge}
                  onChange={(e) => setNewMemberAge(e.target.value)}
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-border">
              <Button type="button" variant="outline" size="sm" onClick={() => setIsAddFamilyOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" size="sm" className="font-bold">
                Add Dependant
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};
