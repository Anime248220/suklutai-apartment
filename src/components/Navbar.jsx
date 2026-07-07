import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <a href="#home" className="flex flex-col">
          <span className="text-xl md:text-2xl font-bold text-blue-600">
            สุขฤทัย อพาร์ตเมนต์
          </span>

          <span className="text-xs text-gray-500">
            Suklutai Apartment
          </span>
        </a>


        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">

          <a
            href="#home"
            className="text-gray-700 hover:text-blue-600 transition"
          >
            หน้าแรก
          </a>

          <a
            href="#about"
            className="text-gray-700 hover:text-blue-600 transition"
          >
            เกี่ยวกับเรา
          </a>

          <a
            href="#rooms"
            className="text-gray-700 hover:text-blue-600 transition"
          >
            ห้องพัก
          </a>

          <a
            href="#facilities"
            className="text-gray-700 hover:text-blue-600 transition"
          >
            สิ่งอำนวยความสะดวก
          </a>

          <a
            href="#contact"
            className="text-gray-700 hover:text-blue-600 transition"
          >
            ติดต่อเรา
          </a>


          {/* LINE Button */}
          <a
            href="https://line.me"
            target="_blank"
            className="bg-green-500 text-white px-5 py-2 rounded-lg hover:bg-green-600 transition"
          >
            ติดต่อ LINE
          </a>

        </div>


        {/* Mobile Button */}
        <button
          className="md:hidden text-3xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>

      </div>


      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t">

          <div className="flex flex-col px-6 py-4 gap-4">

            <a href="#home">
              หน้าแรก
            </a>

            <a href="#about">
              เกี่ยวกับเรา
            </a>

            <a href="#rooms">
              ห้องพัก
            </a>

            <a href="#facilities">
              สิ่งอำนวยความสะดวก
            </a>

            <a href="#contact">
              ติดต่อเรา
            </a>


            <a
              href="https://line.me"
              target="_blank"
              className="bg-green-500 text-white text-center py-2 rounded-lg"
            >
              ติดต่อ LINE
            </a>

          </div>

        </div>
      )}

    </nav>
  );
}

export default Navbar;