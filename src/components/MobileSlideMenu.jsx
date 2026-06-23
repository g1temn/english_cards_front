import { motion, AnimatePresence } from "motion/react";
import { Link } from "react-router-dom";
import ClearIcon from "@mui/icons-material/Clear";

export default function MobileSlideMenu(props) {
  const { isAuthorized, closeMenu } = props;
  return (
    <motion.div
      initial={{ opacity: 0, x: -100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -100 }}
      className="bg-white/12 backdrop-blur-md w-full h-screen fixed inset-0 text-text-main z-30 border border-white/20 flex flex-col items-center justify-center text-4xl gap-8"
    >
      <Link
        onClick={closeMenu}
        className="hover:text-text-accent transition ease-in duration-150"
        to="/"
      >
        Home
      </Link>
      {!isAuthorized ? (
        <>
          <Link
            onClick={closeMenu}
            className="hover:text-text-accent transition ease-in duration-150"
            to="/log-in"
          >
            Log in
          </Link>
          <Link
            onClick={closeMenu}
            className="hover:text-text-accent transition ease-in duration-150"
            to="/sign-in"
          >
            Sign in
          </Link>
        </>
      ) : (
        <>
          <Link
            onClick={closeMenu}
            className="hover:text-text-accent transition ease-in duration-150"
            to="/profile"
          >
            Profile
          </Link>
          <Link
            onClick={closeMenu}
            className="hover:text-text-accent transition ease-in duration-150"
            to="/test"
          >
            Take a test
          </Link>
          <Link
            onClick={closeMenu}
            className="hover:text-text-accent transition ease-in duration-150"
            to="/add-new-card"
          >
            Add newe card
          </Link>
        </>
      )}
      <button
        onClick={closeMenu}
        className="absolute top-1 right-7 bg-transparent p-2 rounded-full hover:bg-text-accent hover:text-white transition ease-in duration-150 flex items-center justify-center"
      >
        <ClearIcon sx={{ fontSize: 40 }} />
      </button>
    </motion.div>
  );
}
