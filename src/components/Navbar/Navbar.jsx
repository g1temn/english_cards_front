import MenuIcon from '@mui/icons-material/Menu'

export default function Navbar() {
    return (
        <nav className="font-plus-jakarta-sans flex flex-row justify-between items-center py-3 px-10 min-w-full bg-bg-main fixed">
            <h1 className="font-extrabold text-3xl text-text-main cursor-pointer">English Cards</h1>
            <div className="hidden sm:flex sm:font-semibold flex-row gap-3">
                <button className="text-lg py-0.5 px-3.5 rounded-md bg-text-main text-white">Log in</button>
                <button className="text-lg border-4 py-0.5 px-3.5 rounded-md text-text-main border-text-main">Sign up</button>
            </div>
            <button className="block sm:hidden">
                <MenuIcon sx={{ fontSize: 35 }}/>
            </button>
        </nav>
    )
}