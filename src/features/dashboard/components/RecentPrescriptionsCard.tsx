import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent } from '../../../components/ui/Card';
import { Button } from '../../../components/ui/Button';
import { INITIAL_PRESCRIPTIONS, Prescription } from '../../../mocks/mockData';
import { FileText, Download, Eye, ChevronRight } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '../../../components/ui/Dialog';

export const RecentPrescriptionsCard: React.FC = () => {
  const navigate = useNavigate();
  const [selectedRx, setSelectedRx] = useState<Prescription | null>(null);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  const handleDownload = (rx: Prescription, e: React.MouseEvent) => {
    e.stopPropagation();
    setDownloadingId(rx.id);
    setTimeout(() => {
      setDownloadingId(null);
      alert(`Prescription for ${rx.diagnosis} downloaded as PDF.`);
    }, 600);
  };

  return (
    <>
      <Card className="shadow-card">
        <CardContent className="p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                Digital Prescriptions
              </div>
              <h3 className="font-heading text-lg font-bold text-foreground">
                Recent Medications
              </h3>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate('/patient/prescriptions')}
              className="text-primary hover:bg-primary/10 gap-1 text-xs"
            >
              <span>View All</span>
              <ChevronRight className="h-3.5 w-3.5" />
            </Button>
          </div>

          <div className="space-y-3">
            {INITIAL_PRESCRIPTIONS.slice(0, 2).map((rx) => (
              <div
                key={rx.id}
                onClick={() => setSelectedRx(rx)}
                className="cursor-pointer group flex items-start justify-between gap-3 p-3.5 rounded-2xl border border-border bg-muted/30 hover:border-primary/40 hover:bg-primary/5 transition-all"
              >
                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-xl bg-primary/10 text-primary group-hover:scale-105 transition-transform">
                    <FileText className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-foreground group-hover:text-primary transition-colors">
                      {rx.diagnosis}
                    </h4>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Prescribed by {rx.doctorName} &bull; {rx.date}
                    </p>
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {rx.medicines.slice(0, 2).map((med) => (
                        <span
                          key={med.name}
                          className="px-2 py-0.5 rounded-md bg-card border border-border text-[11px] font-medium text-foreground"
                        >
                          {med.name} ({med.dosage})
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={(e) => handleDownload(rx, e)}
                    disabled={downloadingId === rx.id}
                    title="Download Prescription PDF"
                    className="h-8 w-8 text-muted-foreground hover:text-foreground"
                  >
                    <Download className="h-4 w-4" />
                  </Button>
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => setSelectedRx(rx)}
                    title="View details"
                    className="h-8 w-8 text-muted-foreground hover:text-foreground"
                  >
                    <Eye className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Prescription Detail Dialog */}
      <Dialog open={!!selectedRx} onOpenChange={(open) => !open && setSelectedRx(null)}>
        {selectedRx && (
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-primary/10 text-primary text-xs font-semibold w-fit mb-1">
                Prescription #{selectedRx.id.toUpperCase()}
              </div>
              <DialogTitle className="text-xl font-bold">{selectedRx.diagnosis}</DialogTitle>
              <DialogDescription>
                Dr. {selectedRx.doctorName} &bull; {selectedRx.specialty} &bull; Date: {selectedRx.date}
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4 py-2">
              <h5 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Prescribed Medications
              </h5>
              <div className="space-y-2.5 max-h-56 overflow-y-auto pe-1">
                {selectedRx.medicines.map((med, i) => (
                  <div key={i} className="p-3 rounded-xl border border-border bg-muted/40 space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-sm text-foreground">{med.name}</span>
                      <span className="text-xs font-semibold px-2 py-0.5 rounded bg-primary/10 text-primary">
                        {med.dosage}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Frequency: <strong className="text-foreground">{med.frequency}</strong> for {med.duration}
                    </p>
                    <p className="text-xs text-muted-foreground italic">
                      Instructions: {med.instructions}
                    </p>
                  </div>
                ))}
              </div>

              <div className="p-3 rounded-xl bg-card border border-border space-y-1 text-xs">
                <span className="font-bold text-foreground">Doctor's Advice:</span>
                <p className="text-muted-foreground">{selectedRx.advice}</p>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-border">
              <Button variant="outline" size="sm" onClick={() => setSelectedRx(null)}>
                Close
              </Button>
              <Button
                size="sm"
                className="gap-2"
                onClick={(e) => handleDownload(selectedRx, e as unknown as React.MouseEvent)}
              >
                <Download className="h-4 w-4" />
                Download PDF
              </Button>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </>
  );
};
