import { Outlet } from "react-router";
import Nav_bar from "./Nav_bar";

export default function Layout({darkMode, setDarkMode}) {
  return (
    <div>
      <Nav_bar darkMode={darkMode} setDarkMode={setDarkMode}/>
      <Outlet/>
    </div>
  )
}
