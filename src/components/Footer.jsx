
export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      id="footer"
      className="bg-black text-gray-400 text-sm px-6 py-5"
    >
      <div className="max-w-screen-xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">

        {/* Footer Links */}
        <nav aria-label="Footer navigation">
          <ul className="flex flex-wrap items-center justify-center gap-2">
            <li>
              <a
                href="mailto:info@example.com?subject=Privacy%20Policy"
                className="hover:text-white transition-colors"
              >
                Privacy Policy
              </a>
            </li>

            <li aria-hidden="true">•</li>

            <li>
              <a
                href="mailto:info@example.com?subject=Terms%20of%20Use"
                className="hover:text-white transition-colors"
              >
                Terms of Use
              </a>
            </li>

            <li aria-hidden="true">•</li>

            <li>
              <a
                href="/"
                className="hover:text-white transition-colors"
              >
                Site Map
              </a>
            </li>
          </ul>
        </nav>

        {/* Copyright */}
        <p className="text-center">
          © Copyright {currentYear}, All Rights Reserved by Dev
        </p>

      </div>
    </footer>
  );
}
