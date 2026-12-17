import React, { useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { INITIAL_DOCTORS } from '../../../mocks/mockData';
import { Card, CardContent } from '../../../components/ui/Card';
import { Button } from '../../../components/ui/Button';
import { Avatar } from '../../../components/ui/Avatar';
import { EmptyState } from '../../../components/common/EmptyState';
import {
  Star,
  MapPin,
  Calendar,
  Clock,
  ShieldCheck,
  GraduationCap,
  Award,
  ArrowLeft,
  ArrowRight,
  ThumbsUp,
  MessageSquare,
} from 'lucide-react';

export const DoctorProfilePage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const doctor = useMemo(() => {
    return INITIAL_DOCTORS.find((d) => d.id === id) || INITIAL_DOCTORS[0];
  }, [id]);

  if (!doctor) {
    return (
      <EmptyState
        title="Doctor not found"
        description="The practitioner profile you are seeking could not be located."
        action={{ label: 'Back to Directory', onClick: () => navigate('/patient/doctors') }}
      />
    );
  }

  const mockReviews = [
    {
      id: 'rev-1',
      author: 'David M.',
      date: '2 weeks ago',
      rating: 5,
      comment:
        'Dr. Johnson was very empathetic and explained my ECG results thoroughly. She took the time to answer all my questions without rushing.',
    },
    {
      id: 'rev-2',
      author: 'Sophia K.',
      date: '1 month ago',
      rating: 5,
      comment:
        'The clinic queue moved very smoothly and the consultation was top-notch. Highly recommend for any cardiovascular concerns.',
    },
    {
      id: 'rev-3',
      author: 'Hassan R.',
      date: '2 months ago',
      rating: 4.8,
      comment:
        'Very professional doctor, accurate diagnosis, and clear medication instructions. Great bedside manner.',
    },
  ];

  return (
    <div className="space-y-6 pb-12">
      {/* Back button */}
      <button
        onClick={() => navigate('/patient/doctors')}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Doctors Directory</span>
      </button>

      {/* Hero Profile Header */}
      <Card className="border-border shadow-card overflow-hidden">
        <div className="h-28 bg-gradient-to-r from-primary/20 via-primary/10 to-teal-500/10" />
        <CardContent className="px-6 pb-6 pt-0 relative">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 -mt-12 sm:-mt-14 mb-4">
            <div className="flex flex-col sm:flex-row items-center sm:items-end gap-4 text-center sm:text-start">
              <Avatar
                src={doctor.avatarUrl}
                alt={doctor.name}
                fallbackText={doctor.name}
                size="xl"
                status="online"
                className="border-4 border-card ring-2 ring-primary/20"
              />
              <div className="space-y-1">
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                  <h1 className="font-heading text-2xl sm:text-3xl font-extrabold text-foreground">
                    {doctor.name}
                  </h1>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Verified Clinician
                  </span>
                </div>
                <p className="text-sm font-semibold text-primary">{doctor.title}</p>
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1 font-bold text-amber-500">
                    <Star className="h-3.5 w-3.5 fill-amber-500" />
                    {doctor.rating} ({doctor.reviewCount} verified reviews)
                  </span>
                  <span>&bull;</span>
                  <span>{doctor.experienceYears} Years Practice</span>
                  <span>&bull;</span>
                  <span className="flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-primary" />
                    {doctor.clinicName}
                  </span>
                </div>
              </div>
            </div>

            <Button
              onClick={() => navigate(`/patient/book/${doctor.id}`)}
              className="gap-2 shadow-sm shrink-0 font-semibold"
            >
              <span>Book Appointment</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Main Grid: Details + Sticky Booking Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Col (8 cols) */}
        <div className="lg:col-span-8 space-y-6">
          {/* About / Bio */}
          <Card className="shadow-card">
            <CardContent className="p-6 space-y-3">
              <h3 className="font-heading text-lg font-bold text-foreground">
                About Practitioner
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {doctor.bio}
              </p>
            </CardContent>
          </Card>

          {/* Credentials & Education */}
          <Card className="shadow-card">
            <CardContent className="p-6 space-y-4">
              <h3 className="font-heading text-lg font-bold text-foreground">
                Credentials & Qualifications
              </h3>
              <div className="space-y-3">
                {doctor.qualifications.map((q, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-sm">
                    <div className="p-2 rounded-xl bg-primary/10 text-primary shrink-0 mt-0.5">
                      <GraduationCap className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">{q}</p>
                      <p className="text-xs text-muted-foreground">Certified Medical Council Accreditation</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Patient Reviews */}
          <Card className="shadow-card">
            <CardContent className="p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-heading text-lg font-bold text-foreground">
                    Patient Reviews
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    Verified feedback from completed consultations
                  </p>
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 font-bold text-sm">
                  <Star className="h-4 w-4 fill-amber-500" />
                  <span>{doctor.rating} / 5.0</span>
                </div>
              </div>

              <div className="space-y-3 pt-2">
                {mockReviews.map((rev) => (
                  <div
                    key={rev.id}
                    className="p-4 rounded-xl border border-border bg-muted/20 space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-xs text-foreground">{rev.author}</span>
                      <span className="text-[11px] text-muted-foreground">{rev.date}</span>
                    </div>
                    <div className="flex items-center gap-1 text-amber-500">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="h-3 w-3 fill-amber-500" />
                      ))}
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {rev.comment}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Col: Sticky Booking summary (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          <Card className="sticky top-20 shadow-card border-primary/30">
            <CardContent className="p-6 space-y-5">
              <div>
                <span className="text-[10px] uppercase font-bold tracking-wider text-muted-foreground block">
                  Consultation Fee
                </span>
                <div className="flex items-baseline gap-1 mt-1">
                  <span className="font-heading text-3xl font-black text-foreground">
                    ${doctor.consultationFee}
                  </span>
                  <span className="text-xs text-muted-foreground">/ session</span>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-primary/10 border border-primary/20 space-y-1">
                <div className="flex items-center gap-2 text-primary text-xs font-bold">
                  <Clock className="h-4 w-4" />
                  <span>Earliest Available Slot</span>
                </div>
                <p className="text-xs font-semibold text-foreground ps-6">
                  {doctor.nextAvailableSlot}
                </p>
              </div>

              <div className="space-y-2 text-xs">
                <span className="font-bold text-foreground uppercase tracking-wider block text-[10px] text-muted-foreground">
                  Consultation Details
                </span>
                <div className="flex items-center justify-between py-1.5 border-b border-border/70">
                  <span className="text-muted-foreground">Clinic Room:</span>
                  <span className="font-semibold text-foreground">{doctor.roomNumber}</span>
                </div>
                <div className="flex items-center justify-between py-1.5 border-b border-border/70">
                  <span className="text-muted-foreground">Consultation Type:</span>
                  <span className="font-semibold text-foreground">In-Clinic or Virtual</span>
                </div>
                <div className="flex items-center justify-between py-1.5 border-b border-border/70">
                  <span className="text-muted-foreground">Available Days:</span>
                  <span className="font-semibold text-foreground">{doctor.availableDays.join(', ')}</span>
                </div>
              </div>

              <Button
                onClick={() => navigate(`/patient/book/${doctor.id}`)}
                className="w-full gap-2 shadow-sm font-semibold h-11"
              >
                <span>Proceed to Book Slot</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};
