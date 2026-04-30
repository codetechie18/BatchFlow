import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import toast from "react-hot-toast";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DollarSign,
  TrendingUp,
  Clock,
  AlertCircle,
  Download,
} from "lucide-react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

const feeBreakdown = [
  { name: "Paid", value: 184500, color: "hsl(142,71%,45%)" },
  { name: "Pending", value: 23400, color: "hsl(38,92%,50%)" },
  { name: "Overdue", value: 12600, color: "hsl(0,84%,60%)" },
];

const monthlyRevenue = [
  { month: "Jan", amount: 32000 },
  { month: "Feb", amount: 28000 },
  { month: "Mar", amount: 35000 },
  { month: "Apr", amount: 30000 },
  { month: "May", amount: 33000 },
  { month: "Jun", amount: 26500 },
];

const feeRecords = [
  {
    id: "STU-001",
    name: "Emma Wilson",
    course: "Computer Science",
    totalFee: 8500,
    paid: 8500,
    balance: 0,
    status: "Paid",
    dueDate: "2025-09-01",
  },
  {
    id: "STU-002",
    name: "James Chen",
    course: "Engineering",
    totalFee: 9200,
    paid: 9200,
    balance: 0,
    status: "Paid",
    dueDate: "2025-09-01",
  },
  {
    id: "STU-003",
    name: "Sarah Miller",
    course: "Arts",
    totalFee: 7800,
    paid: 5200,
    balance: 2600,
    status: "Pending",
    dueDate: "2025-12-01",
  },
  {
    id: "STU-004",
    name: "Michael Brown",
    course: "Commerce",
    totalFee: 8000,
    paid: 8000,
    balance: 0,
    status: "Paid",
    dueDate: "2025-09-01",
  },
  {
    id: "STU-005",
    name: "Olivia Davis",
    course: "Medical",
    totalFee: 12000,
    paid: 6000,
    balance: 6000,
    status: "Overdue",
    dueDate: "2025-10-15",
  },
  {
    id: "STU-008",
    name: "Noah Garcia",
    course: "Computer Science",
    totalFee: 8500,
    paid: 4250,
    balance: 4250,
    status: "Pending",
    dueDate: "2025-12-15",
  },
  {
    id: "STU-010",
    name: "Ethan White",
    course: "Commerce",
    totalFee: 8000,
    paid: 4000,
    balance: 4000,
    status: "Overdue",
    dueDate: "2025-11-01",
  },
];

const Fees = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Fees</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Monitor fee collections, pending payments, and revenue.
          </p>
        </div>
        <Button variant="outline" className="self-start gap-1.5" onClick={() => toast.success("Fee report exported!")}>
          <Download className="h-4 w-4" />
          Export Report
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            title: "Total Revenue",
            value: "$220,500",
            icon: DollarSign,
            color: "bg-primary/10 text-primary",
          },
          {
            title: "Collected",
            value: "₹184,500",
            icon: TrendingUp,
            color: "bg-success/10 text-success",
          },
          {
            title: "Pending",
            value: "₹23,400",
            icon: Clock,
            color: "bg-warning/10 text-warning",
          },
          {
            title: "Overdue",
            value: "$12,600",
            icon: AlertCircle,
            color: "bg-destructive/10 text-destructive",
          },
        ].map((m) => (
          <Card key={m.title} className="border-0 shadow-sm">
            <CardContent className="flex items-center gap-3 p-4">
              <div className={`rounded-xl p-2.5 ${m.color}`}>
                <m.icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">{m.title}</p>
                <p className="text-xl font-bold text-foreground">{m.value}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card className="border-0 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold">
              Fee Collection Breakdown
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Pie
                  data={feeBreakdown}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={95}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {feeBreakdown.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `$${value.toLocaleString()}`} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold">
              Monthly Revenue
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={monthlyRevenue}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="hsl(220,13%,91%)"
                />
                <XAxis
                  dataKey="month"
                  tick={{ fontSize: 12 }}
                  stroke="hsl(220,9%,46%)"
                />
                <YAxis
                  tick={{ fontSize: 12 }}
                  stroke="hsl(220,9%,46%)"
                  tickFormatter={(v) => `$${v / 1000}k`}
                />
                <Tooltip formatter={(value) => `$${value.toLocaleString()}`} />
                <Bar
                  dataKey="amount"
                  fill="hsl(217,91%,60%)"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card className="border-0 shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-semibold">Fee Records</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead>Name</TableHead>
                <TableHead>Course</TableHead>
                <TableHead className="hidden md:table-cell">Total Fee</TableHead>
                <TableHead>Paid</TableHead>
                <TableHead>Balance</TableHead>
                <TableHead className="hidden lg:table-cell">Due Date</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {feeRecords.map((r) => (
                <TableRow key={r.id} className="hover:bg-muted/50">
                  <TableCell className="font-medium">{r.name}</TableCell>
                  <TableCell>{r.course}</TableCell>
                  <TableCell className="hidden md:table-cell">
                    ${r.totalFee.toLocaleString()}
                  </TableCell>
                  <TableCell className="text-success">
                    ${r.paid.toLocaleString()}
                  </TableCell>
                  <TableCell
                    className={r.balance > 0 ? "font-medium text-destructive" : ""}
                  >
                    ${r.balance.toLocaleString()}
                  </TableCell>
                  <TableCell className="hidden text-muted-foreground lg:table-cell">
                    {r.dueDate}
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        r.status === "Paid"
                          ? "default"
                          : r.status === "Pending"
                            ? "secondary"
                            : "destructive"
                      }
                    >
                      {r.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default Fees;
