import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const lineData = [
  { month: "Jan", performance: 72, attendance: 88 },
  { month: "Feb", performance: 75, attendance: 91 },
  { month: "Mar", performance: 80, attendance: 89 },
  { month: "Apr", performance: 78, attendance: 93 },
  { month: "May", performance: 85, attendance: 95 },
  { month: "Jun", performance: 88, attendance: 94 },
  { month: "Jul", performance: 82, attendance: 92 },
];

const barData = [
  { name: "Science", students: 420, attendance: 95 },
  { name: "Arts", students: 380, attendance: 88 },
  { name: "Commerce", students: 510, attendance: 92 },
  { name: "Engineering", students: 620, attendance: 91 },
  { name: "Medical", students: 340, attendance: 96 },
];

const pieData = [
  { name: "Paid", value: 72, color: "hsl(142, 71%, 45%)" },
  { name: "Pending", value: 18, color: "hsl(38, 92%, 50%)" },
  { name: "Overdue", value: 10, color: "hsl(0, 84%, 60%)" },
];

export function ChartsSection() {
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
      <Card className="border-0 shadow-sm lg:col-span-2">
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-semibold">
            Performance Overview
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={lineData}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="hsl(220,13%,91%)"
              />
              <XAxis
                dataKey="month"
                tick={{ fontSize: 12 }}
                stroke="hsl(220,9%,46%)"
              />
              <YAxis tick={{ fontSize: 12 }} stroke="hsl(220,9%,46%)" />
              <Tooltip />
              <Legend />
              <Line
                type="monotone"
                dataKey="performance"
                stroke="hsl(217,91%,60%)"
                strokeWidth={2.5}
                dot={{ r: 4 }}
              />
              <Line
                type="monotone"
                dataKey="attendance"
                stroke="hsl(142,71%,45%)"
                strokeWidth={2.5}
                dot={{ r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card className="border-0 shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-semibold">Fees Status</CardTitle>
        </CardHeader>
        <CardContent className="flex items-center justify-center">
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={95}
                paddingAngle={4}
                dataKey="value"
              >
                {pieData.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card className="border-0 shadow-sm lg:col-span-3">
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-semibold">
            Student Distribution by Department
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={barData}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="hsl(220,13%,91%)"
              />
              <XAxis
                dataKey="name"
                tick={{ fontSize: 12 }}
                stroke="hsl(220,9%,46%)"
              />
              <YAxis tick={{ fontSize: 12 }} stroke="hsl(220,9%,46%)" />
              <Tooltip />
              <Bar
                dataKey="students"
                fill="hsl(217,91%,60%)"
                radius={[6, 6, 0, 0]}
              />
              <Bar
                dataKey="attendance"
                fill="hsl(142,71%,45%)"
                radius={[6, 6, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}
