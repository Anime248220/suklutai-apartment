function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-8">

      <div className="max-w-7xl mx-auto px-6 text-center">

        <h2 className="text-xl font-bold mb-2">
          สุขฤทัย อพาร์ตเมนต์
        </h2>

        <p className="text-gray-400">
          Suklutai Apartment
        </p>


        <p className="text-gray-400 mt-4 text-sm">
          95 ถนนราษฎรอุทิศ ตำบลบางคล้า
          <br />
          อำเภอบางคล้า จังหวัดฉะเชิงเทรา 24110
        </p>


        <div className="border-t border-gray-700 mt-6 pt-6">

          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Suklutai Apartment.
            All Rights Reserved.
          </p>

        </div>

      </div>

    </footer>
  );
}

export default Footer;