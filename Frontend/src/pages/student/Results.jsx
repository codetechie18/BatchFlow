import { useAuth } from "@/context/AuthContext";
import { useExams } from "@/features/exams/ExamContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Award, TrendingUp, TrendingDown } from "lucide-react";
import { Progress } from "@/components/ui/progress";

export default function Results() {
  const { user } = useAuth();
  const { pastExams } = useExams();

  const studentPastExams = pastExams.filter((e) => e.batchId === user?.batchId);

  // Generate some mock marks since they aren't globally stored per student yet
  const resultsData = studentPastExams.map((e) => {
    // Generate a pseudo-random but consistent score based on exam ID and user ID
    const seed = e.id.charCodeAt(0) + (user?.id?.charCodeAt(0) || 0);
    const mockScore = 40 + (seed % 50); // Score between 40 and 90
    
    return {
      ...e,
      score: mockScore,
      percentage: Math.round((mockScore / e.totalMarks) * 100),
    };
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">My Results</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          View your performance in past examinations.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {resultsData.length === 0 ? (
           <div className="col-span-full py-12 text-center border rounded-xl border-dashed bg-muted/30">
             <Award className="h-12 w-12 text-muted-foreground/30 mx-auto mb-3" />
             <h3 className="text-lg font-medium text-foreground">No Results Published</h3>
             <p className="text-sm text-muted-foreground mt-1">Your exam results will appear here once published by teachers.</p>
           </div>
        ) : (
          resultsData.map((result) => (
            <Card key={result.id} className="border-0 shadow-sm overflow-hidden relative">
              <div className={`absolute top-0 left-0 w-full h-1 ${result.percentage >= 75 ? 'bg-success' : result.percentage >= 40 ? 'bg-warning' : 'bg-destructive'}`}></div>
              <CardContent className="p-5">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="font-bold text-lg text-foreground">{result.examName}</h3>
                    <p className="text-xs text-muted-foreground">{result.subject} • {result.date}</p>
                  </div>
                  <div className={`p-2 rounded-lg ${result.percentage >= 75 ? 'bg-success/10 text-success' : result.percentage >= 40 ? 'bg-warning/10 text-warning' : 'bg-destructive/10 text-destructive'}`}>
                    {result.percentage >= 75 ? <TrendingUp className="h-5 w-5" /> : <TrendingDown className="h-5 w-5" />}
                  </div>
                </div>

                <div className="mt-6 flex items-end justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-1">Score</p>
                    <p className="text-2xl font-bold">
                      {result.score} <span className="text-sm font-normal text-muted-foreground">/ {result.totalMarks}</span>
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-muted-foreground mb-1">Percentage</p>
                    <p className={`text-xl font-bold ${result.percentage >= 75 ? 'text-success' : result.percentage >= 40 ? 'text-warning' : 'text-destructive'}`}>
                      {result.percentage}%
                    </p>
                  </div>
                </div>

                <div className="mt-4">
                  <Progress value={result.percentage} className="h-2" indicatorColor={result.percentage >= 75 ? 'bg-success' : result.percentage >= 40 ? 'bg-warning' : 'bg-destructive'} />
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
