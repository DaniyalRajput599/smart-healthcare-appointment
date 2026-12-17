import React, { useState, useEffect } from 'react';
import { PageHeader } from '../../../components/common/PageHeader';
import { Card, CardContent } from '../../../components/ui/Card';
import { Button } from '../../../components/ui/Button';
import { Avatar } from '../../../components/ui/Avatar';
import { Input } from '../../../components/ui/Input';
import { EmptyState } from '../../../components/common/EmptyState';
import { LoadingSkeleton } from '../../../components/common/LoadingSkeleton';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '../../../components/ui/Dialog';
import { INITIAL_PRESCRIPTIONS, Prescription } from '../../../mocks/mockData';
import { prescriptionService } from '../services/prescriptionService';
import { FileText, Download, Eye, Search, Stethoscope, Calendar, Pill } from 'lucide-react';

export const PrescriptionsPage: React.FC = () => {
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedRx, setSelectedRx] = useState<Prescription | null>(null);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  useEffect(() => {
    const fetch = async () => {
      setIsLoading(true);
      try {
        const data = await prescriptionService.getPrescriptions();
        setPrescriptions(data);
      } finally {
        setIsLoading(false);
      }
    };
    fetch();
  }, []);

  const handleDownload = (rx: Prescription, e: React.MouseEvent) => {
    e.stopPropagation();
    setDownloadingId(rx.id);
    setTimeout(() => {
      setDownloadingId(null);
      alert(`Prescription for ${rx.diagnosis} downloaded as PDF.`);
    }, 600);
  };

  const filtered = prescriptions.filter(
    (p) =>
      p.diagnosis.toLowerCase().includes(search.toLowerCase()) ||
      p.doctorName.toLowerCase().includes(search.toLowerCase()) ||
      p.medicines.some((m) => m.name.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="space-y-6 pb-12">
      <PageHeader
        title="Medical Prescriptions"
        description="Access and download your digital prescriptions, dosage schedules, and physician advice."
        badge={{ label: `${prescriptions.length} Records`, variant: 'teal' }}
      />

      <Input
        type="search"
        placeholder="Search prescriptions by diagnosis, medication name, or physician..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        leftIcon={<Search className="h-4 w-4" />}
        className="h-10 bg-card"
      />

      {isLoading ? (
        <LoadingSkeleton type="card" count={3} />
      ) : filtered.length === 0 ? (
        <EmptyState
          title="No prescriptions found"
          description={
            search ? 'No prescriptions match your keyword query.' : 'You have no prescriptions on record.'
          }
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((rx) => (
            <Card
              key={rx.id}
              onClick={() => setSelectedRx(rx)}
              className="cursor-pointer border-border hover:border-primary/50 transition-all duration-200 hover:shadow-card-hover group"
            >
              <CardContent className="p-5 space-y-4">
                <div className="flex items-start justify-between gap-3 pb-3 border-b border-border/70">
                  <div className="flex items-center gap-3">
                    <Avatar
                      src={rx.doctorAvatarUrl}
                      alt={rx.doctorName}
                      fallbackText={rx.doctorName}
                      size="md"
                    />
                    <div>
                      <h4 className="font-bold text-sm text-foreground group-hover:text-primary transition-colors">
                        {rx.doctorName}
                      </h4>
                      <p className="text-xs text-primary font-medium">{rx.specialty}</p>
                    </div>
                  </div>
                  <span className="text-[11px] font-mono font-bold text-muted-foreground bg-muted px-2 py-0.5 rounded-md">
                    {rx.date}
                  </span>
                </div>

                <div className="space-y-2">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-muted-foreground block">
                    Diagnosis
                  </span>
                  <h3 className="font-heading text-base font-bold text-foreground">
                    {rx.diagnosis}
                  </h3>
                </div>

                <div className="space-y-1.5 pt-1">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-muted-foreground block">
                    Prescribed Medicines ({rx.medicines.length})
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {rx.medicines.map((med, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-muted/60 border border-border text-xs font-semibold text-foreground"
                      >
                        <Pill className="h-3 w-3 text-primary" />
                        <span>{med.name}</span>
                        <span className="text-muted-foreground font-normal">({med.dosage})</span>
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-border">
                  <span className="text-xs text-muted-foreground">Click card for dosage chart</span>
                  <div className="flex items-center gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={(e) => handleDownload(rx, e)}
                      disabled={downloadingId === rx.id}
                      className="gap-1.5 text-xs h-8"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>PDF</span>
                    </Button>
                    <Button size="sm" variant="tealSubtle" className="gap-1.5 text-xs h-8">
                      <Eye className="h-3.5 w-3.5" />
                      <span>View</span>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Prescription Detail Modal */}
      <Dialog open={!!selectedRx} onOpenChange={(open) => !open && setSelectedRx(null)}>
        {selectedRx && (
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-primary/10 text-primary text-xs font-semibold w-fit mb-1">
                Prescription #{selectedRx.id.toUpperCase()}
              </div>
              <DialogTitle className="text-xl font-bold">{selectedRx.diagnosis}</DialogTitle>
              <DialogDescription>
                Prescribed by {selectedRx.doctorName} &bull; {selectedRx.specialty} &bull; {selectedRx.date}
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4 py-2">
              <h5 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Itemized Medication Schedule
              </h5>
              <div className="space-y-2.5 max-h-60 overflow-y-auto pe-1">
                {selectedRx.medicines.map((med, i) => (
                  <div key={i} className="p-3.5 rounded-xl border border-border bg-muted/30 space-y-1 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-sm text-foreground">{med.name}</span>
                      <span className="font-bold px-2 py-0.5 rounded bg-primary/15 text-primary">
                        {med.dosage}
                      </span>
                    </div>
                    <p className="text-muted-foreground">
                      Frequency: <strong className="text-foreground">{med.frequency}</strong> &bull; Duration:{' '}
                      <strong className="text-foreground">{med.duration}</strong>
                    </p>
                    <p className="text-muted-foreground italic">
                      Special Directions: {med.instructions}
                    </p>
                  </div>
                ))}
              </div>

              <div className="p-3.5 rounded-xl bg-card border border-border space-y-1 text-xs">
                <span className="font-bold text-foreground">Physician Lifestyle Advice:</span>
                <p className="text-muted-foreground leading-relaxed">{selectedRx.advice}</p>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-border">
              <Button variant="outline" size="sm" onClick={() => setSelectedRx(null)}>
                Close
              </Button>
              <Button
                size="sm"
                className="gap-2 font-semibold"
                onClick={(e) => handleDownload(selectedRx, e as unknown as React.MouseEvent)}
              >
                <Download className="h-4 w-4" />
                Download PDF
              </Button>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </div>
  );
};
