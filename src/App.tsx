import { Phone, Mail, MapPin, Wrench, Settings, CheckCircle2, Menu, X, MapPinned, Facebook } from 'lucide-react';
import { useState, useEffect } from 'react';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const controlNavbar = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY < 10) {
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', controlNavbar);
    return () => window.removeEventListener('scroll', controlNavbar);
  }, [lastScrollY]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 120;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setIsMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className={`fixed left-0 right-0 bg-white shadow-md z-50 transition-transform duration-300 ${isVisible ? 'top-0' : '-top-32'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-1">
            <div className="flex justify-between items-center">
              {/* Logo */}
              <img
                src="/Minimalist Garage Door Company Logo.png"
                alt="RIMA Poorten Logo"
                className="h-52 sm:h-56 w-auto cursor-pointer -my-6"
                onClick={() => scrollToSection('home')}
              />

              {/* Right Side - Contact Info and Navigation */}
              <div className="hidden lg:flex flex-col items-end space-y-3">
                {/* Top Row - Contact Info + Button */}
                <div className="flex items-center space-x-6">
                  <a href="mailto:info@rima-poorten.be" className="flex items-center text-gray-700 hover:text-[#FF6B6B] transition-colors text-sm">
                    <Mail size={18} className="mr-2" />
                    <span>info@rima-poorten.be</span>
                  </a>
                  <a href="tel:0471613375" className="flex items-center text-gray-700 hover:text-[#FF6B6B] transition-colors text-sm">
                    <Phone size={18} className="mr-2" />
                    <span>0471 61 33 75</span>
                  </a>
                  <a
                    href="https://www.facebook.com/p/Rien-Martens-BV-Sectionale-Poorten-61550960369642/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#1877F2] text-white px-4 py-2 rounded-lg hover:bg-[#0e5fc7] transition-colors font-medium text-sm shadow-md flex items-center space-x-2"
                    aria-label="Volg ons op Facebook"
                  >
                    <Facebook size={20} />
                    <span>Facebook</span>
                  </a>
                </div>

                {/* Bottom Row - Navigation */}
                <nav className="flex space-x-8">
                  <button onClick={() => scrollToSection('home')} className="text-gray-700 hover:text-[#FF6B6B] transition-colors font-medium">
                    Home
                  </button>
                  <button onClick={() => scrollToSection('diensten')} className="text-gray-700 hover:text-[#FF6B6B] transition-colors font-medium">
                    Wat wij doen
                  </button>
                  <button onClick={() => scrollToSection('werkgebied')} className="text-gray-700 hover:text-[#FF6B6B] transition-colors font-medium">
                    Werkgebied
                  </button>
                  <button onClick={() => scrollToSection('realisaties')} className="text-gray-700 hover:text-[#FF6B6B] transition-colors font-medium">
                    Realisaties
                  </button>
                  <button onClick={() => scrollToSection('contact')} className="text-gray-700 hover:text-[#FF6B6B] transition-colors font-medium">
                    Contact
                  </button>
                </nav>
              </div>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="lg:hidden text-gray-700"
              >
                {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>

            {/* Mobile Navigation */}
            {isMenuOpen && (
              <nav className="lg:hidden pt-4 mt-4 border-t border-gray-200 space-y-3">
                <a href="mailto:info@rima-poorten.be" className="flex items-center text-gray-700 hover:text-[#FF6B6B] transition-colors text-sm py-2">
                  <Mail size={18} className="mr-2" />
                  <span>info@rima-poorten.be</span>
                </a>
                <a href="tel:0471613375" className="flex items-center text-gray-700 hover:text-[#FF6B6B] transition-colors text-sm py-2">
                  <Phone size={18} className="mr-2" />
                  <span>0471 61 33 75</span>
                </a>
                <button onClick={() => scrollToSection('home')} className="block w-full text-left text-gray-700 hover:text-[#FF6B6B] transition-colors font-medium py-2">
                  Home
                </button>
                <button onClick={() => scrollToSection('diensten')} className="block w-full text-left text-gray-700 hover:text-[#FF6B6B] transition-colors font-medium py-2">
                  Wat wij doen
                </button>
                <button onClick={() => scrollToSection('werkgebied')} className="block w-full text-left text-gray-700 hover:text-[#FF6B6B] transition-colors font-medium py-2">
                  Werkgebied
                </button>
                <button onClick={() => scrollToSection('realisaties')} className="block w-full text-left text-gray-700 hover:text-[#FF6B6B] transition-colors font-medium py-2">
                  Realisaties
                </button>
                <button onClick={() => scrollToSection('contact')} className="block w-full text-left text-gray-700 hover:text-[#FF6B6B] transition-colors font-medium py-2">
                  Contact
                </button>
                <a
                  href="https://www.facebook.com/p/Rien-Martens-BV-Sectionale-Poorten-61550960369642/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center space-x-2 bg-[#1877F2] text-white px-6 py-2.5 rounded-lg hover:bg-[#0e5fc7] transition-colors font-medium"
                  aria-label="Volg ons op Facebook"
                >
                  <Facebook size={20} />
                  <span>Volg ons op Facebook</span>
                </a>
              </nav>
            )}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="pt-40 md:pt-48 pb-20 bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                Expert in Sectionale Poorten
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Plaatsing, herstelling en onderhoud van garagepoorten voor particulieren en bedrijven.
              </p>
              <a
                href="mailto:info@rima-poorten.be"
                className="inline-block bg-[#FF6B6B] text-white px-8 py-4 rounded-lg hover:bg-[#FF5252] transition-all font-medium text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                Mail nu voor gratis offerte
              </a>
            </div>
            <div className="relative">
              <img
                src="/473682380_122224602482032012_7804853202660057072_n.jpg"
                alt="RIMA Poorten - Sectionale poorten installatie"
                className="rounded-2xl shadow-2xl w-full object-cover h-[500px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="diensten" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-4">
            Wat wij doen
          </h2>
          <p className="text-center text-gray-600 mb-16 max-w-2xl mx-auto">
            RIMA Poorten biedt professionele diensten voor al uw sectionale poorten
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Service 1 */}
            <div className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all border border-gray-100">
              <div className="bg-[#FF6B6B] w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                <CheckCircle2 className="text-white" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Installatie van sectionale poorten</h3>
              <p className="text-gray-600 leading-relaxed">
                Plaatsing van kwalitatieve poorten op maat van jouw woning of bedrijf. Wij zorgen voor een perfecte installatie met oog voor detail.
              </p>
            </div>

            {/* Service 2 */}
            <div className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all border border-gray-100">
              <div className="bg-[#FF6B6B] w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                <Wrench className="text-white" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Herstelling</h3>
              <p className="text-gray-600 leading-relaxed">
                Snelle, betrouwbare herstellingen van veren, motoren of panelen. Wij komen snel ter plaatse en lossen elk probleem op.
              </p>
            </div>

            {/* Service 3 */}
            <div className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all border border-gray-100">
              <div className="bg-[#FF6B6B] w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                <Settings className="text-white" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Onderhoud</h3>
              <p className="text-gray-600 leading-relaxed">
                Periodiek onderhoud voor maximale levensduur en storingsvrije werking. Preventief onderhoud bespaart u kosten op lange termijn.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Service Area Section */}
      <section id="werkgebied" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Werkgebied
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Sectionale poorten in West-Vlaanderen, Oost-Vlaanderen en Antwerpen - Specialist in garagepoorten voor particulieren en bedrijven
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Garagepoorten West-Vlaanderen</h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  RIMA Poorten is uw betrouwbare partner voor de installatie, herstelling en onderhoud van sectionale poorten in heel West-Vlaanderen. Met jarenlange ervaring in de regio bieden wij professionele diensten voor garagepoorten, industriële poorten en bedrijfspoorten.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  Of u nu in Brugge, Kortrijk, Oostende, Roeselare, Ieper of omstreken woont, onze vakkundige monteurs staan klaar om u te helpen met kwalitatieve sectionale poorten die perfect passen bij uw woning of bedrijf.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Garagepoorten Antwerpen</h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  In de provincie Antwerpen verzorgen we eveneens de volledige service voor uw sectionale poorten. Van Antwerpen-stad tot Mechelen, van Turnhout tot Lier - RIMA Poorten staat voor u klaar met vakkundige installatie en betrouwbare herstellingen.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  Wij bieden maatwerk oplossingen die perfect aansluiten bij uw specifieke situatie en budget.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Garagepoorten Oost-Vlaanderen</h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  Ook in Oost-Vlaanderen bent u aan het juiste adres voor alle werkzaamheden aan uw sectionale poort. Van Gent tot Aalst, van Sint-Niklaas tot Oudenaarde - RIMA Poorten verzorgt de plaatsing van nieuwe garagepoorten en de herstelling van bestaande installaties.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  Wij werken met hoogwaardige materialen en bieden een uitgebreide service die volledig op maat is van uw specifieke behoeften en budget. Ook daarbuiten is alles bespreekbaar.
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-xl shadow-lg border border-gray-100">
                <div className="flex items-start space-x-4 mb-6">
                  <div className="bg-[#FF6B6B] w-14 h-14 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPinned className="text-white" size={28} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Lokale Expertise en Kennis</h3>
                    <p className="text-gray-600 leading-relaxed">
                      Met jarenlange ervaring in West-Vlaanderen, Oost-Vlaanderen en Antwerpen kennen we de lokale bouwvoorschriften, klimaatomstandigheden en specifieke eisen voor sectionale poorten in uw regio. Dit stelt ons in staat om u het beste advies te geven voor duurzame en veilige garagepoorten.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-xl shadow-lg border border-gray-100">
                <div className="flex items-start space-x-4 mb-6">
                  <div className="bg-[#FF6B6B] w-14 h-14 rounded-lg flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 className="text-white" size={28} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Snelle Service en Spoedinterventie</h3>
                    <p className="text-gray-600 leading-relaxed">
                      Door onze strategische ligging kunnen we snel ter plaatse zijn voor dringende herstellingen aan uw garagepoort. Bij spoedgevallen streven we ernaar om binnen 24 uur bij u te zijn voor een snelle en professionele interventie.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-xl shadow-lg border border-gray-100">
                <div className="flex items-start space-x-4 mb-6">
                  <div className="bg-[#FF6B6B] w-14 h-14 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Settings className="text-white" size={28} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Vakmanschap en Betrouwbaarheid</h3>
                    <p className="text-gray-600 leading-relaxed">
                      Onze tevreden klanten in West-Vlaanderen, Oost-Vlaanderen en Antwerpen getuigen van onze kwaliteit en betrouwbaarheid. Wij staan voor eerlijke prijzen, transparante communicatie en vakmanschap van het hoogste niveau bij elke installatie en herstelling.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-16 bg-gradient-to-br from-[#FF6B6B]/5 to-[#FF6B6B]/10 p-8 rounded-xl border border-[#FF6B6B]/20">
            <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">Sectionale Poorten voor Elke Toepassing</h3>
            <p className="text-gray-600 leading-relaxed text-center max-w-4xl mx-auto mb-6">
              Of u nu een particuliere garagepoort zoekt voor uw woning, een bedrijfspoort voor uw magazijn, of een industriële poort voor uw productiehal - RIMA Poorten heeft de expertise en ervaring om uw project tot een succes te maken. Wij leveren en installeren sectionale poorten in verschillende materialen, kleuren en afmetingen, allemaal op maat van uw wensen.
            </p>
            <div className="text-center">
              <a
                href="tel:0471613375"
                className="inline-block bg-[#FF6B6B] text-white px-8 py-4 rounded-lg hover:bg-[#FF5252] transition-all font-medium text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                Bel vandaag nog voor een vrijblijvende offerte
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Realisaties Section */}
      <section id="realisaties" className="py-20 bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-4">
            Realisaties
          </h2>
          <p className="text-center text-gray-600 mb-16 max-w-2xl mx-auto">
            Een overzicht van onze recente projecten en installaties
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all">
              <img
                src="/werf te Evergem.jpg"
                alt="Werf te Evergem"
                className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                <p className="text-white font-semibold text-lg">Werf te Evergem</p>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all">
              <img
                src="/dockshelters - Heule.jpg"
                alt="Dockshelters te Heule"
                className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                <p className="text-white font-semibold text-lg">Dockshelters te Heule</p>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all">
              <img
                src="/sectionale poort - Antwerpen.jpg"
                alt="Sectionale poort te Antwerpen"
                className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                <p className="text-white font-semibold text-lg">Sectionale poort te Antwerpen</p>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all">
              <img
                src="/zeebrugge.jpg"
                alt="Werf te Zeebrugge"
                className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                <p className="text-white font-semibold text-lg">Werf te Zeebrugge</p>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all">
              <img
                src="/garagepoorte te Maldegem.jpg"
                alt="Garagepoort te Maldegem"
                className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                <p className="text-white font-semibold text-lg">Garagepoort te Maldegem</p>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all">
              <img
                src="/Hooglede copy.jpg"
                alt="Werf te Hooglede"
                className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                <p className="text-white font-semibold text-lg">Werf te Hooglede</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Neem contact op
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Bel ons voor een gratis offerte of advies op maat
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Info Cards */}
            <div className="space-y-6">
              {/* Phone Card */}
              <a
                href="tel:0471613375"
                className="block bg-gradient-to-br from-gray-50 to-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all border border-gray-100 group"
              >
                <div className="flex items-center space-x-6">
                  <div className="bg-[#FF6B6B] w-16 h-16 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <Phone className="text-white" size={32} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Bel ons direct</h3>
                    <p className="text-2xl text-[#FF6B6B] font-semibold">0471 61 33 75</p>
                    <p className="text-gray-600 mt-1">Klik om te bellen</p>
                  </div>
                </div>
              </a>

              {/* Email Card */}
              <a
                href="mailto:info@rima-poorten.be"
                className="block bg-gradient-to-br from-gray-50 to-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all border border-gray-100 group"
              >
                <div className="flex items-center space-x-6">
                  <div className="bg-[#FF6B6B] w-16 h-16 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <Mail className="text-white" size={32} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Stuur ons een email</h3>
                    <p className="text-xl text-[#FF6B6B] font-semibold">info@rima-poorten.be</p>
                    <p className="text-gray-600 mt-1">Klik om email te versturen</p>
                  </div>
                </div>
              </a>

              {/* Facebook Card */}
              <a
                href="https://www.facebook.com/p/Rien-Martens-BV-Sectionale-Poorten-61550960369642/"
                target="_blank"
                rel="noopener noreferrer"
                className="block bg-gradient-to-br from-blue-50 to-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all border border-blue-100 group"
              >
                <div className="flex items-center space-x-6">
                  <div className="bg-[#1877F2] w-16 h-16 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <Facebook className="text-white" size={32} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Volg ons op Facebook</h3>
                    <p className="text-xl text-[#1877F2] font-semibold">Rien Martens BV</p>
                    <p className="text-gray-600 mt-1">Bekijk onze realisaties en updates</p>
                  </div>
                </div>
              </a>

              {/* Location Info */}
              <div className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-xl shadow-lg border border-gray-100">
                <div className="flex items-start space-x-6">
                  <div className="bg-[#FF6B6B] w-16 h-16 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="text-white" size={32} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Werkgebied</h3>
                    <p className="text-lg text-gray-700">West-Vlaanderen, Oost-Vlaanderen & Antwerpen</p>
                    <p className="text-gray-600 mt-2">Ook daarbuiten is alles bespreekbaar</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Werkgebied Map */}
            <div className="rounded-2xl overflow-hidden shadow-2xl h-full min-h-[600px] bg-gradient-to-br from-gray-50 to-white p-8 flex items-center justify-center">
              <img
                src="/Ontwerp zonder titel (3).png"
                alt="RIMA Poorten Werkgebied - West-Vlaanderen, Oost-Vlaanderen en Antwerpen"
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            <div>
              <img
                src="/Minimalist Garage Door Company Logo.png"
                alt="RIMA Poorten Logo"
                className="h-28 mb-6 brightness-0 invert"
              />
              <p className="text-gray-400 leading-relaxed">
                Expert in sectionale poorten. Installatie, herstelling en onderhoud voor particulieren en bedrijven.
              </p>
            </div>

            <div>
              <h4 className="text-xl font-bold mb-6">Snelle links</h4>
              <ul className="space-y-3">
                <li>
                  <button onClick={() => scrollToSection('home')} className="text-gray-400 hover:text-[#FF6B6B] transition-colors">
                    Home
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToSection('diensten')} className="text-gray-400 hover:text-[#FF6B6B] transition-colors">
                    Wat wij doen
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToSection('werkgebied')} className="text-gray-400 hover:text-[#FF6B6B] transition-colors">
                    Werkgebied
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToSection('realisaties')} className="text-gray-400 hover:text-[#FF6B6B] transition-colors">
                    Realisaties
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToSection('contact')} className="text-gray-400 hover:text-[#FF6B6B] transition-colors">
                    Contact
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xl font-bold mb-6">Contact</h4>
              <ul className="space-y-4">
                <li>
                  <a href="tel:0471613375" className="flex items-center text-gray-400 hover:text-[#FF6B6B] transition-colors group">
                    <Phone size={20} className="mr-3 group-hover:scale-110 transition-transform" />
                    <span>0471 61 33 75</span>
                  </a>
                </li>
                <li>
                  <a href="mailto:info@rima-poorten.be" className="flex items-center text-gray-400 hover:text-[#FF6B6B] transition-colors group">
                    <Mail size={20} className="mr-3 group-hover:scale-110 transition-transform" />
                    <span>info@rima-poorten.be</span>
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xl font-bold mb-6">Volg ons</h4>
              <div className="flex space-x-4 mb-6">
                <a
                  href="https://www.facebook.com/p/Rien-Martens-BV-Sectionale-Poorten-61550960369642/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gray-800 p-3 rounded-lg hover:bg-[#1877F2] transition-all transform hover:scale-110"
                  aria-label="Volg ons op Facebook"
                >
                  <Facebook size={24} />
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center">
            <p className="text-gray-400">&copy; {new Date().getFullYear()} RIMA Poorten. Alle rechten voorbehouden.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
