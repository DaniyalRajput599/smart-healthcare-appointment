import React, { useState, useMemo } from 'react';
import { PageHeader } from '../../../components/common/PageHeader';
import { DoctorCard } from '../../../components/common/DoctorCard';
import { EmptyState } from '../../../components/common/EmptyState';
import { LoadingSkeleton } from '../../../components/common/LoadingSkeleton';
import { Input } from '../../../components/ui/Input';
import { Button } from '../../../components/ui/Button';
import { INITIAL_DOCTORS } from '../../../mocks/mockData';
import {
  Search,
  Filter,
  LayoutGrid,
  List,
  RotateCcw,
  Star,
  SlidersHorizontal,
} from 'lucide-react';

export const FindDoctorsPage: React.FC = () => {
  const [search, setSearch] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('all');
  const [selectedAvailability, setSelectedAvailability] = useState('all');
  const [selectedGender, setSelectedGender] = useState<'all' | 'male' | 'female'>('all');
  const [minRating, setMinRating] = useState<number>(0);
  const [maxFee, setMaxFee] = useState<number>(200);
  const [layout, setLayout] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);

  const specialties = useMemo(() => {
    const list = Array.from(new Set(INITIAL_DOCTORS.map((d) => d.specialty)));
    return ['all', ...list];
  }, []);

  const filteredDoctors = useMemo(() => {
    return INITIAL_DOCTORS.filter((doc) => {
      const matchesSearch =
        !search ||
        doc.name.toLowerCase().includes(search.toLowerCase()) ||
        doc.specialty.toLowerCase().includes(search.toLowerCase()) ||
        doc.clinicName.toLowerCase().includes(search.toLowerCase());

      const matchesSpecialty =
        selectedSpecialty === 'all' || doc.specialty.toLowerCase() === selectedSpecialty.toLowerCase();

      const matchesGender = selectedGender === 'all' || doc.gender === selectedGender;

      const matchesRating = doc.rating >= minRating;
      const matchesFee = doc.consultationFee <= maxFee;

      let matchesAvailability = true;
      if (selectedAvailability === 'today') {
        matchesAvailability = doc.nextAvailableSlot.toLowerCase().includes('today');
      } else if (selectedAvailability === 'tomorrow') {
        matchesAvailability = doc.nextAvailableSlot.toLowerCase().includes('tomorrow');
      }

      return (
        matchesSearch &&
        matchesSpecialty &&
        matchesGender &&
        matchesRating &&
        matchesFee &&
        matchesAvailability
      );
    });
  }, [search, selectedSpecialty, selectedGender, minRating, maxFee, selectedAvailability]);

  const resetFilters = () => {
    setSearch('');
    setSelectedSpecialty('all');
    setSelectedAvailability('all');
    setSelectedGender('all');
    setMinRating(0);
    setMaxFee(200);
  };

  return (
    <div className="space-y-6 pb-8">
      {/* Header */}
      <PageHeader
        title="Find Qualified Doctors"
        description="Search specialist physicians, review credentials, check real-time availability, and schedule visits."
        badge={{ label: `${filteredDoctors.length} Available`, variant: 'teal' }}
        actions={
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowFilters(!showFilters)}
              className="gap-1.5 md:hidden"
            >
              <SlidersHorizontal className="h-4 w-4" />
              <span>Filters</span>
            </Button>
            <div className="hidden sm:flex items-center p-1 rounded-xl border border-border bg-card">
              <button
                onClick={() => setLayout('grid')}
                className={`p-1.5 rounded-lg transition-colors ${
                  layout === 'grid' ? 'bg-primary text-white' : 'text-muted-foreground hover:text-foreground'
                }`}
                title="Grid View"
              >
                <LayoutGrid className="h-4 w-4" />
              </button>
              <button
                onClick={() => setLayout('list')}
                className={`p-1.5 rounded-lg transition-colors ${
                  layout === 'list' ? 'bg-primary text-white' : 'text-muted-foreground hover:text-foreground'
                }`}
                title="List View"
              >
                <List className="h-4 w-4" />
              </button>
            </div>
          </div>
        }
      />

      {/* Search & Specialty Pills */}
      <div className="space-y-3">
        <Input
          type="search"
          placeholder="Search doctors by name, specialty (e.g. Cardiology), or clinic pavilion..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          leftIcon={<Search className="h-4 w-4" />}
          className="h-11 bg-card shadow-sm"
        />

        {/* Specialty Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          {specialties.map((spec) => (
            <button
              key={spec}
              onClick={() => setSelectedSpecialty(spec)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap capitalize transition-all select-none ${
                selectedSpecialty === spec
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'bg-card border border-border text-muted-foreground hover:border-primary/40 hover:text-foreground'
              }`}
            >
              {spec === 'all' ? 'All Specialties' : spec}
            </button>
          ))}
        </div>
      </div>

      {/* Advanced Filter Bar (collapsible or desktop row) */}
      <div
        className={`p-4 rounded-2xl border border-border bg-card shadow-sm space-y-4 ${
          showFilters ? 'block' : 'hidden md:block'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-4 text-xs font-medium">
          {/* Availability */}
          <div className="flex items-center gap-2">
            <span className="text-muted-foreground font-semibold">Availability:</span>
            {(['all', 'today', 'tomorrow'] as const).map((avail) => (
              <button
                key={avail}
                onClick={() => setSelectedAvailability(avail)}
                className={`px-2.5 py-1 rounded-lg border text-xs capitalize ${
                  selectedAvailability === avail
                    ? 'bg-primary/10 border-primary text-primary font-bold'
                    : 'border-border bg-muted/40 text-muted-foreground'
                }`}
              >
                {avail}
              </button>
            ))}
          </div>

          {/* Gender */}
          <div className="flex items-center gap-2">
            <span className="text-muted-foreground font-semibold">Gender:</span>
            {(['all', 'female', 'male'] as const).map((g) => (
              <button
                key={g}
                onClick={() => setSelectedGender(g)}
                className={`px-2.5 py-1 rounded-lg border text-xs capitalize ${
                  selectedGender === g
                    ? 'bg-primary/10 border-primary text-primary font-bold'
                    : 'border-border bg-muted/40 text-muted-foreground'
                }`}
              >
                {g}
              </button>
            ))}
          </div>

          {/* Min Rating */}
          <div className="flex items-center gap-2">
            <span className="text-muted-foreground font-semibold">Rating:</span>
            {[0, 4.5, 4.8].map((r) => (
              <button
                key={r}
                onClick={() => setMinRating(r)}
                className={`px-2.5 py-1 rounded-lg border text-xs flex items-center gap-1 ${
                  minRating === r
                    ? 'bg-primary/10 border-primary text-primary font-bold'
                    : 'border-border bg-muted/40 text-muted-foreground'
                }`}
              >
                {r === 0 ? 'Any' : `${r}+ ★`}
              </button>
            ))}
          </div>

          {/* Max Fee Slider */}
          <div className="flex items-center gap-2">
            <span className="text-muted-foreground font-semibold">Max Fee:</span>
            <span className="font-bold text-foreground font-heading">${maxFee}</span>
            <input
              type="range"
              min="80"
              max="200"
              step="10"
              value={maxFee}
              onChange={(e) => setMaxFee(Number(e.target.value))}
              className="accent-primary h-1.5 w-24 cursor-pointer"
            />
          </div>

          <Button
            variant="ghost"
            size="sm"
            onClick={resetFilters}
            className="text-xs text-muted-foreground hover:text-foreground gap-1 ms-auto"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </Button>
        </div>
      </div>

      {/* Doctor Cards Listing */}
      {filteredDoctors.length === 0 ? (
        <EmptyState
          title="No doctors match your criteria"
          description="Try relaxing your filters, searching for another specialty, or resetting search keywords."
          action={{
            label: 'Clear All Filters',
            onClick: resetFilters,
          }}
        />
      ) : (
        <div
          className={
            layout === 'grid'
              ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4'
              : 'space-y-3'
          }
        >
          {filteredDoctors.map((doctor) => (
            <DoctorCard key={doctor.id} doctor={doctor} layout={layout} />
          ))}
        </div>
      )}
    </div>
  );
};
