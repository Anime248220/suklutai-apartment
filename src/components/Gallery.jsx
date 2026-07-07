const images = [
  {
    src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c",
    title: "อาคารอพาร์ตเมนต์"
  },
  {
    src: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace",
    title: "ห้องพัก"
  },
  {
    src: "https://images.unsplash.com/photo-1615874694520-474822394e73",
    title: "ห้องนอน"
  },
  {
    src: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea",
    title: "พื้นที่ภายใน"
  },
  {
    src: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0",
    title: "ห้องพักสไตล์โมเดิร์น"
  },
  {
    src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
    title: "บรรยากาศโดยรอบ"
  }
];


function Gallery() {
  return (
    <section
      id="gallery"
      className="py-20 bg-gray-50"
    >

      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-12">

          <p className="text-blue-600 font-semibold mb-3">
            Gallery
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            รูปภาพอพาร์ตเมนต์
          </h2>

          <p className="text-gray-600 mt-4">
            สัมผัสบรรยากาศและความสะดวกสบายของสุขฤทัย อพาร์ตเมนต์
          </p>

        </div>


        {/* Gallery */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">

          {images.map((image, index) => (

            <div
              key={index}
              className="group overflow-hidden rounded-2xl shadow-md"
            >

              <img
                src={image.src}
                alt={image.title}
                className="w-full h-72 object-cover group-hover:scale-110 transition duration-500"
              />


              <div className="p-4 bg-white">

                <h3 className="font-semibold text-gray-800">
                  {image.title}
                </h3>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Gallery;