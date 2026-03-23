import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { MessageSquare, Check, X, Clock } from "lucide-react";
import { fetchContentRequests, updateRequestStatus } from "@/lib/api";
import { toast } from "sonner";

export function AdminRequests() {
  const queryClient = useQueryClient();
  const { data: requests = [] } = useQuery({ queryKey: ["content-requests"], queryFn: fetchContentRequests });

  const statusMutation = useMutation({
    mutationFn: ({ id, status }: { id: string; status: string }) => updateRequestStatus(id, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["content-requests"] });
      toast.success("Request updated");
    },
  });

  const statusConfig: Record<string, { color: string; bg: string; icon: any }> = {
    pending: { color: "text-yellow-400", bg: "bg-yellow-400/10", icon: Clock },
    approved: { color: "text-green-400", bg: "bg-green-400/10", icon: Check },
    rejected: { color: "text-red-400", bg: "bg-red-400/10", icon: X },
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black tracking-tighter">Content Requests</h1>
        <p className="text-sm text-muted-foreground mt-1">
          {requests.filter((r) => r.status === "pending").length} pending requests
        </p>
      </div>

      <div className="space-y-3">
        {requests.map((req) => {
          const sc = statusConfig[req.status] || statusConfig.pending;
          return (
            <div key={req.id} className="bg-card border border-border rounded-xl p-5">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <MessageSquare size={14} className="text-primary" />
                    <span className="font-semibold">{req.title}</span>
                    <span className="px-2 py-0.5 bg-secondary text-xs rounded text-muted-foreground">{req.type}</span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">{req.message}</p>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span>By {req.user_name}</span>
                    <span>•</span>
                    <span>{new Date(req.created_at).toLocaleDateString()}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className={`flex items-center gap-1 px-2 py-1 rounded text-xs font-medium ${sc.color} ${sc.bg}`}>
                    <sc.icon size={12} />
                    {req.status}
                  </span>
                  {req.status === "pending" && (
                    <div className="flex gap-1">
                      <button
                        onClick={() => statusMutation.mutate({ id: req.id, status: "approved" })}
                        className="p-2 rounded-lg bg-green-500/10 text-green-400 hover:bg-green-500/20 transition-colors"
                      >
                        <Check size={14} />
                      </button>
                      <button
                        onClick={() => statusMutation.mutate({ id: req.id, status: "rejected" })}
                        className="p-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-colors"
                      >
                        <X size={14} />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
        {requests.length === 0 && (
          <div className="text-center py-12 text-muted-foreground text-sm">No requests yet.</div>
        )}
      </div>
    </div>
  );
}
