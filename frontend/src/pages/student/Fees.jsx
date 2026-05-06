import { useAuth } from "@/context/AuthContext";
import { useFees } from "@/features/fees/FeeContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CreditCard, Download, Receipt, AlertCircle, Calendar, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";

export default function Fees() {
  const { user } = useAuth();
  const { getStudentFees, loading } = useFees();
  const [fees, setFees] = useState([]);
  
  useEffect(() => {
    getStudentFees().then(data => setFees(data));
  }, [getStudentFees]);

  const latestFee = fees.length > 0 ? fees[0] : null;
  const status = latestFee?.status || "Pending";
  
  const isPaid = status.toLowerCase() === "paid";
  const isPending = status.toLowerCase() === "pending";
  
  const feeDetails = {
    total: latestFee?.amount || 0,
    paid: isPaid ? (latestFee?.amount || 0) : 0,
    due: isPaid ? 0 : (latestFee?.amount || 0),
    dueDate: latestFee?.month || "N/A",
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Fees Management</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          View your current fee status and payment history.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className={`border-0 shadow-sm md:col-span-2 ${isPaid ? 'bg-success/5 border-success/20' : 'bg-warning/5 border-warning/20'}`}>
          <CardContent className="p-6">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-6">
              <div>
                <h2 className="text-lg font-bold text-foreground flex items-center gap-2">
                  <CreditCard className="h-5 w-5" /> 
                  Current Session Fees
                </h2>
                <p className="text-sm text-muted-foreground mt-1">Academic Year 2024-2025</p>
              </div>
              <Badge variant={isPaid ? "default" : isPending ? "warning" : "destructive"} className={`px-3 py-1 text-sm ${isPending ? 'bg-warning text-warning-foreground' : ''}`}>
                {status}
              </Badge>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 border-t pt-6">
              <div>
                <p className="text-sm font-medium text-muted-foreground mb-1">Total Fees</p>
                <p className="text-xl font-bold text-foreground">₹{feeDetails.total.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground mb-1">Amount Paid</p>
                <p className="text-xl font-bold text-success">₹{feeDetails.paid.toLocaleString()}</p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="text-sm font-medium text-muted-foreground mb-1">Amount Due</p>
                <p className={`text-xl font-bold ${isPaid ? 'text-muted-foreground' : 'text-destructive'}`}>
                  ₹{feeDetails.due.toLocaleString()}
                </p>
              </div>
            </div>

            {!isPaid && (
              <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between bg-background rounded-xl p-4 border shadow-sm">
                <div className="flex items-center gap-3 text-sm font-medium mb-3 sm:mb-0">
                  <Calendar className="h-4 w-4 text-warning" />
                  Due Date: <span className="text-foreground">{feeDetails.dueDate}</span>
                </div>
                <Button className="w-full sm:w-auto">Pay Now</Button>
              </div>
            )}
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="border-0 shadow-sm">
            <CardHeader className="pb-3 border-b">
              <CardTitle className="text-base font-semibold flex items-center gap-2">
                <Receipt className="h-4 w-4" />
                Recent Transactions
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              {loading ? <div className="p-4 text-center"><Loader2 className="animate-spin mx-auto text-muted-foreground h-5 w-5" /></div> :
               fees.length === 0 ? <div className="p-4 text-center text-sm text-muted-foreground">No transactions found.</div> :
               fees.map((fee, idx) => (
              <div key={fee._id} className="p-4 border-b last:border-0 hover:bg-muted/30 transition-colors flex justify-between items-center">
                <div>
                  <p className="text-sm font-medium">Installment {idx + 1}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">Due: {fee.month}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-foreground">₹{(fee.amount || 0).toLocaleString()}</p>
                  {fee.status === 'PAID' && (
                  <Button variant="ghost" size="sm" className="h-6 text-xs px-2 mt-1 -mr-2 text-primary">
                    <Download className="h-3 w-3 mr-1" /> Receipt
                  </Button>
                  )}
                </div>
              </div>
              ))}
            </CardContent>
          </Card>

          <div className="bg-muted/50 rounded-xl p-4 flex gap-3 text-sm text-muted-foreground">
             <AlertCircle className="h-5 w-5 text-muted-foreground shrink-0" />
             <p>If you have made a payment and it's not reflecting here, please contact the admin desk.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
