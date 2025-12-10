export default function Footer() {
  return (
    <footer className="w-full bg-gray-900 text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        {/* Footer Content Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4 mb-8">
          {/* Company Info */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M6.99977 19H4.81477C4.49934 19.0009 4.18902 18.9203 3.91394 18.7659C3.63886 18.6116 3.40834 18.3887 3.24477 18.119C3.08768 17.8481 3.00461 17.5407 3.00391 17.2275C3.00321 16.9144 3.08489 16.6066 3.24077 16.335L7.19577 9.5"
                  stroke="#00a9a9"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M11 18.9998H19.203C19.5169 18.9974 19.8249 18.9143 20.0974 18.7584C20.3699 18.6025 20.5978 18.3792 20.759 18.1098C20.9139 17.8397 20.9954 17.5337 20.9954 17.2223C20.9954 16.9109 20.9139 16.605 20.759 16.3348L19.533 14.2148"
                  stroke="#00a9a9"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M14 16L11 19L14 22"
                  stroke="#00a9a9"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M8.2931 13.596L7.1961 9.5L3.1001 10.598"
                  stroke="#00a9a9"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M9.34424 5.811L10.4372 3.919C10.5942 3.6454 10.8192 3.41701 11.0904 3.25599C11.3616 3.09497 11.6699 3.00679 11.9852 3C12.2982 2.99942 12.6058 3.08116 12.8771 3.23703C13.1485 3.39289 13.3741 3.6174 13.5312 3.888L17.4742 10.731"
                  stroke="#00a9a9"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M13.3779 9.63277L17.4739 10.7308L18.5709 6.63477"
                  stroke="#00a9a9"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <div>
                <div className="font-roboto text-lg font-normal">NYAMPIH</div>
                <div className="font-roboto text-xs font-normal text-gray-400">
                  Nyampah Pilih-pilih
                </div>
              </div>
            </div>
            <p className="font-roboto text-sm font-normal text-gray-400">
              Platform pengelolaan sampah terpadu untuk Indonesia yang lebih
              hijau dan berkelanjutan.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="inline-flex items-center justify-center w-8 h-8 rounded bg-gray-800 hover:bg-gray-700 transition-colors"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M11.9998 1.3335H9.99984C9.11578 1.3335 8.26794 1.68469 7.64281 2.30981C7.01769 2.93493 6.6665 3.78277 6.6665 4.66683V6.66683H4.6665V9.3335H6.6665V14.6668H9.33317V9.3335H11.3332L11.9998 6.66683H9.33317V4.66683C9.33317 4.49002 9.40341 4.32045 9.52843 4.19542C9.65346 4.0704 9.82303 4.00016 9.99984 4.00016H11.9998V1.3335Z"
                    stroke="white"
                    strokeWidth="1.33333"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
              <a
                href="#"
                className="inline-flex items-center justify-center w-8 h-8 rounded bg-gray-800 hover:bg-gray-700 transition-colors"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M11.3335 1.3335H4.66683C2.82588 1.3335 1.3335 2.82588 1.3335 4.66683V11.3335C1.3335 13.1744 2.82588 14.6668 4.66683 14.6668H11.3335C13.1744 14.6668 14.6668 13.1744 14.6668 11.3335V4.66683C14.6668 2.82588 13.1744 1.3335 11.3335 1.3335Z"
                    stroke="white"
                    strokeWidth="1.33333"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M10.6668 7.5802C10.7491 8.13503 10.6543 8.70168 10.396 9.19954C10.1376 9.69741 9.72889 10.1011 9.22788 10.3533C8.72687 10.6055 8.1591 10.6933 7.60532 10.6042C7.05155 10.515 6.53997 10.2536 6.14336 9.85698C5.74674 9.46036 5.48528 8.94878 5.39618 8.39501C5.30707 7.84124 5.39484 7.27346 5.64701 6.77245C5.89919 6.27144 6.30292 5.86269 6.80079 5.60436C7.29865 5.34603 7.8653 5.25126 8.42013 5.33353C8.98608 5.41746 9.51003 5.68118 9.91459 6.08574C10.3192 6.4903 10.5829 7.01425 10.6668 7.5802Z"
                    stroke="white"
                    strokeWidth="1.33333"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M11.6665 4.3335H11.6732"
                    stroke="white"
                    strokeWidth="1.33333"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
              <a
                href="#"
                className="inline-flex items-center justify-center w-8 h-8 rounded bg-gray-800 hover:bg-gray-700 transition-colors"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M10.6665 5.3335C11.7274 5.3335 12.7448 5.75492 13.4949 6.50507C14.2451 7.25521 14.6665 8.27263 14.6665 9.3335V14.0002H11.9998V9.3335C11.9998 8.97987 11.8594 8.64074 11.6093 8.39069C11.3593 8.14064 11.0201 8.00016 10.6665 8.00016C10.3129 8.00016 9.97374 8.14064 9.7237 8.39069C9.47365 8.64074 9.33317 8.97987 9.33317 9.3335V14.0002H6.6665V9.3335C6.6665 8.27263 7.08793 7.25521 7.83808 6.50507C8.58822 5.75492 9.60564 5.3335 10.6665 5.3335Z"
                    stroke="white"
                    strokeWidth="1.33333"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M4.00016 6H1.3335V14H4.00016V6Z"
                    stroke="white"
                    strokeWidth="1.33333"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M2.66683 4.00016C3.40321 4.00016 4.00016 3.40321 4.00016 2.66683C4.00016 1.93045 3.40321 1.3335 2.66683 1.3335C1.93045 1.3335 1.3335 1.93045 1.3335 2.66683C1.3335 3.40321 1.93045 4.00016 2.66683 4.00016Z"
                    stroke="white"
                    strokeWidth="1.33333"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
              <a
                href="#"
                className="inline-flex items-center justify-center w-8 h-8 rounded bg-gray-800 hover:bg-gray-700 transition-colors"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M1.66667 11.3333C1.20095 9.13551 1.20095 6.86449 1.66667 4.66667C1.72786 4.44347 1.8461 4.24005 2.00974 4.0764C2.17339 3.91276 2.37681 3.79453 2.6 3.73333C6.17564 3.14097 9.82437 3.14097 13.4 3.73333C13.6232 3.79453 13.8266 3.91276 13.9903 4.0764C14.1539 4.24005 14.2721 4.44347 14.3333 4.66667C14.7991 6.86449 14.7991 9.13551 14.3333 11.3333C14.2721 11.5565 14.1539 11.7599 13.9903 11.9236C13.8266 12.0872 13.6232 12.2055 13.4 12.2667C9.82438 12.8591 6.17563 12.8591 2.6 12.2667C2.37681 12.2055 2.17339 12.0872 2.00974 11.9236C1.8461 11.7599 1.72786 11.5565 1.66667 11.3333Z"
                    stroke="white"
                    strokeWidth="1.33333"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M6.6665 10L9.99984 8L6.6665 6V10Z"
                    stroke="white"
                    strokeWidth="1.33333"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </div>
          </div>

          {/* Layanan */}
          <div className="flex flex-col gap-4">
            <h3 className="font-roboto text-base font-normal text-white">
              Layanan
            </h3>
            <ul className="flex flex-col gap-2">
              {[
                "Sampah Organik",
                "Sampah Non-Organik",
                "Edukasi Lingkungan",
                "CSR Partnership",
                "Marketplace",
              ].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="font-roboto text-sm font-normal text-gray-400 hover:text-white transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Perusahaan */}
          <div className="flex flex-col gap-4">
            <h3 className="font-roboto text-base font-normal text-white">
              Perusahaan
            </h3>
            <ul className="flex flex-col gap-2">
              {[
                "Tentang Kami",
                "Impact & Komunitas",
                "Partnership",
                "Galeri",
                "Blog & Edukasi",
              ].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="font-roboto text-sm font-normal text-gray-400 hover:text-white transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Kontak */}
          <div className="flex flex-col gap-4">
            <h3 className="font-roboto text-base font-normal text-white">
              Kontak
            </h3>
            <div className="flex gap-3 items-start">
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                className="flex-shrink-0 mt-1"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M9.2215 11.0455C9.35918 11.1087 9.5143 11.1232 9.66129 11.0865C9.80828 11.0497 9.93839 10.964 10.0302 10.8435L10.2668 10.5335C10.391 10.3679 10.5521 10.2335 10.7372 10.1409C10.9224 10.0484 11.1265 10.0002 11.3335 10.0002H13.3335C13.6871 10.0002 14.0263 10.1406 14.2763 10.3907C14.5264 10.6407 14.6668 10.9799 14.6668 11.3335V13.3335C14.6668 13.6871 14.5264 14.0263 14.2763 14.2763C14.0263 14.5264 13.6871 14.6668 13.3335 14.6668C10.1509 14.6668 7.09865 13.4025 4.84821 11.1521C2.59778 8.90167 1.3335 5.84943 1.3335 2.66683C1.3335 2.31321 1.47397 1.97407 1.72402 1.72402C1.97407 1.47397 2.31321 1.3335 2.66683 1.3335H4.66683C5.02045 1.3335 5.35959 1.47397 5.60964 1.72402C5.85969 1.97407 6.00016 2.31321 6.00016 2.66683V4.66683C6.00016 4.87382 5.95197 5.07797 5.8594 5.26311C5.76683 5.44825 5.63242 5.6093 5.46683 5.7335L5.15483 5.9675C5.03244 6.06095 4.94618 6.19389 4.91069 6.34373C4.8752 6.49357 4.89268 6.65108 4.96016 6.7895C5.87128 8.64007 7.36978 10.1367 9.2215 11.0455Z"
                  stroke="#00a9a9"
                  strokeWidth="1.33333"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <div className="font-roboto text-sm font-normal text-gray-400">
                +62 812-3456-7890
                <div className="text-xs text-gray-500">WhatsApp Business</div>
              </div>
            </div>
            <div className="flex gap-3 items-start">
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                className="flex-shrink-0 mt-1"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M14.6668 4.6665L8.67283 8.4845C8.46942 8.60265 8.23839 8.66487 8.00316 8.66487C7.76794 8.66487 7.5369 8.60265 7.3335 8.4845L1.3335 4.6665"
                  stroke="#00a9a9"
                  strokeWidth="1.33333"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M13.3335 2.6665H2.66683C1.93045 2.6665 1.3335 3.26346 1.3335 3.99984V11.9998C1.3335 12.7362 1.93045 13.3332 2.66683 13.3332H13.3335C14.0699 13.3332 14.6668 12.7362 14.6668 11.9998V3.99984C14.6668 3.26346 14.0699 2.6665 13.3335 2.6665Z"
                  stroke="#00a9a9"
                  strokeWidth="1.33333"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <a
                href="mailto:info@nyampih.id"
                className="font-roboto text-sm font-normal text-gray-400 hover:text-white transition-colors"
              >
                info@nyampih.id
              </a>
            </div>
            <div className="flex gap-3 items-start">
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                className="flex-shrink-0 mt-1"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M13.3332 6.66683C13.3332 9.9955 9.6405 13.4622 8.4005 14.5328C8.28499 14.6197 8.14437 14.6667 7.99984 14.6667C7.85531 14.6667 7.71469 14.6197 7.59917 14.5328C6.35917 13.4622 2.6665 9.9955 2.6665 6.66683C2.6665 5.25234 3.22841 3.89579 4.2286 2.89559C5.2288 1.8954 6.58535 1.3335 7.99984 1.3335C9.41433 1.3335 10.7709 1.8954 11.7711 2.89559C12.7713 3.89579 13.3332 5.25234 13.3332 6.66683Z"
                  stroke="#00C950"
                  strokeWidth="1.33333"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M8 8.6665C9.10457 8.6665 10 7.77107 10 6.6665C10 5.56193 9.10457 4.6665 8 4.6665C6.89543 4.6665 6 5.56193 6 6.6665C6 7.77107 6.89543 8.6665 8 8.6665Z"
                  stroke="#00C950"
                  strokeWidth="1.33333"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="font-roboto text-sm font-normal text-gray-400">
                Jakarta, Indonesia
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <p className="font-roboto text-sm font-normal text-gray-400">
            © 2025 NYAMPIH. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a
              href="#"
              className="font-roboto text-sm font-normal text-gray-400 hover:text-white transition-colors"
            >
              Kebijakan Privasi
            </a>
            <a
              href="#"
              className="font-roboto text-sm font-normal text-gray-400 hover:text-white transition-colors"
            >
              Syarat & Ketentuan
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
