'use client';
import { Button } from "@/components/ui/button";
import { useUser } from "@/firebase";
import { getAuth, deleteUser } from "firebase/auth";
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';

export default function DeleteAccountPage() {
  const { user } = useUser();
  const router = useRouter();
  const { toast } = useToast();

  const handleDelete = async () => {
    const auth = getAuth();
    const currentUser = auth.currentUser;

    if (currentUser) {
      try {
        await deleteUser(currentUser);
        toast({
          title: "Account Deleted",
          description: "Your account has been successfully deleted.",
        });
        router.push('/');
      } catch (error: any) {
        console.error("Error deleting user:", error);
        toast({
          variant: "destructive",
          title: "Error",
          description: "Failed to delete account. You may need to log in again to complete this action.",
        });
      }
    }
  };

  if (!user) {
    return (
        <div className="container py-12 md:py-16 text-center">
            <h1 className="font-headline text-4xl font-bold">Please Log In</h1>
            <p className="text-muted-foreground mt-4">
            You must be logged in to delete your account.
            </p>
            <Button asChild className="mt-6" onClick={() => router.push('/login')}>
                <span>Login</span>
            </Button>
        </div>
    )
  }

  return (
    <div className="container py-12 md:py-16">
      <div className="max-w-2xl mx-auto text-center">
        <h1 className="font-headline text-4xl md:text-5xl font-bold text-destructive">
          Delete Your Account
        </h1>
        <p className="mt-4 text-muted-foreground text-lg">
          This is a permanent action and cannot be undone. All your data, including your list of favorite vendors, will be permanently removed.
        </p>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="destructive" className="mt-8">
              I understand, delete my account
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
              <AlertDialogDescription>
                This action cannot be undone. This will permanently delete your
                account and remove your data from our servers.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={handleDelete}>
                Continue
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </div>
  );
}
