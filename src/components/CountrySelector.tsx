import { useEffect, useRef, useState } from 'react';
import { X, Search } from 'lucide-react';

interface Country {
  code: string;
  name: string;
  flag: string;
}

const COUNTRIES: Country[] = [
  { code: 'AFG', name: 'Afganistanas', flag: '🇦🇫' },
  { code: 'ALB', name: 'Albanija', flag: '🇦🇱' },
  { code: 'DZA', name: 'Alžyras', flag: '🇩🇿' },
  { code: 'AND', name: 'Andora', flag: '🇦🇩' },
  { code: 'AGO', name: 'Angola', flag: '🇦🇴' },
  { code: 'ARG', name: 'Argentina', flag: '🇦🇷' },
  { code: 'ARM', name: 'Armėnija', flag: '🇦🇲' },
  { code: 'AUS', name: 'Australija', flag: '🇦🇺' },
  { code: 'AUT', name: 'Austrija', flag: '🇦🇹' },
  { code: 'AZE', name: 'Azerbaidžanas', flag: '🇦🇿' },
  { code: 'BHS', name: 'Bahamos', flag: '🇧🇸' },
  { code: 'BHR', name: 'Bahreinas', flag: '🇧🇭' },
  { code: 'BGD', name: 'Bangladešas', flag: '🇧🇩' },
  { code: 'BRB', name: 'Barbadosas', flag: '🇧🇧' },
  { code: 'BLR', name: 'Baltarusija', flag: '🇧🇾' },
  { code: 'BEL', name: 'Belgija', flag: '🇧🇪' },
  { code: 'BLZ', name: 'Belizas', flag: '🇧🇿' },
  { code: 'BEN', name: 'Beninas', flag: '🇧🇯' },
  { code: 'BTN', name: 'Butanas', flag: '🇧🇹' },
  { code: 'BOL', name: 'Bolivija', flag: '🇧🇴' },
  { code: 'BIH', name: 'Bosnija ir Hercegovina', flag: '🇧🇦' },
  { code: 'BWA', name: 'Botsvana', flag: '🇧🇼' },
  { code: 'BRA', name: 'Brazilija', flag: '🇧🇷' },
  { code: 'BRN', name: 'Brunėjus', flag: '🇧🇳' },
  { code: 'BGR', name: 'Bulgarija', flag: '🇧🇬' },
  { code: 'BFA', name: 'Burkina Fasas', flag: '🇧🇫' },
  { code: 'BDI', name: 'Burundis', flag: '🇧🇮' },
  { code: 'KHM', name: 'Kambodža', flag: '🇰🇭' },
  { code: 'CMR', name: 'Kamerūnas', flag: '🇨🇲' },
  { code: 'CAN', name: 'Kanada', flag: '🇨🇦' },
  { code: 'CAF', name: 'Centrinės Afrikos Respublika', flag: '🇨🇫' },
  { code: 'TCD', name: 'Čadas', flag: '🇹🇩' },
  { code: 'CHL', name: 'Čilė', flag: '🇨🇱' },
  { code: 'CHN', name: 'Kinija', flag: '🇨🇳' },
  { code: 'COL', name: 'Kolumbija', flag: '🇨🇴' },
  { code: 'COM', name: 'Komorai', flag: '🇰🇲' },
  { code: 'COG', name: 'Kongas', flag: '🇨🇬' },
  { code: 'COD', name: 'Kongo Demokratinė Respublika', flag: '🇨🇩' },
  { code: 'CRI', name: 'Kosta Rika', flag: '🇨🇷' },
  { code: 'HRV', name: 'Kroatija', flag: '🇭🇷' },
  { code: 'CUB', name: 'Kuba', flag: '🇨🇺' },
  { code: 'CYP', name: 'Kipras', flag: '🇨🇾' },
  { code: 'CZE', name: 'Čekija', flag: '🇨🇿' },
  { code: 'DNK', name: 'Danija', flag: '🇩🇰' },
  { code: 'DJI', name: 'Džibutis', flag: '🇩🇯' },
  { code: 'DOM', name: 'Dominikos Respublika', flag: '🇩🇴' },
  { code: 'ECU', name: 'Ekvadoras', flag: '🇪🇨' },
  { code: 'EGY', name: 'Egiptas', flag: '🇪🇬' },
  { code: 'SLV', name: 'Salvadoras', flag: '🇸🇻' },
  { code: 'GNQ', name: 'Pusiaujo Gvinėja', flag: '🇬🇶' },
  { code: 'ERI', name: 'Eritrėja', flag: '🇪🇷' },
  { code: 'EST', name: 'Estija', flag: '🇪🇪' },
  { code: 'ETH', name: 'Etiopija', flag: '🇪🇹' },
  { code: 'FJI', name: 'Fidžis', flag: '🇫🇯' },
  { code: 'FIN', name: 'Suomija', flag: '🇫🇮' },
  { code: 'FRA', name: 'Prancūzija', flag: '🇫🇷' },
  { code: 'GAB', name: 'Gabonas', flag: '🇬🇦' },
  { code: 'GMB', name: 'Gambija', flag: '🇬🇲' },
  { code: 'GEO', name: 'Gruzija', flag: '🇬🇪' },
  { code: 'DEU', name: 'Vokietija', flag: '🇩🇪' },
  { code: 'GHA', name: 'Gana', flag: '🇬🇭' },
  { code: 'GRC', name: 'Graikija', flag: '🇬🇷' },
  { code: 'GRD', name: 'Grenada', flag: '🇬🇩' },
  { code: 'GTM', name: 'Gvatemala', flag: '🇬🇹' },
  { code: 'GIN', name: 'Gvinėja', flag: '🇬🇳' },
  { code: 'GNB', name: 'Bisau Gvinėja', flag: '🇬🇼' },
  { code: 'GUY', name: 'Gajana', flag: '🇬🇾' },
  { code: 'HTI', name: 'Haitis', flag: '🇭🇹' },
  { code: 'HND', name: 'Hondūras', flag: '🇭🇳' },
  { code: 'HUN', name: 'Vengrija', flag: '🇭🇺' },
  { code: 'ISL', name: 'Islandija', flag: '🇮🇸' },
  { code: 'IND', name: 'Indija', flag: '🇮🇳' },
  { code: 'IDN', name: 'Indonezija', flag: '🇮🇩' },
  { code: 'IRN', name: 'Iranas', flag: '🇮🇷' },
  { code: 'IRQ', name: 'Irakas', flag: '🇮🇶' },
  { code: 'IRL', name: 'Airija', flag: '🇮🇪' },
  { code: 'ISR', name: 'Izraelis', flag: '🇮🇱' },
  { code: 'ITA', name: 'Italija', flag: '🇮🇹' },
  { code: 'JAM', name: 'Jamaika', flag: '🇯🇲' },
  { code: 'JPN', name: 'Japonija', flag: '🇯🇵' },
  { code: 'JOR', name: 'Jordanija', flag: '🇯🇴' },
  { code: 'KAZ', name: 'Kazachstanas', flag: '🇰🇿' },
  { code: 'KEN', name: 'Kenija', flag: '🇰🇪' },
  { code: 'PRK', name: 'Šiaurės Korėja', flag: '🇰🇵' },
  { code: 'KOR', name: 'Pietų Korėja', flag: '🇰🇷' },
  { code: 'KWT', name: 'Kuveitas', flag: '🇰🇼' },
  { code: 'KGZ', name: 'Kirgizija', flag: '🇰🇬' },
  { code: 'LAO', name: 'Laosas', flag: '🇱🇦' },
  { code: 'LVA', name: 'Latvija', flag: '🇱🇻' },
  { code: 'LBN', name: 'Libanas', flag: '🇱🇧' },
  { code: 'LSO', name: 'Lesotas', flag: '🇱🇸' },
  { code: 'LBR', name: 'Liberija', flag: '🇱🇷' },
  { code: 'LBY', name: 'Libija', flag: '🇱🇾' },
  { code: 'LIE', name: 'Lichtenšteinas', flag: '🇱🇮' },
  { code: 'LTU', name: 'Lietuva', flag: '🇱🇹' },
  { code: 'LUX', name: 'Liuksemburgas', flag: '🇱🇺' },
  { code: 'MKD', name: 'Šiaurės Makedonija', flag: '🇲🇰' },
  { code: 'MDG', name: 'Madagaskaras', flag: '🇲🇬' },
  { code: 'MWI', name: 'Malavis', flag: '🇲🇼' },
  { code: 'MYS', name: 'Malaizija', flag: '🇲🇾' },
  { code: 'MDV', name: 'Maldyvai', flag: '🇲🇻' },
  { code: 'MLI', name: 'Malis', flag: '🇲🇱' },
  { code: 'MLT', name: 'Malta', flag: '🇲🇹' },
  { code: 'MRT', name: 'Mauritanija', flag: '🇲🇷' },
  { code: 'MUS', name: 'Mauricijus', flag: '🇲🇺' },
  { code: 'MEX', name: 'Meksika', flag: '🇲🇽' },
  { code: 'MDA', name: 'Moldova', flag: '🇲🇩' },
  { code: 'MCO', name: 'Monakas', flag: '🇲🇨' },
  { code: 'MNG', name: 'Mongolija', flag: '🇲🇳' },
  { code: 'MNE', name: 'Juodkalnija', flag: '🇲🇪' },
  { code: 'MAR', name: 'Marokas', flag: '🇲🇦' },
  { code: 'MOZ', name: 'Mozambikas', flag: '🇲🇿' },
  { code: 'MMR', name: 'Mianmaras', flag: '🇲🇲' },
  { code: 'NAM', name: 'Namibija', flag: '🇳🇦' },
  { code: 'NPL', name: 'Nepalas', flag: '🇳🇵' },
  { code: 'NLD', name: 'Nyderlandai', flag: '🇳🇱' },
  { code: 'NZL', name: 'Naujoji Zelandija', flag: '🇳🇿' },
  { code: 'NIC', name: 'Nikaragva', flag: '🇳🇮' },
  { code: 'NER', name: 'Nigeris', flag: '🇳🇪' },
  { code: 'NGA', name: 'Nigerija', flag: '🇳🇬' },
  { code: 'NOR', name: 'Norvegija', flag: '🇳🇴' },
  { code: 'OMN', name: 'Omanas', flag: '🇴🇲' },
  { code: 'PAK', name: 'Pakistanas', flag: '🇵🇰' },
  { code: 'PSE', name: 'Palestina', flag: '🇵🇸' },
  { code: 'PAN', name: 'Panama', flag: '🇵🇦' },
  { code: 'PNG', name: 'Papua Naujoji Gvinėja', flag: '🇵🇬' },
  { code: 'PRY', name: 'Paragvajus', flag: '🇵🇾' },
  { code: 'PER', name: 'Peru', flag: '🇵🇪' },
  { code: 'PHL', name: 'Filipinai', flag: '🇵🇭' },
  { code: 'POL', name: 'Lenkija', flag: '🇵🇱' },
  { code: 'PRT', name: 'Portugalija', flag: '🇵🇹' },
  { code: 'QAT', name: 'Kataras', flag: '🇶🇦' },
  { code: 'ROU', name: 'Rumunija', flag: '🇷🇴' },
  { code: 'RUS', name: 'Rusija', flag: '🇷🇺' },
  { code: 'RWA', name: 'Ruanda', flag: '🇷🇼' },
  { code: 'KNA', name: 'Sent Kitsas ir Nevis', flag: '🇰🇳' },
  { code: 'LCA', name: 'Sent Lusija', flag: '🇱🇨' },
  { code: 'VCT', name: 'Sent Vinsentas ir Grenadinai', flag: '🇻🇨' },
  { code: 'WSM', name: 'Samoa', flag: '🇼🇸' },
  { code: 'SMR', name: 'San Marinas', flag: '🇸🇲' },
  { code: 'SAU', name: 'Saudo Arabija', flag: '🇸🇦' },
  { code: 'SEN', name: 'Senegalas', flag: '🇸🇳' },
  { code: 'SRB', name: 'Serbija', flag: '🇷🇸' },
  { code: 'SLE', name: 'Siera Leonė', flag: '🇸🇱' },
  { code: 'SGP', name: 'Singapūras', flag: '🇸🇬' },
  { code: 'SVK', name: 'Slovakija', flag: '🇸🇰' },
  { code: 'SVN', name: 'Slovėnija', flag: '🇸🇮' },
  { code: 'SLB', name: 'Saliamono Salos', flag: '🇸🇧' },
  { code: 'SOM', name: 'Somalis', flag: '🇸🇴' },
  { code: 'ZAF', name: 'Pietų Afrika', flag: '🇿🇦' },
  { code: 'SSD', name: 'Pietų Sudanas', flag: '🇸🇸' },
  { code: 'ESP', name: 'Ispanija', flag: '🇪🇸' },
  { code: 'LKA', name: 'Šri Lanka', flag: '🇱🇰' },
  { code: 'SDN', name: 'Sudanas', flag: '🇸🇩' },
  { code: 'SUR', name: 'Surinamas', flag: '🇸🇷' },
  { code: 'SWE', name: 'Švedija', flag: '🇸🇪' },
  { code: 'CHE', name: 'Šveicarija', flag: '🇨🇭' },
  { code: 'SYR', name: 'Sirija', flag: '🇸🇾' },
  { code: 'TWN', name: 'Taivanas', flag: '🇹🇼' },
  { code: 'TJK', name: 'Tadžikistanas', flag: '🇹🇯' },
  { code: 'TZA', name: 'Tanzanija', flag: '🇹🇿' },
  { code: 'THA', name: 'Tailandas', flag: '🇹🇭' },
  { code: 'TLS', name: 'Rytų Timoras', flag: '🇹🇱' },
  { code: 'TGO', name: 'Togas', flag: '🇹🇬' },
  { code: 'TON', name: 'Tonga', flag: '🇹🇴' },
  { code: 'TTO', name: 'Trinidadas ir Tobagas', flag: '🇹🇹' },
  { code: 'TUN', name: 'Tunisas', flag: '🇹🇳' },
  { code: 'TUR', name: 'Turkija', flag: '🇹🇷' },
  { code: 'TKM', name: 'Turkmėnistanas', flag: '🇹🇲' },
  { code: 'UGA', name: 'Uganda', flag: '🇺🇬' },
  { code: 'UKR', name: 'Ukraina', flag: '🇺🇦' },
  { code: 'ARE', name: 'Jungtiniai Arabų Emyratai', flag: '🇦🇪' },
  { code: 'GBR', name: 'Jungtinė Karalystė', flag: '🇬🇧' },
  { code: 'USA', name: 'Jungtinės Amerikos Valstijos', flag: '🇺🇸' },
  { code: 'URY', name: 'Urugvajus', flag: '🇺🇾' },
  { code: 'UZB', name: 'Uzbekistanas', flag: '🇺🇿' },
  { code: 'VUT', name: 'Vanuatu', flag: '🇻🇺' },
  { code: 'VAT', name: 'Vatikanas', flag: '🇻🇦' },
  { code: 'VEN', name: 'Venesuela', flag: '🇻🇪' },
  { code: 'VNM', name: 'Vietnamas', flag: '🇻🇳' },
  { code: 'YEM', name: 'Jemenas', flag: '🇾🇪' },
  { code: 'ZMB', name: 'Zambija', flag: '🇿🇲' },
  { code: 'ZWE', name: 'Zimbabvė', flag: '🇿🇼' },
];

interface CountrySelectorProps {
  onSelect: (country: Country) => void;
  onClose: () => void;
  selectedCountries?: string[];
}

export default function CountrySelector({ onSelect, onClose, selectedCountries = [] }: CountrySelectorProps) {
  const [search, setSearch] = useState('');
  const [filteredCountries, setFilteredCountries] = useState(COUNTRIES);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    searchInputRef.current?.focus();
  }, []);

  useEffect(() => {
    const searchLower = search.toLowerCase();
    const filtered = COUNTRIES.filter(country =>
      country.name.toLowerCase().includes(searchLower) ||
      country.code.toLowerCase().includes(searchLower)
    );
    setFilteredCountries(filtered);
  }, [search]);

  const handleSelect = (country: Country) => {
    onSelect(country);
    setSearch('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-auto">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />

      <div className="relative bg-[#0a1428] border border-white/10 rounded-3xl shadow-2xl w-96 max-h-[600px] flex flex-col overflow-hidden">
        <div className="flex-shrink-0 p-6 border-b border-white/10">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-white font-light text-lg tracking-wide">Pasirinkite šalį</h2>
            <button
              onClick={onClose}
              className="p-1.5 hover:bg-white/10 rounded-lg transition-colors"
            >
              <X size={20} className="text-white/60" />
            </button>
          </div>

          <div className="relative">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40 pointer-events-none" />
            <input
              ref={searchInputRef}
              type="text"
              placeholder="Įveskite šalies pavadinimą..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-white/15 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-blue-400/50 focus:bg-white/10 transition-all"
            />
          </div>
        </div>

        <div
          ref={scrollContainerRef}
          className="flex-1 overflow-y-auto"
        >
          <div className="p-2">
            {filteredCountries.length > 0 ? (
              filteredCountries.map((country) => (
                <button
                  key={country.code}
                  onClick={() => handleSelect(country)}
                  disabled={selectedCountries.includes(country.code)}
                  className="w-full px-4 py-3 text-left flex items-center gap-3 rounded-lg hover:bg-white/10 transition-colors disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-transparent"
                >
                  <span className="text-2xl leading-none">{country.flag}</span>
                  <span className="text-white/80 flex-1">{country.name}</span>
                  {selectedCountries.includes(country.code) && (
                    <span className="text-xs text-white/30">pridėta</span>
                  )}
                </button>
              ))
            ) : (
              <div className="py-8 text-center text-white/40">
                Šalių nerasta
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
