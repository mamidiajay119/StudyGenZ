import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { BookOpen, GraduationCap } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface ProfileDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onComplete: () => void;
}

export function ProfileDialog({ open, onOpenChange, onComplete }: ProfileDialogProps) {
  const [formData, setFormData] = useState({
    grade: "",
    defaultCurriculum: "",
  });
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const profileMutation = useMutation({
    mutationFn: async (data: typeof formData) => {
      const response = await apiRequest("POST", "/api/auth/complete-profile", data);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/auth/user"] });
      toast({
        title: "Profile Complete!",
        description: "Welcome to StudyGen. Let's start learning!",
      });
      onComplete();
      onOpenChange(false);
    },
    onError: (error: any) => {
      toast({
        variant: "destructive",
        title: "Profile Update Failed",
        description: error.message || "Please try again.",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.grade) {
      toast({
        variant: "destructive",
        title: "Grade Required",
        description: "Please select your grade level to continue.",
      });
      return;
    }

    profileMutation.mutate(formData);
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <Dialog open={open} onOpenChange={(open) => {
      // Prevent closing dialog until profile is complete
      if (!open) return;
      onOpenChange(open);
    }}>
      <DialogContent className="sm:max-w-[420px]" onInteractOutside={(e) => e.preventDefault()} onEscapeKeyDown={(e) => e.preventDefault()}>
        <DialogHeader className="space-y-3">
          <div className="flex justify-center">
            <div className="flex items-center gap-2 text-primary">
              <BookOpen className="h-8 w-8" />
            </div>
          </div>
          <DialogTitle className="text-center text-2xl">
            Complete your profile
          </DialogTitle>
          <DialogDescription className="text-center">
            Help us personalize your learning experience
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-5 pt-2">
          <div className="space-y-2">
            <Label htmlFor="grade" className="flex items-center gap-2">
              <GraduationCap className="h-4 w-4" />
              Grade Level *
            </Label>
            <Select
              value={formData.grade}
              onValueChange={(value) => handleInputChange("grade", value)}
              required
            >
              <SelectTrigger id="grade" data-testid="select-profile-grade">
                <SelectValue placeholder="Select your grade" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="7">Grade 7</SelectItem>
                <SelectItem value="8">Grade 8</SelectItem>
                <SelectItem value="9">Grade 9</SelectItem>
                <SelectItem value="10">Grade 10</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="curriculum">
              Preferred Curriculum (Optional)
            </Label>
            <Select
              value={formData.defaultCurriculum}
              onValueChange={(value) => handleInputChange("defaultCurriculum", value)}
            >
              <SelectTrigger id="curriculum" data-testid="select-profile-curriculum">
                <SelectValue placeholder="Select curriculum" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="cbse">CBSE</SelectItem>
                <SelectItem value="icse">ICSE</SelectItem>
                <SelectItem value="state">State Board</SelectItem>
                <SelectItem value="igcse">IGCSE</SelectItem>
                <SelectItem value="ib">IB</SelectItem>
                <SelectItem value="us">US Common Core</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button
            type="submit"
            className="w-full"
            disabled={profileMutation.isPending}
            data-testid="button-profile-submit"
          >
            {profileMutation.isPending ? "Saving..." : "Complete Profile"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
