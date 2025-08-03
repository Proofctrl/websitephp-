import { VanquishLayout } from "@/components/VanquishLayout";
import { ProfileSection } from "@/components/ProfileSection";

const Profile = () => {
  return (
    <VanquishLayout>
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-foreground mb-2">Profile Settings</h1>
          <p className="text-vanquish-text-muted">
            Manage your account settings and connected services
          </p>
        </div>
        
        <ProfileSection />
      </div>
    </VanquishLayout>
  );
};

export default Profile;