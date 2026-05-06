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
          <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight">Batch Management</h1>
          <p className="mt-1 text-sm text-slate-500 max-w-lg">
            Create and organize teaching batches and map students to them.
          </p>
        </div>
        <Button onClick={openCreateModal} className="gap-2 shrink-0 shadow-sm transition-transform hover:scale-105 font-semibold">
          <Plus className="h-4 w-4" />
          Create Batch
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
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
      <Card className="border-0 shadow-md bg-white/80 backdrop-blur-xl">
        <CardHeader className="pb-3 border-b border-slate-100">
          <CardTitle className="text-base font-bold text-slate-800">Filter Batches</CardTitle>
        </CardHeader>
        <CardContent className="pt-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1 group">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
              <Input
                placeholder="Search batches by name or timing..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10 h-11 bg-slate-50 border-slate-200 focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all shadow-sm rounded-xl"
              />
            </div>
            <div className="flex gap-3 shrink-0">
              <select
                className="h-11 px-4 py-1 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:bg-white focus:ring-2 focus:ring-indigo-200 focus:border-indigo-500 focus:outline-none min-w-[140px] shadow-sm transition-all font-medium text-slate-700 cursor-pointer"
                value={classFilter}
                onChange={(e) => setClassFilter(e.target.value)}
              >
                <option value="All">All Classes</option>
                {CLASS_OPTIONS.map(c => <option key={c} value={c}>Class {c}</option>)}
              </select>
              <select
                className="h-11 px-4 py-1 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:bg-white focus:ring-2 focus:ring-indigo-200 focus:border-indigo-500 focus:outline-none min-w-[140px] shadow-sm transition-all font-medium text-slate-700 cursor-pointer"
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
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredBatches.length > 0 ? (
          filteredBatches.map(batch => {
            const batchStudentCount = allStudents.filter(s => s.batchId === batch.id).length;
            
            return (
              <Card key={batch.id} className="border border-slate-100 shadow-sm overflow-hidden group hover:shadow-xl transition-all duration-300 bg-white rounded-2xl hover:-translate-y-1">
                <CardContent className="p-0">
                  <div className="bg-gradient-to-r from-slate-50 to-white p-6 border-b border-slate-100 flex justify-between items-start relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50 rounded-full blur-3xl opacity-50 -mr-10 -mt-10 pointer-events-none"></div>
                    <div className="relative z-10 w-full">
                      <div className="flex items-center gap-2 mb-3 flex-wrap">
                        <h3 className="font-extrabold text-xl text-slate-800">{batch.name}</h3>
                        <Badge variant="outline" className="bg-white border-slate-200 text-slate-600 font-semibold shadow-sm">{batch.classLevel}</Badge>
                        <Badge variant="secondary" className="bg-indigo-50 text-indigo-700 hover:bg-indigo-100">{batch.course}</Badge>
                      </div>
                      <p className="text-sm text-slate-700 font-medium mb-1.5 flex items-center gap-2">
                        <span className="h-6 w-6 rounded-full bg-slate-200 flex items-center justify-center text-xs font-bold text-slate-600 uppercase">
                          {(batch.teacher?.name || "U")[0]}
                        </span>
                        Teacher: {batch.teacher?.name || "Unassigned"}
                      </p>
                      <p className="text-sm text-slate-500 line-clamp-1 mt-2">{batch.description || "No description provided."}</p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 p-5 gap-5">
                    <div className="flex items-center gap-4 p-3 rounded-xl hover:bg-slate-50 transition-colors">
                      <div className="h-12 w-12 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 shadow-sm border border-blue-100">
                        <Users className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-[11px] text-slate-500 uppercase tracking-widest font-bold mb-0.5">Students</p>
                        <p className="font-bold text-lg text-slate-800 leading-none">{batchStudentCount}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 p-3 rounded-xl hover:bg-slate-50 transition-colors">
                      <div className="h-12 w-12 rounded-full bg-amber-50 flex items-center justify-center text-amber-600 shadow-sm border border-amber-100">
                        <Clock className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-[11px] text-slate-500 uppercase tracking-widest font-bold mb-0.5">Timing</p>
                        <p className="font-bold text-sm text-slate-800 leading-tight">{batch.timing}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between px-6 py-4 bg-slate-50/50 border-t border-slate-100 group-hover:bg-indigo-50/30 transition-colors">
                    <Button variant="ghost" size="sm" onClick={() => navigate(`/batches/${batch.id}`)} className="text-indigo-600 hover:text-indigo-700 hover:bg-indigo-100/50 font-semibold">
                      <Eye className="h-4 w-4 mr-2" />
                      View Details
                    </Button>
                    <div className="flex items-center gap-1">
                      <Button variant="ghost" size="icon" onClick={() => openEditModal(batch)} className="h-9 w-9 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-full">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => handleDelete(batch.id, batch.name)} className="h-9 w-9 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-full">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })
        ) : (
          <div className="col-span-full py-20 text-center bg-white rounded-3xl shadow-sm border border-dashed border-slate-200">
            <div className="h-20 w-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <Layers className="h-10 w-10 text-slate-300" />
            </div>
            <h3 className="text-xl font-bold text-slate-800">No batches found</h3>
            <p className="text-slate-500 mt-2 text-sm max-w-sm mx-auto leading-relaxed">
              {search || classFilter !== "All" || courseFilter !== "All" 
                ? "Try adjusting your filters or search terms to see more results."
                : "Get started by creating your first batch to manage students effectively."}
            </p>
            {!(search || classFilter !== "All" || courseFilter !== "All") && (
              <Button onClick={openCreateModal} className="mt-8 gap-2 bg-indigo-600 hover:bg-indigo-700 shadow-md font-semibold px-6 py-5 rounded-xl">
                <Plus className="h-5 w-5" />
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
