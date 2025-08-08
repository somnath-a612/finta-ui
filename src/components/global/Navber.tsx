
import { Button } from "../ui/button"



function Navber() {

   
    const navItems = [
         {
            href:  "/",
            title: "Founders",
        },
        {
            herf:  "/guide",
            title: "Guide",
        },
        {
            herf:  "/pricing",
            title: "pricing",
        },
        {
            herf:  "/login",
            title: "Log in",
        },
    ]


  return (
    <nav className="max-w-5xl mx-auto border-r border-l border-gray-200 border-h-screen">
        <div className="flex justify-between items-center px-4 py-2 mt-3">
            <img src="https://a-us.storyblok.com/f/1023015/68x24/8f586a9168/logo.svg" alt="logo" />
            <div className="flex gap-5 items-center text-lg">
                 {navItems.map((nav,index) => (
            <a href={nav.href} key = {index} className="text-sm text-neutral-600  hover:text-neutral-400 transparent-color">{nav.title}</a>)
        )}
        <Button className="bg-blue-500 text-white hover:bg-blue-600 text-sm transparent-color">Start free trial</Button>
       
            </div>
        </div>
       
    </nav>
  )
}

export default Navber