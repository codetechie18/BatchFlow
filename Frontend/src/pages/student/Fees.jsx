import { useAuth } from "@/context/AuthContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CreditCard, Download, Receipt, AlertCircle, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Fees() {
  const { user } = useAuth();
  
  const status = user?.feesStatus || "Pending";
  
  const isPaid = status.toLowerCase() === "paid";
  const isPending = status.toLowerCase() === "pending";
  
  // Dummy fee details for demonstration
  const feeDetails = {
    total: 45000,
    paid: isPaid ? 45000 : 15000,
    due: isPaid ? 0 : 30000,
    dueDate: "2024-05-15",
    receiptId: "REC-2526-0042"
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
              <div className="p-4 border-b last:border-0 hover:bg-muted/30 transition-colors flex justify-between items-center">
                <div>
                  <p className="text-sm font-medium">Installment 1</p>
                  <p className="text-xs text-muted-foreground mt-0.5">Paid on 10 Aug 2024</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-foreground">₹15,000</p>
                  <Button variant="ghost" size="sm" className="h-6 text-xs px-2 mt-1 -mr-2 text-primary">
                    <Download className="h-3 w-3 mr-1" /> Receipt
                  </Button>
                </div>
              </div>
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
