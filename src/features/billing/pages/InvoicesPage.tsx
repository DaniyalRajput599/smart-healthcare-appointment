import React, { useState, useEffect } from 'react';
import { PageHeader } from '../../../components/common/PageHeader';
import { StatCard } from '../../../components/common/StatCard';
import { Card, CardContent } from '../../../components/ui/Card';
import { Button } from '../../../components/ui/Button';
import { Badge } from '../../../components/ui/Badge';
import { EmptyState } from '../../../components/common/EmptyState';
import { LoadingSkeleton } from '../../../components/common/LoadingSkeleton';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '../../../components/ui/Dialog';
import { Invoice } from '../../../mocks/mockData';
import { billingService } from '../services/billingService';
import { Receipt, CreditCard, CheckCircle2, Clock, Download, DollarSign, ShieldCheck } from 'lucide-react';
import confetti from 'canvas-confetti';

export const InvoicesPage: React.FC = () => {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
  const [isPaying, setIsPaying] = useState(false);

  const fetchInvoices = async () => {
    setIsLoading(true);
    try {
      const data = await billingService.getInvoices();
      setInvoices(data);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchInvoices();
  }, []);

  const totalBilled = invoices.reduce((sum, inv) => sum + inv.amount, 0);
  const totalPaid = invoices.filter((inv) => inv.status === 'paid').reduce((sum, inv) => sum + inv.amount, 0);
  const pendingAmount = invoices.filter((inv) => inv.status !== 'paid').reduce((sum, inv) => sum + inv.amount, 0);

  const handlePay = async (invoice: Invoice) => {
    setIsPaying(true);
    try {
      await billingService.payInvoice(invoice.id);
      await fetchInvoices();
      setSelectedInvoice(null);
      try {
        confetti({ particleCount: 80, spread: 60, origin: { y: 0.6 } });
      } catch {}
      alert(`Invoice ${invoice.invoiceNumber} paid successfully! Receipt generated.`);
    } finally {
      setIsPaying(false);
    }
  };

  const handleDownloadReceipt = (invoice: Invoice, e: React.MouseEvent) => {
    e.stopPropagation();
    alert(`Receipt for ${invoice.invoiceNumber} downloaded.`);
  };

  return (
    <div className="space-y-6 pb-12">
      <PageHeader
        title="Billing & Invoices"
        description="Review consultation charges, download official tax receipts, and pay outstanding copays."
        badge={{ label: `${invoices.length} Invoices`, variant: 'teal' }}
      />

      {/* Summary KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard
          title="Total Invoiced"
          value={`$${totalBilled}.00`}
          subtitle="All consultations"
          icon={Receipt}
          accent="navy"
        />
        <StatCard
          title="Total Paid"
          value={`$${totalPaid}.00`}
          subtitle="Cleared balance"
          icon={CheckCircle2}
          accent="emerald"
        />
        <StatCard
          title="Outstanding Balance"
          value={`$${pendingAmount}.00`}
          subtitle={pendingAmount > 0 ? 'Pending payment' : 'Zero balance'}
          icon={Clock}
          accent={pendingAmount > 0 ? 'crimson' : 'teal'}
        />
      </div>

      {/* Invoices List */}
      <Card className="shadow-card">
        <CardContent className="p-5 sm:p-6 space-y-4">
          <h3 className="font-heading text-lg font-bold text-foreground">
            Transaction History
          </h3>

          {isLoading ? (
            <LoadingSkeleton type="table" count={1} />
          ) : invoices.length === 0 ? (
            <EmptyState
              title="No invoices found"
              description="You have no medical billing invoices on record."
            />
          ) : (
            <div className="divide-y divide-border/60">
              {invoices.map((inv) => {
                const isPaid = inv.status === 'paid';

                return (
                  <div
                    key={inv.id}
                    onClick={() => setSelectedInvoice(inv)}
                    className="py-4 first:pt-1 last:pb-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer hover:bg-muted/30 px-3 -mx-3 rounded-xl transition-colors group"
                  >
                    <div className="flex items-start gap-3.5">
                      <div className="p-2.5 rounded-xl bg-primary/10 text-primary shrink-0 mt-0.5">
                        <Receipt className="h-5 w-5" />
                      </div>
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-2">
                          <span className="font-mono font-bold text-sm text-foreground group-hover:text-primary transition-colors">
                            {inv.invoiceNumber}
                          </span>
                          {isPaid ? (
                            <Badge variant="emerald">Paid</Badge>
                          ) : (
                            <Badge variant="amber">Pending Copay</Badge>
                          )}
                        </div>
                        <p className="text-xs text-muted-foreground">
                          {inv.doctorName} &bull; Date: {inv.date}
                        </p>
                        {inv.paymentMethod && (
                          <p className="text-[11px] text-muted-foreground">
                            Paid via: {inv.paymentMethod}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-3 pt-2 sm:pt-0 border-t sm:border-t-0 border-border">
                      <span className="font-heading text-lg font-extrabold text-foreground">
                        ${inv.amount}.00
                      </span>
                      <div className="flex items-center gap-2">
                        {isPaid ? (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={(e) => handleDownloadReceipt(inv, e)}
                            className="gap-1.5 text-xs h-8"
                          >
                            <Download className="h-3.5 w-3.5" />
                            <span>Receipt</span>
                          </Button>
                        ) : (
                          <Button
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              handlePay(inv);
                            }}
                            className="gap-1.5 text-xs h-8 shadow-sm font-semibold"
                          >
                            <CreditCard className="h-3.5 w-3.5" />
                            <span>Pay Now</span>
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Invoice Detail Modal */}
      <Dialog open={!!selectedInvoice} onOpenChange={(open) => !open && setSelectedInvoice(null)}>
        {selectedInvoice && (
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Invoice Details</DialogTitle>
              <DialogDescription>
                {selectedInvoice.invoiceNumber} &bull; {selectedInvoice.date}
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4 py-2 text-xs">
              <div className="flex items-center justify-between p-3 rounded-xl bg-muted/40 border border-border">
                <div>
                  <span className="text-[10px] text-muted-foreground uppercase block font-semibold">Doctor</span>
                  <span className="font-bold text-foreground text-sm">{selectedInvoice.doctorName}</span>
                </div>
                <div className="text-end">
                  <span className="text-[10px] text-muted-foreground uppercase block font-semibold">Status</span>
                  <span className="capitalize font-bold text-primary">{selectedInvoice.status}</span>
                </div>
              </div>

              <div className="space-y-2">
                <span className="font-bold text-foreground uppercase tracking-wider text-[10px] text-muted-foreground">
                  Itemized Charges
                </span>
                <div className="divide-y divide-border/60 border border-border rounded-xl overflow-hidden bg-card">
                  {selectedInvoice.items.map((item, idx) => (
                    <div key={idx} className="p-3 flex items-center justify-between">
                      <span className="text-foreground">{item.description}</span>
                      <span className="font-bold text-foreground">${item.amount}.00</span>
                    </div>
                  ))}
                  <div className="p-3 bg-muted/40 flex items-center justify-between font-bold text-sm">
                    <span>Total Amount</span>
                    <span className="text-primary font-heading font-extrabold">${selectedInvoice.amount}.00</span>
                  </div>
                </div>
              </div>

              {selectedInvoice.status === 'paid' && (
                <div className="flex items-center gap-2 p-3 rounded-xl bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
                  <ShieldCheck className="h-4 w-4 shrink-0" />
                  <span>Payment verified on file via {selectedInvoice.paymentMethod || 'Card'}</span>
                </div>
              )}
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-border">
              <Button variant="outline" size="sm" onClick={() => setSelectedInvoice(null)}>
                Close
              </Button>
              {selectedInvoice.status !== 'paid' ? (
                <Button
                  size="sm"
                  onClick={() => handlePay(selectedInvoice)}
                  isLoading={isPaying}
                  className="gap-2 font-semibold"
                >
                  <CreditCard className="h-4 w-4" />
                  Pay ${selectedInvoice.amount}.00
                </Button>
              ) : (
                <Button
                  size="sm"
                  variant="outline"
                  onClick={(e) => handleDownloadReceipt(selectedInvoice, e)}
                  className="gap-2"
                >
                  <Download className="h-4 w-4" />
                  Download Receipt
                </Button>
              )}
            </div>
          </DialogContent>
        )}
      </Dialog>
    </div>
  );
};
