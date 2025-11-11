import { useEffect, useState } from "react";
import { ProfileDialog } from "./ProfileDialog";
import { useAuth } from "@/hooks/useAuth";

export function ProfileCompletionHandler() {
  const { user, isAuthenticated } = useAuth();
  const [showProfileDialog, setShowProfileDialog] = useState(false);

  useEffect(() => {
    // Check if user is authenticated but hasn't completed their profile
    if (isAuthenticated && user && !user.profileCompleted) {
      setShowProfileDialog(true);
    }
  }, [isAuthenticated, user]);

  const handleProfileComplete = () => {
    setShowProfileDialog(false);
    window.location.reload();
  };

  if (!isAuthenticated || !user) {
    return null;
  }

  return (
    <ProfileDialog
      open={showProfileDialog}
      onOpenChange={setShowProfileDialog}
      onComplete={handleProfileComplete}
    />
  );
}
