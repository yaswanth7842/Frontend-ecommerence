export default function Footer() {
  return (
    <footer className="bg-gray-100 mt-16 pt-12">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-10">

        <div>
          <h2 className="text-2xl font-bold">
            Furni<span className="text-blue-600">Nest</span>
          </h2>
          <p className="text-gray-600 mt-4">
            Premium furniture across India.
          </p>
        </div>

        <div>
          <h3 className="font-semibold mb-4">Company</h3>
          <ul className="space-y-2 text-gray-600">
            <li>About Us</li>
            <li>Contact</li>
            <li>FAQ</li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold mb-4">Categories</h3>
          <ul className="space-y-2 text-gray-600">
            <li>Living</li>
            <li>Bedroom</li>
            <li>Dining</li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold mb-4">Support</h3>
          <p>📞 1800-425-1122</p>
          <p>support@furninest.com</p>
        </div>

      </div>

      <div className="text-center text-gray-500 text-sm mt-12 py-6 border-t">
        © 2026 FurniNest. All rights reserved.
      </div>
    </footer>
  );
}