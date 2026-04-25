import { useState, useDeferredValue } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { Plus, Search, Layers, Users, Clock, GraduationCap, Eye, Trash2, Edit } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BatchSummaryCard } from "@/components/batches/BatchSummaryCard";
import { CreateBatchModal } from "@/components/batches/CreateBatchModal";
import { CLASS_OPTIONS, COURSE_OPTIONS } from "@/features/batches/mockData";
import { useBatches } from "@/features/batches/BatchContext";

export default function Batches() {
  const navigate = useNavigate();
  const { batches, allStudents, createBatch, updateBatch, deleteBatch } = useBatches();
  
  const [search, setSearch] = useState("");
  const deferredSearch = useDeferredValue(search);
  
  const [classFilter, setClassFilter] = useState("All");
  const [courseFilter, setCourseFilter] = useState("All");
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBatch, setEditingBatch] = useState(null);

  // Derived state for stats
  const totalStudents = allStudents.length;
  const morningBatches = batches.filter(b => b.timing.toLowerCase().includes("am")).length;
  const activeCoursesSet = new Set(batches.map(b => b.course));

  // Filters
  const filteredBatches = batches.filter(batch => {
    const matchesSearch = batch.name.toLowerCase().includes(deferredSearch.toLowerCase()) || 
                          batch.timing.toLowerCase().includes(deferredSearch.toLowerCase());
    const matchesClass = classFilter === "All" || batch.classLevel === classFilter;
    const matchesCourse = courseFilter === "All" || batch.course === courseFilter;
    
    return matchesSearch && matchesClass && matchesCourse;
  });

  const handleCreateOrUpdate = (formData) => {
    if (editingBatch) {
      updateBatch(editingBatch.id, formData);
      toast.success("Batch updated successfully!");
    } else {
      createBatch(formData);
      toast.success("Batch created successfully!");
    }
    setEditingBatch(null);
  };

  const openCreateModal = () => {
    setEditingBatch(null);
    setIsModalOpen(true);
  };

  const openEditModal = (batch) => {
    setEditingBatch(batch);
    setIsModalOpen(true);
  };

  const handleDelete = (id, name) => {
    if (window.confirm(`Are you sure you want to delete the batch "${name}"? This action cannot be undone.`)) {
      deleteBatch(id);
      toast.success("Batch deleted successfully!");
    }
  };

  return (
    <div className="space-y-6">
      {/* Header section */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Batch Management</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Create and organize teaching batches and map students to them.
          </p>
        </div>
        <Button onClick={openCreateModal} className="gap-2 shrink-0">
          <Plus className="h-4 w-4" />
          Create Batch
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <BatchSummaryCard
          title="Total Batches"
          value={batches.length}
          description="All active teaching groups"
          icon={Layers}
          tone="bg-blue-100 text-blue-600 dark:bg-blue-900/40 dark:text-blue-400"
        />
        <BatchSummaryCard
          title="Total Students"
          value={totalStudents}
          description="Across all mapped batches"
          icon={Users}
          tone="bg-emerald-100 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-400"
        />
        <BatchSummaryCard
          title="Morning Slots"
          value={morningBatches}
          description="Batches running before noon"
          icon={Clock}
          tone="bg-amber-100 text-amber-600 dark:bg-amber-900/40 dark:text-amber-400"
        />
        <BatchSummaryCard
          title="Active Programs"
          value={activeCoursesSet.size}
          description="Unique prep programs running"
          icon={GraduationCap}
          tone="bg-purple-100 text-purple-600 dark:bg-purple-900/40 dark:text-purple-400"
        />
      </div>

      {/* Filters */}
      <Card className="border-0 shadow-sm">
        <CardHeader className="pb-3 border-b border-border/50">
          <CardTitle className="text-base font-semibold">Filter Batches</CardTitle>
        </CardHeader>
        <CardContent className="pt-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search batches by name or timing..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9 h-10 bg-secondary/50 border-0"
              />
            </div>
            <div className="flex gap-2 shrink-0">
              <select
                className="h-10 px-3 py-1 rounded-md bg-secondary/50 border-0 text-sm focus:ring-2 focus:ring-ring focus:outline-none min-w-[120px]"
                value={classFilter}
                onChange={(e) => setClassFilter(e.target.value)}
              >
                <option value="All">All Classes</option>
                {CLASS_OPTIONS.map(c => <option key={c} value={c}>Class {c}</option>)}
              </select>
              <select
                className="h-10 px-3 py-1 rounded-md bg-secondary/50 border-0 text-sm focus:ring-2 focus:ring-ring focus:outline-none min-w-[120px]"
                value={courseFilter}
                onChange={(e) => setCourseFilter(e.target.value)}
              >
                <option value="All">All Courses</option>
                {COURSE_OPTIONS.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Batch Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {filteredBatches.length > 0 ? (
          filteredBatches.map(batch => {
            const batchStudentCount = allStudents.filter(s => s.batchId === batch.id).length;
            
            return (
              <Card key={batch.id} className="border-0 shadow-sm overflow-hidden group hover:shadow-md transition-all duration-300">
                <CardContent className="p-0">
                  <div className="bg-slate-50/50 p-6 border-b border-border/50 flex justify-between items-start">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="font-bold text-lg text-foreground">{batch.name}</h3>
                        <Badge variant="outline" className="bg-white">{batch.classLevel}</Badge>
                        <Badge variant="secondary">{batch.course}</Badge>
                      </div>
                      <p className="text-sm text-foreground font-medium mb-1">
                        Teacher: {batch.teacher?.name || "Unassigned"}
                      </p>
                      <p className="text-sm text-muted-foreground line-clamp-1">{batch.description || "No description provided."}</p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 p-4 gap-4">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                        <Users className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Students</p>
                        <p className="font-semibold">{batchStudentCount}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500">
                        <Clock className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Timing</p>
                        <p className="font-semibold text-sm">{batch.timing}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-end gap-2 px-4 py-3 bg-slate-50/30 border-t border-border/50">
                    <Button variant="ghost" size="sm" onClick={() => navigate(`/batches/${batch.id}`)} className="text-primary hover:text-primary hover:bg-primary/5">
                      <Eye className="h-4 w-4 mr-2" />
                      View Details
                    </Button>
                    <div className="h-4 w-px bg-border mx-2" />
                    <Button variant="ghost" size="icon" onClick={() => openEditModal(batch)} className="h-8 w-8 text-muted-foreground hover:text-foreground">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => handleDelete(batch.id, batch.name)} className="h-8 w-8 text-muted-foreground hover:text-destructive">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })
        ) : (
          <div className="col-span-full py-16 text-center bg-white rounded-xl shadow-sm border border-border/50">
            <Layers className="h-12 w-12 text-slate-200 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-foreground">No batches found</h3>
            <p className="text-muted-foreground mt-1 text-sm max-w-sm mx-auto">
              {search || classFilter !== "All" || courseFilter !== "All" 
                ? "Try adjusting your filters to see more results."
                : "Get started by creating your first batch to manage students effectively."}
            </p>
            {!(search || classFilter !== "All" || courseFilter !== "All") && (
              <Button onClick={openCreateModal} className="mt-6 gap-2">
                <Plus className="h-4 w-4" />
                Create First Batch
              </Button>
            )}
          </div>
        )}
      </div>

      <CreateBatchModal
        open={isModalOpen}
        initialData={editingBatch}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleCreateOrUpdate}
      />
    </div>
  );
}
