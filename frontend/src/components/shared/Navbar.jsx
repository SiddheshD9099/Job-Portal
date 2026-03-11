import React from "react";
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { User2, LogOut } from "lucide-react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const user = false; // change to true when implementing auth

  return (
    <div className="bg-white border-b">
      <div className="flex items-center justify-between mx-auto max-w-7xl h-16 px-4">

        {/* Logo */}
        <div>
          <Link to="/">
            <h1 className="text-2xl font-bold">
              Job<span className="text-[#F83002]">Portal</span>
            </h1>
          </Link>
        </div>

        {/* Right Section */}
        <div>
          <ul className="flex font-medium items-center gap-6">

            {/* Navigation Links */}
            <li className="hover:text-[#F83002] transition">
              <Link to="/">Home</Link>
            </li>

            <li className="hover:text-[#F83002] transition">
              <Link to="/jobs">Jobs</Link>
            </li>

            <li className="hover:text-[#F83002] transition">
              <Link to="/browse">Browse</Link>
            </li>

            {/* Login / Signup OR Profile */}
            {!user ? (
              <div className="flex items-center gap-3">

                <Button asChild variant="outline">
                  <Link to="/login">Login</Link>
                </Button>

                <Button asChild className="bg-[#6A38C2] hover:bg-[#5b30a6] text-white">
                  <Link to="/signup">Signup</Link>
                </Button>

              </div>
            ) : (
              <Popover>
                <PopoverTrigger asChild>
                  <Avatar className="cursor-pointer">
                    <AvatarImage src="https://github.com/shadcn.png" />
                    <AvatarFallback>JP</AvatarFallback>
                  </Avatar>
                </PopoverTrigger>

                <PopoverContent className="w-80">
                  <div className="space-y-4">

                    {/* Profile Info */}
                    <div className="flex gap-3">
                      <Avatar>
                        <AvatarImage src="https://github.com/shadcn.png" />
                        <AvatarFallback>JP</AvatarFallback>
                      </Avatar>

                      <div>
                        <h4 className="font-medium">Rushikesh Raut</h4>
                        <p className="text-sm text-muted-foreground">
                          Lorem ipsum dolor sit amet.
                        </p>
                      </div>
                    </div>

                    <div className="border-t"></div>

                    {/* Actions */}
                    <div className="flex flex-col text-gray-600 gap-3">

                      <div className="flex items-center gap-2 cursor-pointer hover:text-black">
                        <User2 size={18} />
                        <Button variant="link" className="p-0 h-auto">
                          View Profile
                        </Button>
                      </div>

                      <div className="flex items-center gap-2 cursor-pointer hover:text-black">
                        <LogOut size={18} />
                        <Button variant="link" className="p-0 h-auto">
                          Logout
                        </Button>
                      </div>

                    </div>

                  </div>
                </PopoverContent>
              </Popover>
            )}

          </ul>
        </div>

      </div>
    </div>
  );
};

export default Navbar;