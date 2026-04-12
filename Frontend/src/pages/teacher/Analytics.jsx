import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { TrendingUp, Users, BookOpen, Award } from "lucide-react";

const enrollmentTrend = [
  { year: "2020", students: 1800 },
  { year: "2021", students: 2100 },
  { year: "2022", students: 2350 },
  { year: "2023", students: 2540 },
  { year: "2024", students: 2720 },
  { year: "2025", students: 2847 },
];

const gpaDistribution = [
  { range: "3.5-4.0", count: 420 },
  { range: "3.0-3.5", count: 680 },
  { range: "2.5-3.0", count: 890 },
  { range: "2.0-2.5", count: 540 },
  { range: "Below 2.0", count: 317 },
];

const departmentPerformance = [
  { dept: "CS", avgGPA: 3.45, passRate: 94 },
  { dept: "Eng", avgGPA: 3.38, passRate: 91 },
  { dept: "Med", avgGPA: 3.52, passRate: 96 },
  { dept: "Arts", avgGPA: 3.28, passRate: 88 },
  { dept: "Comm", avgGPA: 3.35, passRate: 90 },
  { dept: "Sci", avgGPA: 3.41, passRate: 93 },
];

const genderData = [
  { name: "Male", value: 1540, color: "hsl(217,91%,60%)" },
  { name: "Female", value: 1207, color: "hsl(262,83%,58%)" },
  { name: "Other", value: 100, color: "hsl(38,92%,50%)" },
];

const monthlyAttendance = [
  { month: "Jul", rate: 92 },
  { month: "Aug", rate: 94 },
  { month: "Sep", rate: 91 },
  { month: "Oct", rate: 93 },
  { month: "Nov", rate: 89 },
  { month: "Dec", rate: 95 },
];

const Analytics = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Analytics</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Deep insights into student performance, enrollment, and institutional
          metrics.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            title: "Enrollment Growth",
            value: "+4.7%",
            icon: TrendingUp,
            color: "bg-success/10 text-success",
          },
          {
            title: "Avg. Class Size",
            value: "32",
            icon: Users,
            color: "bg-primary/10 text-primary",
          },
          {
            title: "Course Completion",
            value: "91.8%",
            icon: BookOpen,
            color: "bg-info/10 text-info",
          },
          {
            title: "Avg. GPA",
            value: "3.38",
            icon: Award,
            color: "bg-warning/10 text-warning",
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
              Enrollment Trend
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={260}>
              <AreaChart data={enrollmentTrend}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="hsl(220,13%,91%)"
                />
                <XAxis
                  dataKey="year"
                  tick={{ fontSize: 12 }}
                  stroke="hsl(220,9%,46%)"
                />
                <YAxis tick={{ fontSize: 12 }} stroke="hsl(220,9%,46%)" />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="students"
                  stroke="hsl(217,91%,60%)"
                  fill="hsl(217,91%,60%)"
                  fillOpacity={0.15}
                  strokeWidth={2.5}
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold">
              GPA Distribution
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={gpaDistribution}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="hsl(220,13%,91%)"
                />
                <XAxis
                  dataKey="range"
                  tick={{ fontSize: 11 }}
                  stroke="hsl(220,9%,46%)"
                />
                <YAxis tick={{ fontSize: 12 }} stroke="hsl(220,9%,46%)" />
                <Tooltip />
                <Bar
                  dataKey="count"
                  fill="hsl(262,83%,58%)"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold">
              Department Performance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={departmentPerformance}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="hsl(220,13%,91%)"
                />
                <XAxis
                  dataKey="dept"
                  tick={{ fontSize: 12 }}
                  stroke="hsl(220,9%,46%)"
                />
                <YAxis tick={{ fontSize: 12 }} stroke="hsl(220,9%,46%)" />
                <Tooltip />
                <Legend />
                <Bar
                  dataKey="avgGPA"
                  fill="hsl(217,91%,60%)"
                  radius={[6, 6, 0, 0]}
                  name="Avg GPA"
                />
                <Bar
                  dataKey="passRate"
                  fill="hsl(142,71%,45%)"
                  radius={[6, 6, 0, 0]}
                  name="Pass Rate %"
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold">
              Student Demographics
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Pie
                  data={genderData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={95}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {genderData.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card className="border-0 shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-semibold">
            Monthly Attendance Rate
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={monthlyAttendance}>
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
                domain={[85, 100]}
                tick={{ fontSize: 12 }}
                stroke="hsl(220,9%,46%)"
              />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="rate"
                stroke="hsl(142,71%,45%)"
                strokeWidth={2.5}
                dot={{ r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
};

export default Analytics;
