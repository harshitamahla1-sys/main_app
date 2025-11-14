import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Search, Menu, X, LogOut, User, Settings } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { AuthModal } from "@/components/AuthModal";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalTab, setAuthModalTab] = useState<"signin" | "signup">("signin");
  const { currentUser, logout } = useAuth();

  const closeSheet = () => setIsOpen(false);

  const handleSignOut = async () => {
    try {
      await logout();
    } catch (error) {
      console.error("Error signing out:", error);
    }
  };

  const openSignIn = () => {
    setAuthModalTab("signin");
    setAuthModalOpen(true);
  };

  const openSignUp = () => {
    setAuthModalTab("signup");
    setAuthModalOpen(true);
  };

  return (
    <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0">
              <span className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                SkillSwap
              </span>
          </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <Link to="/find-skills" className="text-foreground hover:text-primary transition-colors">
                Find Skills
              </Link>
              <Link to="/teach" className="text-foreground hover:text-primary transition-colors">
                Teach
              </Link>
              <Link to="/community" className="text-foreground hover:text-primary transition-colors">
                Community
              </Link>
              <Link to="/how-it-works" className="text-foreground hover:text-primary transition-colors">
                How it Works
              </Link>
            </div>
          </div>

          {/* CTA Buttons / User Menu */}
          <div className="hidden md:flex items-center space-x-4">
            {currentUser ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={currentUser.photoURL || undefined} alt={currentUser.displayName || "User"} />
                      <AvatarFallback className="bg-primary text-primary-foreground">
                        {currentUser.displayName?.charAt(0).toUpperCase() || currentUser.email?.charAt(0).toUpperCase() || "U"}
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="end" forceMount>
                  <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium leading-none">{currentUser.displayName || "User"}</p>
                      <p className="text-xs leading-none text-muted-foreground">{currentUser.email}</p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link to="/profile" className="cursor-pointer">
                      <User className="mr-2 h-4 w-4" />
                      Profile
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link to="/settings" className="cursor-pointer">
                      <Settings className="mr-2 h-4 w-4" />
                      Settings
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleSignOut} className="cursor-pointer">
                    <LogOut className="mr-2 h-4 w-4" />
                    Sign Out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <>
                <Button variant="ghost" onClick={openSignIn}>
                  Sign In
                </Button>
                <Button variant="hero" onClick={openSignUp}>
                  Join Now
                </Button>
              </>
            )}
          </div>

          {/* Mobile menu */}
          <div className="md:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80">
                <div className="flex flex-col h-full">
                  {/* Mobile Logo */}
                  <div className="flex items-center justify-between mb-8">
                    <Link to="/" onClick={closeSheet}>
                      <span className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                        SkillSwap
                      </span>
                    </Link>
                  </div>

                  {/* Mobile Navigation Links */}
                  <nav className="flex flex-col space-y-6">
                    <Link 
                      to="/find-skills" 
                      onClick={closeSheet}
                      className="text-lg text-foreground hover:text-primary transition-colors py-2"
                    >
                      Find Skills
                    </Link>
                    <Link 
                      to="/teach" 
                      onClick={closeSheet}
                      className="text-lg text-foreground hover:text-primary transition-colors py-2"
                    >
                      Teach
                    </Link>
                    <Link 
                      to="/community" 
                      onClick={closeSheet}
                      className="text-lg text-foreground hover:text-primary transition-colors py-2"
                    >
                      Community
                    </Link>
                    <Link 
                      to="/how-it-works" 
                      onClick={closeSheet}
                      className="text-lg text-foreground hover:text-primary transition-colors py-2"
                    >
                      How it Works
                    </Link>
                  </nav>

                  {/* Mobile CTA Buttons / User Info */}
                  <div className="mt-auto pb-6 space-y-4">
                    {currentUser ? (
                      <>
                        <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                          <Avatar className="h-10 w-10">
                            <AvatarImage src={currentUser.photoURL || undefined} alt={currentUser.displayName || "User"} />
                            <AvatarFallback className="bg-primary text-primary-foreground">
                              {currentUser.displayName?.charAt(0).toUpperCase() || currentUser.email?.charAt(0).toUpperCase() || "U"}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <p className="text-sm font-medium">{currentUser.displayName || "User"}</p>
                            <p className="text-xs text-muted-foreground">{currentUser.email}</p>
                          </div>
                        </div>
                        <Button 
                          variant="outline" 
                          className="w-full justify-start text-lg h-12"
                          onClick={() => {
                            closeSheet();
                            handleSignOut();
                          }}
                        >
                          <LogOut className="mr-2 h-5 w-5" />
                          Sign Out
                        </Button>
                      </>
                    ) : (
                      <>
                        <Button 
                          variant="ghost" 
                          className="w-full justify-start text-lg h-12"
                          onClick={() => {
                            closeSheet();
                            openSignIn();
                          }}
                        >
                          Sign In
                        </Button>
                        <Button 
                          variant="hero" 
                          className="w-full justify-start text-lg h-12"
                          onClick={() => {
                            closeSheet();
                            openSignUp();
                          }}
                        >
                          Join Now
                        </Button>
                      </>
                    )}
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>

      {/* Auth Modal */}
      <AuthModal 
        open={authModalOpen} 
        onOpenChange={setAuthModalOpen}
        defaultTab={authModalTab}
      />
    </nav>
  );
};

export default Navigation;