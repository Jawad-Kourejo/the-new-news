import { FaRegMoon } from "react-icons/fa";
import { LuSun } from "react-icons/lu";
import { useEffect, useState } from "react";

const isDarkMode = window.matchMedia("(prefers-color-scheme: dark)").matches;

const DarkAndLightToggleTheme = () => {
  const [changeTheme, setChangeTheme] = useState(isDarkMode);

  useEffect(() => {
    if (changeTheme) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [changeTheme]);

  return (
    <button
      onClick={() => setChangeTheme(!changeTheme)}
      className="cursor-pointer"
    >
      {changeTheme ? <LuSun /> : <FaRegMoon />}
    </button>
  );
};

export default DarkAndLightToggleTheme;
