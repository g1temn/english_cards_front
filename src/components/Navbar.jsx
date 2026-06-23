import { Link } from "react-router-dom";
import { AnimatePresence } from "motion/react";
import { useState } from "react";
import MobileSlideMenu from "./MobileSlideMenu";
import MenuIcon from "@mui/icons-material/Menu";

export default function Navbar(props) {
  const { isLoggedIn } = props;
  const [isMenuOpen, setIsMenuOpen] = useState(false); // Add state
  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  return (
    <>
      <nav className="font-plus-jakarta-sans flex flex-row justify-between items-center py-3 px-10 min-w-full bg-bg-main fixed drop-shadow-md z-10">
        <Link
          to="/"
          className="font-extrabold text-3xl text-text-main cursor-pointer"
        >
          English Cards
        </Link>
        <div className="hidden sm:flex sm:font-semibold flex-row gap-3">
          {isLoggedIn ? (
            <>
              <Link
                to="/test"
                className="text-xl py-1.5 px-3.5 rounded-md bg-text-main text-white flex items-center justify-center hover:brightness-90 transition ease-in duration-150"
              >
                Take a test
              </Link>
              <Link
                to="/profile"
                className="text-xl py-1.5 px-3.5 rounded-md bg-text-main text-white flex items-center justify-center hover:brightness-90 transition ease-in duration-150"
              >
                Profile
              </Link>
            </>
          ) : (
            <>
              <Link
                to="/log-in"
                className="text-lg py-0.5 px-3.5 rounded-md bg-text-main text-white flex items-center justify-center hover:brightness-90 transition ease-in duration-150"
              >
                Log in
              </Link>
              <Link
                to="/sign-in"
                className="text-lg border-4 py-0.5 px-3.5 rounded-md text-text-main border-text-main hover:bg-text-main hover:text-white transition ease-in duration-150"
              >
                Sign up
              </Link>
            </>
          )}
        </div>
        <button
          className="block sm:hidden"
          onClick={() => {
            setIsMenuOpen(true);
          }}
        >
          <MenuIcon sx={{ fontSize: 35 }} />
        </button>
      </nav>
      <AnimatePresence>
        {isMenuOpen && (
          <MobileSlideMenu
            isAuthorized={isLoggedIn}
            closeMenu={() => {
              setIsMenuOpen(false);
            }}
          />
        )}
      </AnimatePresence>
    </>
  );
}
