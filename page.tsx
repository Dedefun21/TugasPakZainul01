import Image from "next/image";

export default function Home() {
  return (
    <>
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-[#115c4a] p-4">
        <div className="container mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-2xl md:text-4xl font-bold text-white text-center sm:text-left">
            Dede Adilla Manaf
          </div>
          <ul className="flex flex-wrap justify-center sm:justify-end text-white gap-3 md:gap-5 text-sm md:text-base">
            <li className="cursor-pointer hover:text-yellow-400 transition-colors">Home</li>
            <li className="cursor-pointer hover:text-yellow-400 transition-colors">About</li>
            <li className="cursor-pointer hover:text-yellow-400 transition-colors">Portfolio</li>
            <li className="cursor-pointer hover:text-yellow-400 transition-colors">Contact</li>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen bg-[#1A453B] pt-28 md:pt-32 lg:pt-20">
        <div className="container mx-auto px-4 h-full flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-12 min-h-[calc(100vh-7rem)] md:min-h-[calc(100vh-8rem)] lg:min-h-[calc(100vh-5rem)]">
          <div className="flex-1 text-center lg:text-left">
            <h1 className="text-3xl md:text-4xl lg:text-5xl text-white font-bold mb-4">
              I am Dede Slebew.
            </h1>
            <h5 className="text-yellow-400 text-xl md:text-2xl mb-6">web perkenalan</h5>
            <p className="text-white text-base md:text-lg lg:text-xl mb-8 max-w-lg">
              I'm Dede from software engineer six, this is my first web site using next.js. this is my project
            </p>
            <button className="border-4 border-amber-300 bg-transparent text-white text-xl md:text-2xl lg:text-3xl px-6 py-3 hover:bg-amber-300 hover:text-[#1A453B] transition-all duration-300">
              Click me
            </button>
          </div>
          <div className="flex-shrink-0">
            <Image
              src="/gambarlah/dekkdingin.png"
              alt="fotoku"
              width={300}
              height={330}
              className="border-4 border-amber-300 w-[200px] h-[220px] md:w-[250px] md:h-[275px] lg:w-[300px] lg:h-[330px] object-cover bg-black rounded-lg"
            />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="bg-[#1A453B] py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-16">
            <div className="flex-shrink-0">
              <Image
                src="/gambarlah/bludfoto.jpg"
                alt="fotoku"
                width={310}
                height={310}
                className="border-2 border-amber-300 w-[250px] h-[250px] md:w-[310px] md:h-[310px] object-cover rounded-lg"
              />
            </div>
            <div className="flex-1 text-center lg:text-left">
              <h3 className="text-yellow-500 text-lg md:text-xl mb-4">About us</h3>
              <h2 className="font-bold text-white text-2xl md:text-3xl mb-6">
                I am just make jokes for
                <span className="text-yellow-500"> standing in this life</span>
              </h2>
              <p className="text-white text-sm md:text-base mb-8 leading-relaxed">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Commodi minus soluta beatae? Vel nobis sit voluptatum impedit distinctio odit facere rerum, sunt dolorum omnis voluptate temporibus hic quam qui ipsum.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8 text-white">
                <div className="space-y-4">
                  <h4 className="text-base md:text-lg">Jago ngelawak</h4>
                  <h4 className="text-base md:text-lg">Rajin jika diperlukan</h4>
                </div>
                <div className="space-y-4">
                  <h4 className="text-base md:text-lg">Besto friendo</h4>
                  <h4 className="text-base md:text-lg">kurang waras</h4>
                </div>
                <div className="space-y-4">
                  <h4 className="text-base md:text-lg">Gk punya girlfriend</h4>
                  <h4 className="text-base md:text-lg">ganteng kata mamah</h4>
                </div>
                <div className="space-y-4">
                  <h4 className="text-base md:text-lg">suka meme</h4>
                  <h4 className="text-base md:text-lg">wkwkwkwkw</h4>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-4">
                <button className="border px-6 py-3 text-[#0a5443] bg-yellow-500 font-bold hover:bg-yellow-400 transition-colors">
                  Please donate
                </button>
                <div className="text-[#556e59] font-mono text-lg md:text-xl">keep smile!!!</div>
              </div>
            </div>
          </div>

          {/* Contact Info */}
          <div className="mt-16 md:mt-24">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              <div className="text-center md:text-left p-6 border border-gray-600 rounded-lg">
                <h4 className="font-bold text-white text-lg mb-4">Contact now</h4>
                <div className="text-yellow-500 text-sm space-y-2">
                  <p>Email: jmk@email.com</p>
                  <p>Phone: 0821-xxxx-xxxx</p>
                </div>
              </div>
              <div className="text-center md:text-left p-6 border border-gray-600 rounded-lg">
                <h4 className="font-bold text-white text-lg mb-4">Address</h4>
                <div className="text-yellow-500 text-sm">
                  <p>Jln.raya Mewing no 11</p>
                </div>
              </div>
              <div className="text-center md:text-left p-6 border border-gray-600 rounded-lg">
                <h4 className="font-bold text-white text-lg mb-4">Social media</h4>
                <div className="text-yellow-500 text-sm space-y-2">
                  <p>Instagram</p>
                  <p>Tik-tok</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="bg-[#1A453B] py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-white text-2xl md:text-3xl font-bold mb-4">Skill Utama</h2>
            <hr className="border-t-4 border-amber-400 w-24 mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            <div className="bg-[#083c3c] border border-gray-600 p-6 text-center rounded-lg min-h-[250px] flex flex-col justify-center">
              <h4 className="text-white font-bold text-lg mb-4">
                Ngerjain Tugas dengan percaya diri
              </h4>
              <p className="text-gray-300 text-sm leading-relaxed">
                Selalu berusaha menyelesaikan tugas dengan baik dan tepat waktu
              </p>
            </div>
            <div className="bg-[#083c3c] border border-gray-600 p-6 text-center rounded-lg min-h-[250px] flex flex-col justify-center">
              <h4 className="text-white font-bold text-lg mb-4">
                Bisa diandalkan dalam tim
              </h4>
              <p className="text-gray-300 text-sm leading-relaxed">
                berusaha membantu semampunya dan tidak nganggur agar tidak jadi beban
              </p>
            </div>
            <div className="bg-[#083c3c] border border-gray-600 p-6 text-center rounded-lg min-h-[250px] flex flex-col justify-center md:col-span-2 lg:col-span-1">
              <h4 className="text-white font-bold text-lg mb-4">
                Rajin jika diperlukan
              </h4>
              <p className="text-gray-300 text-sm leading-relaxed">
                saya akan sangat overpower jika kekuatan malas saya dihilangkan, that great
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* History Section */}
      <section className="bg-[#1A453B] py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-start gap-8 lg:gap-16">
            {/* Left Side */}
            <div className="flex-1">
              <div className="text-yellow-400 font-mono text-base md:text-lg mb-4">
                My kisah
              </div>
              <div className="text-white mb-6">
                <h2 className="text-2xl md:text-3xl font-bold mb-2">
                  cerita saya dari tahun ke tahun
                </h2>
                <h3 className="text-lg md:text-xl">2008-2025</h3>
              </div>
              <hr className="border-t-4 border-amber-400 w-20 rounded-full mb-6" />
              <p className="text-white text-sm md:text-base mb-8 leading-relaxed">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod. Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center gap-4 mb-8">
                <Image
                  src="/gambarlah/Dek8.JPG"
                  alt="fotowee"
                  width={98}
                  height={98}
                  className="rounded-full w-[80px] h-[80px] md:w-[98px] md:h-[98px] object-cover"
                />
                <div className="text-center sm:text-left">
                  <div className="text-yellow-400 font-bold text-lg md:text-xl mb-2">Tanggal lahir</div>
                  <div className="text-white text-sm md:text-base">21-06-2008</div>
                </div>
              </div>
            </div>

            {/* Right Side */}
            <div className="flex-1">
              <div className="text-white font-mono">
                <ul className="space-y-4 md:space-y-6 text-sm md:text-lg lg:text-xl mb-8">
                  <li>2013: saya pindah ke Bali untuk bersekolah cuyy</li>
                  <li>2015: saya masuk Sd yang full toleransi</li>
                  <li>2021: saya menginjak masa ESEMPE</li>
                  <li>2024: lulus dan masuk SMK Telkom Malang</li>
                  <li>Now: Belajar untuk terus hidup</li>
                </ul>
                <button className="w-full sm:w-auto px-8 py-4 rounded-xl bg-yellow-400 text-black font-bold hover:bg-yellow-500 transition-colors">
                  Donate me
                </button>
              </div>
            </div>
          </div>

          {/* Message Section - Made Responsive */}
          <div className="mt-16 md:mt-20 max-w-6xl mx-auto">
            <div className="flex flex-col lg:flex-row items-center justify-center gap-6 lg:gap-8 border border-gray-600 rounded-lg p-6 md:p-8">
              <div className="text-white font-bold text-xl md:text-2xl text-center lg:text-left">
                Silahkan tinggalkan pesan
              </div>
              <div className="flex-1 w-full max-w-md">
                <textarea 
                  placeholder="Tulis pesan disini" 
                  className="border-2 border-gray-200 bg-white text-gray-700 p-4 w-full h-[70px] md:h-[80px] rounded resize-none"
                ></textarea>
              </div>
              <button className="bg-yellow-400 text-lg md:text-xl text-[#144501] px-6 py-4 md:px-8 md:py-5 font-bold hover:bg-yellow-500 transition-colors rounded w-full sm:w-auto min-w-[140px]">
                Send me
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
