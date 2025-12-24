
export interface CarBrand {
  name: string;
  logo: string; // URL or identifier for logo
  models: string[];
}

export const CAR_DATA: CarBrand[] = [
  {
    name: 'Abarth',
    logo: 'https://www.carlogos.org/car-logos/abarth-logo.png',
    models: ['500', '595', '695', '124 Spider', 'Grande Punto', 'Punto Evo']
  },
  {
    name: 'Acura',
    logo: 'https://www.carlogos.org/car-logos/acura-logo.png',
    models: ['ILX', 'MDX', 'NSX', 'RDX', 'RLX', 'TLX', 'Integra', 'TSX', 'TL', 'RL', 'RSX', 'ZDX']
  },
  {
    name: 'Alfa Romeo',
    logo: 'https://www.carlogos.org/car-logos/alfa-romeo-logo.png',
    models: ['Giulia', 'Stelvio', '4C', 'Tonale', 'Giulietta', 'Mito', '159', 'Brera', 'Spider', 'GT', '147', '156', '166']
  },
  {
    name: 'Alpine',
    logo: 'https://www.carlogos.org/car-logos/alpine-logo.png',
    models: ['A110']
  },
  {
    name: 'Aston Martin',
    logo: 'https://www.carlogos.org/car-logos/aston-martin-logo.png',
    models: ['DB11', 'DBS', 'DBX', 'Vantage', 'Vanquish', 'Rapide', 'DB9', 'V8 Vantage', 'Virage', 'Cygnet', 'One-77']
  },
  {
    name: 'Audi',
    logo: 'https://www.carlogos.org/car-logos/audi-logo.png',
    models: ['A1', 'A2', 'A3', 'A4', 'A5', 'A6', 'A7', 'A8', 'Q2', 'Q3', 'Q4 e-tron', 'Q5', 'Q7', 'Q8', 'TT', 'R8', 'e-tron', 'RS3', 'RS4', 'RS5', 'RS6', 'RS7', 'S3', 'S4', 'S5', 'S6', 'S8']
  },
  {
    name: 'Bentley',
    logo: 'https://www.carlogos.org/car-logos/bentley-logo.png',
    models: ['Bentayga', 'Continental GT', 'Flying Spur', 'Mulsanne', 'Arnage', 'Azure', 'Brooklands']
  },
  {
    name: 'BMW',
    logo: 'https://www.carlogos.org/car-logos/bmw-logo.png',
    models: ['1 Series', '2 Series', '3 Series', '4 Series', '5 Series', '6 Series', '7 Series', '8 Series', 'X1', 'X2', 'X3', 'X4', 'X5', 'X6', 'X7', 'Z3', 'Z4', 'Z8', 'i3', 'i4', 'i7', 'i8', 'iX', 'iX3', 'M1', 'M2', 'M3', 'M4', 'M5', 'M6', 'M8']
  },
  {
    name: 'Bugatti',
    logo: 'https://www.carlogos.org/car-logos/bugatti-logo.png',
    models: ['Chiron', 'Veyron', 'Divo', 'Centodieci', 'Mistral', 'Bolide']
  },
  {
    name: 'Buick',
    logo: 'https://www.carlogos.org/car-logos/buick-logo.png',
    models: ['Enclave', 'Encore', 'Encore GX', 'Envision', 'LaCrosse', 'Regal', 'Verano', 'Lucerne', 'Rainier', 'Rendezvous', 'Terraza']
  },
  {
    name: 'BYD',
    logo: 'https://www.carlogos.org/car-logos/byd-logo.png',
    models: ['Atto 3', 'Han', 'Tang', 'Dolphin', 'Seal', 'Song', 'Qin', 'Seagull']
  },
  {
    name: 'Cadillac',
    logo: 'https://www.carlogos.org/car-logos/cadillac-logo.png',
    models: ['CT4', 'CT5', 'CT6', 'Escalade', 'XT4', 'XT5', 'XT6', 'ATS', 'CTS', 'SRX', 'XTS', 'DTS', 'STS', 'LYRIQ', 'ELR']
  },
  {
    name: 'Chevrolet',
    logo: 'https://www.carlogos.org/car-logos/chevrolet-logo.png',
    models: ['Blazer', 'Bolt', 'Camaro', 'Colorado', 'Corvette', 'Equinox', 'Malibu', 'Silverado', 'Suburban', 'Tahoe', 'Traverse', 'Trax', 'Spark', 'Cruze', 'Impala', 'Volt', 'Sonic', 'Aveo', 'Avalanche', 'Captiva', 'HHR', 'Trailblazer']
  },
  {
    name: 'Chrysler',
    logo: 'https://www.carlogos.org/car-logos/chrysler-logo.png',
    models: ['300', 'Pacifica', 'Voyager', '200', 'Town & Country', 'PT Cruiser', 'Crossfire', 'Sebring', 'Aspen']
  },
  {
    name: 'Citroen',
    logo: 'https://www.carlogos.org/car-logos/citroen-logo.png',
    models: ['C1', 'C2', 'C3', 'C4', 'C5', 'C6', 'C8', 'DS3', 'DS4', 'DS5', 'Berlingo', 'Picasso', 'Cactus', 'Ami']
  },
  {
    name: 'Cupra',
    logo: 'https://www.carlogos.org/car-logos/cupra-logo.png',
    models: ['Formentor', 'Leon', 'Ateca', 'Born', 'Tavascan']
  },
  {
    name: 'Dacia',
    logo: 'https://www.carlogos.org/car-logos/dacia-logo.png',
    models: ['Duster', 'Sandero', 'Logan', 'Jogger', 'Spring', 'Lodgy', 'Dokker']
  },
  {
    name: 'Daewoo',
    logo: 'https://www.carlogos.org/car-logos/daewoo-logo.png',
    models: ['Matiz', 'Lanos', 'Nubira', 'Leganza', 'Kalos', 'Lacetti']
  },
  {
    name: 'Daihatsu',
    logo: 'https://www.carlogos.org/car-logos/daihatsu-logo.png',
    models: ['Terios', 'Sirion', 'Copen', 'Materia', 'Cuore']
  },
  {
    name: 'Dodge',
    logo: 'https://www.carlogos.org/car-logos/dodge-logo.png',
    models: ['Challenger', 'Charger', 'Durango', 'Hornet', 'Journey', 'Dart', 'Viper', 'Grand Caravan', 'Avenger', 'Magnum', 'Nitro', 'Caliber', 'Ram 1500', 'Dakota', 'Stratus']
  },
  {
    name: 'DS Automobiles',
    logo: 'https://www.carlogos.org/car-logos/ds-logo.png',
    models: ['DS 3', 'DS 4', 'DS 7 Crossback', 'DS 9']
  },
  {
    name: 'Ferrari',
    logo: 'https://www.carlogos.org/car-logos/ferrari-logo.png',
    models: ['488', '812', 'F8', 'Portofino', 'Roma', 'SF90', '296 GTB', 'Purosangue', '458', 'California', 'Enzo', 'LaFerrari', 'F430', '599 GTB', '612 Scaglietti', '360 Modena', '550 Maranello']
  },
  {
    name: 'Fiat',
    logo: 'https://www.carlogos.org/car-logos/fiat-logo.png',
    models: ['500', '500X', '500L', 'Panda', 'Tipo', '124 Spider', 'Punto', 'Bravo', 'Stilo', 'Multipla', 'Doblo', 'Idea', 'Croma', 'Sedici']
  },
  {
    name: 'Ford',
    logo: 'https://www.carlogos.org/car-logos/ford-logo.png',
    models: ['Bronco', 'Edge', 'Escape', 'Expedition', 'Explorer', 'F-150', 'F-250', 'Fiesta', 'Focus', 'Fusion', 'Mustang', 'Ranger', 'Transit', 'Mach-E', 'EcoSport', 'Flex', 'Taurus', 'Mondeo', 'Galaxy', 'S-Max', 'Kuga', 'Puma', 'GT', 'Crown Victoria', 'Excursion']
  },
  {
    name: 'Genesis',
    logo: 'https://www.carlogos.org/car-logos/genesis-logo.png',
    models: ['G70', 'G80', 'G90', 'GV60', 'GV70', 'GV80']
  },
  {
    name: 'GMC',
    logo: 'https://www.carlogos.org/car-logos/gmc-logo.png',
    models: ['Acadia', 'Canyon', 'Sierra', 'Terrain', 'Yukon', 'Hummer EV', 'Savana', 'Envoy']
  },
  {
    name: 'Holden',
    logo: 'https://www.carlogos.org/car-logos/holden-logo.png',
    models: ['Commodore', 'Astra', 'Barina', 'Colorado', 'Captiva', 'Cruze', 'Monaro']
  },
  {
    name: 'Honda',
    logo: 'https://www.carlogos.org/car-logos/honda-logo.png',
    models: ['Accord', 'Civic', 'CR-V', 'Fit', 'HR-V', 'Insight', 'Odyssey', 'Passport', 'Pilot', 'Ridgeline', 'S2000', 'Element', 'Crosstour', 'Prelude', 'Jazz', 'City', 'Legend', 'NSX', 'FR-V', 'Stream']
  },
  {
    name: 'Hummer',
    logo: 'https://www.carlogos.org/car-logos/hummer-logo.png',
    models: ['H1', 'H2', 'H3']
  },
  {
    name: 'Hyundai',
    logo: 'https://www.carlogos.org/car-logos/hyundai-logo.png',
    models: ['Accent', 'Elantra', 'Ioniq', 'Ioniq 5', 'Ioniq 6', 'Kona', 'Palisade', 'Santa Fe', 'Sonata', 'Tucson', 'Veloster', 'Venue', 'Genesis', 'Azera', 'Tiburon', 'Getz', 'i10', 'i20', 'i30', 'i40', 'ix20', 'ix35', 'Terracan', 'Coupe']
  },
  {
    name: 'Infiniti',
    logo: 'https://www.carlogos.org/car-logos/infiniti-logo.png',
    models: ['Q50', 'Q60', 'QX50', 'QX55', 'QX60', 'QX80', 'G35', 'G37', 'FX35', 'M35', 'EX35', 'QX30', 'Q70', 'IPL G']
  },
  {
    name: 'Isuzu',
    logo: 'https://www.carlogos.org/car-logos/isuzu-logo.png',
    models: ['D-Max', 'MU-X', 'Trooper', 'Rodeo']
  },
  {
    name: 'Jaguar',
    logo: 'https://www.carlogos.org/car-logos/jaguar-logo.png',
    models: ['E-Pace', 'F-Pace', 'F-Type', 'I-Pace', 'XE', 'XF', 'XJ', 'XK', 'S-Type', 'X-Type']
  },
  {
    name: 'Jeep',
    logo: 'https://www.carlogos.org/car-logos/jeep-logo.png',
    models: ['Cherokee', 'Compass', 'Gladiator', 'Grand Cherokee', 'Renegade', 'Wrangler', 'Patriot', 'Liberty', 'Commander', 'Grand Wagoneer']
  },
  {
    name: 'Kia',
    logo: 'https://www.carlogos.org/car-logos/kia-logo.png',
    models: ['EV6', 'EV9', 'Forte', 'K5', 'Niro', 'Rio', 'Seltos', 'Sorento', 'Soul', 'Sportage', 'Stinger', 'Telluride', 'Optima', 'Cadenza', 'Sedona', 'Ceed', 'Picanto', 'Venga', 'Carens', 'Magentis']
  },
  {
    name: 'Lamborghini',
    logo: 'https://www.carlogos.org/car-logos/lamborghini-logo.png',
    models: ['Aventador', 'Huracan', 'Urus', 'Gallardo', 'Murcielago', 'Revuelto', 'Sian', 'Reventon']
  },
  {
    name: 'Lancia',
    logo: 'https://www.carlogos.org/car-logos/lancia-logo.png',
    models: ['Ypsilon', 'Delta', 'Musa', 'Thesis', 'Phedra']
  },
  {
    name: 'Land Rover',
    logo: 'https://www.carlogos.org/car-logos/land-rover-logo.png',
    models: ['Defender', 'Discovery', 'Discovery Sport', 'Range Rover', 'Range Rover Evoque', 'Range Rover Sport', 'Range Rover Velar', 'Freelander']
  },
  {
    name: 'Lexus',
    logo: 'https://www.carlogos.org/car-logos/lexus-logo.png',
    models: ['ES', 'GS', 'GX', 'IS', 'LC', 'LS', 'LX', 'NX', 'RC', 'RX', 'UX', 'SC', 'CT', 'LFA', 'RZ']
  },
  {
    name: 'Lincoln',
    logo: 'https://www.carlogos.org/car-logos/lincoln-logo.png',
    models: ['Aviator', 'Corsair', 'Nautilus', 'Navigator', 'MKZ', 'Continental', 'MKX', 'MKS', 'Town Car', 'LS', 'Zephyr']
  },
  {
    name: 'Lotus',
    logo: 'https://www.carlogos.org/car-logos/lotus-logo.png',
    models: ['Elise', 'Exige', 'Evora', 'Emira', 'Eletre', 'Europa S']
  },
  {
    name: 'Lucid',
    logo: 'https://www.carlogos.org/car-logos/lucid-logo.png',
    models: ['Air', 'Gravity']
  },
  {
    name: 'Maserati',
    logo: 'https://www.carlogos.org/car-logos/maserati-logo.png',
    models: ['Ghibli', 'Levante', 'MC20', 'Quattroporte', 'Grecale', 'GranTurismo', 'GranCabrio', 'Spyder', 'Coupe']
  },
  {
    name: 'Maybach',
    logo: 'https://www.carlogos.org/car-logos/maybach-logo.png',
    models: ['57', '62', 'S-Class', 'GLS-Class']
  },
  {
    name: 'Mazda',
    logo: 'https://www.carlogos.org/car-logos/mazda-logo.png',
    models: ['CX-3', 'CX-30', 'CX-5', 'CX-50', 'CX-7', 'CX-9', 'CX-90', 'Mazda2', 'Mazda3', 'Mazda5', 'Mazda6', 'MX-5 Miata', 'RX-8', 'MPV', 'Tribute', 'BT-50']
  },
  {
    name: 'McLaren',
    logo: 'https://www.carlogos.org/car-logos/mclaren-logo.png',
    models: ['570S', '720S', 'GT', 'Artura', 'P1', 'Senna', '650S', '675LT', 'MP4-12C', 'Elva']
  },
  {
    name: 'Mercedes-Benz',
    logo: 'https://www.carlogos.org/car-logos/mercedes-benz-logo.png',
    models: ['A-Class', 'B-Class', 'C-Class', 'E-Class', 'S-Class', 'CLA', 'CLS', 'GLA', 'GLB', 'GLC', 'GLE', 'GLS', 'G-Class', 'SL', 'SLK', 'SLC', 'EQS', 'EQE', 'EQA', 'EQB', 'EQC', 'EQV', 'AMG GT', 'SLS AMG', 'R-Class', 'V-Class']
  },
  {
    name: 'MG',
    logo: 'https://www.carlogos.org/car-logos/mg-logo.png',
    models: ['MG3', 'MG4', 'MG5', 'MG6', 'ZS', 'HS', 'Marvel R', 'Cyberster', 'TF']
  },
  {
    name: 'MINI',
    logo: 'https://www.carlogos.org/car-logos/mini-logo.png',
    models: ['Clubman', 'Countryman', 'Hardtop', 'Convertible', 'Paceman', 'Coupe', 'Roadster']
  },
  {
    name: 'Mitsubishi',
    logo: 'https://www.carlogos.org/car-logos/mitsubishi-logo.png',
    models: ['Eclipse Cross', 'Mirage', 'Outlander', 'Outlander Sport', 'Lancer', 'Eclipse', 'Galant', 'Montero', 'Pajero', 'Asx', 'Colt', 'Grandis', 'I-Miev']
  },
  {
    name: 'Nissan',
    logo: 'https://www.carlogos.org/car-logos/nissan-logo.png',
    models: ['Altima', 'Ariya', 'Armada', 'Frontier', 'Kicks', 'Leaf', 'Maxima', 'Murano', 'Pathfinder', 'Rogue', 'Sentra', 'Titan', 'Versa', 'Z', 'GT-R', 'Xterra', 'Juke', '350Z', '370Z', 'Qashqai', 'X-Trail', 'Note', 'Micra', 'Tiida', 'Patrol', 'Navara']
  },
  {
    name: 'Opel',
    logo: 'https://www.carlogos.org/car-logos/opel-logo.png',
    models: ['Astra', 'Corsa', 'Insignia', 'Mokka', 'Grandland', 'Crossland', 'Adam', 'Zafira', 'Meriva', 'Antara', 'Cascada', 'Vectra', 'Omega', 'Karl']
  },
  {
    name: 'Pagani',
    logo: 'https://www.carlogos.org/car-logos/pagani-logo.png',
    models: ['Zonda', 'Huayra', 'Utopia']
  },
  {
    name: 'Peugeot',
    logo: 'https://www.carlogos.org/car-logos/peugeot-logo.png',
    models: ['108', '208', '308', '408', '508', '2008', '3008', '5008', 'RCZ', '107', '207', '307', '407', '607', '807', 'Partner', 'Rifter']
  },
  {
    name: 'Polestar',
    logo: 'https://www.carlogos.org/car-logos/polestar-logo.png',
    models: ['Polestar 1', 'Polestar 2', 'Polestar 3', 'Polestar 4']
  },
  {
    name: 'Pontiac',
    logo: 'https://www.carlogos.org/car-logos/pontiac-logo.png',
    models: ['G6', 'G8', 'GTO', 'Grand Prix', 'Grand Am', 'Solstice', 'Vibe', 'Aztek', 'Montana', 'Torrent']
  },
  {
    name: 'Porsche',
    logo: 'https://www.carlogos.org/car-logos/porsche-logo.png',
    models: ['911', 'Boxster', 'Cayenne', 'Cayman', 'Macan', 'Panamera', 'Taycan', 'Carrera GT', '918 Spyder', '718']
  },
  {
    name: 'Ram',
    logo: 'https://www.carlogos.org/car-logos/ram-logo.png',
    models: ['1500', '2500', '3500', 'ProMaster', 'Dakota']
  },
  {
    name: 'Renault',
    logo: 'https://www.carlogos.org/car-logos/renault-logo.png',
    models: ['Clio', 'Megane', 'Captur', 'Kadjar', 'Austral', 'Zoe', 'Twingo', 'Talisman', 'Koleos', 'Scenic', 'Espace', 'Laguna', 'Modus', 'Arkana', 'Twizy']
  },
  {
    name: 'Rivian',
    logo: 'https://www.carlogos.org/car-logos/rivian-logo.png',
    models: ['R1T', 'R1S']
  },
  {
    name: 'Rolls-Royce',
    logo: 'https://www.carlogos.org/car-logos/rolls-royce-logo.png',
    models: ['Cullinan', 'Ghost', 'Phantom', 'Wraith', 'Dawn', 'Spectre']
  },
  {
    name: 'Saab',
    logo: 'https://www.carlogos.org/car-logos/saab-logo.png',
    models: ['9-3', '9-5', '9-7X', '9-4X']
  },
  {
    name: 'Saturn',
    logo: 'https://www.carlogos.org/car-logos/saturn-logo.png',
    models: ['Aura', 'Vue', 'Outlook', 'Sky', 'Ion', 'L-Series', 'S-Series', 'Relay']
  },
  {
    name: 'Scion',
    logo: 'https://www.carlogos.org/car-logos/scion-logo.png',
    models: ['xB', 'tC', 'xA', 'xD', 'FR-S', 'iM', 'iA']
  },
  {
    name: 'SEAT',
    logo: 'https://www.carlogos.org/car-logos/seat-logo.png',
    models: ['Ibiza', 'Leon', 'Arona', 'Ateca', 'Tarraco', 'Alhambra', 'Mii', 'Altea', 'Toledo', 'Exeo']
  },
  {
    name: 'Skoda',
    logo: 'https://www.carlogos.org/car-logos/skoda-logo.png',
    models: ['Octavia', 'Superb', 'Fabia', 'Kodiaq', 'Karoq', 'Kamiq', 'Enyaq', 'Rapid', 'Yeti', 'Roomster', 'Citigo']
  },
  {
    name: 'Smart',
    logo: 'https://www.carlogos.org/car-logos/smart-logo.png',
    models: ['Fortwo', 'Forfour', 'Roadster', '#1', '#3']
  },
  {
    name: 'SsangYong',
    logo: 'https://www.carlogos.org/car-logos/ssangyong-logo.png',
    models: ['Korando', 'Musso', 'Rexton', 'Tivoli', 'Kyron', 'Rodius']
  },
  {
    name: 'Subaru',
    logo: 'https://www.carlogos.org/car-logos/subaru-logo.png',
    models: ['Ascent', 'BRZ', 'Crosstrek', 'Forester', 'Impreza', 'Legacy', 'Outback', 'Solterra', 'WRX', 'Tribeca', 'Baja', 'XV']
  },
  {
    name: 'Suzuki',
    logo: 'https://www.carlogos.org/car-logos/suzuki-logo.png',
    models: ['Swift', 'Vitara', 'Jimny', 'Ignis', 'S-Cross', 'Baleno', 'SX4', 'Alto', 'Liana', 'Grand Vitara', 'Kizashi', 'Splash']
  },
  {
    name: 'Tata',
    logo: 'https://www.carlogos.org/car-logos/tata-logo.png',
    models: ['Nexon', 'Harrier', 'Safari', 'Tiago', 'Tigor', 'Altroz', 'Punch', 'Nano', 'Indica', 'Indigo']
  },
  {
    name: 'Tesla',
    logo: 'https://www.carlogos.org/car-logos/tesla-logo.png',
    models: ['Model 3', 'Model S', 'Model X', 'Model Y', 'Cybertruck', 'Roadster']
  },
  {
    name: 'Toyota',
    logo: 'https://www.carlogos.org/car-logos/toyota-logo.png',
    models: ['4Runner', 'Avalon', 'Camry', 'Corolla', 'Highlander', 'Prius', 'RAV4', 'Sequoia', 'Sienna', 'Supra', 'Tacoma', 'Tundra', 'Venza', 'Yaris', 'Land Cruiser', 'Celica', 'Matrix', 'FJ Cruiser', 'Aygo', 'Auris', 'Avensis', 'Verso', 'C-HR', 'bZ4X', 'GR86']
  },
  {
    name: 'Vauxhall',
    logo: 'https://www.carlogos.org/car-logos/vauxhall-logo.png',
    models: ['Astra', 'Corsa', 'Insignia', 'Mokka', 'Grandland', 'Crossland', 'Adam', 'Zafira', 'Viva']
  },
  {
    name: 'Volkswagen',
    logo: 'https://www.carlogos.org/car-logos/volkswagen-logo.png',
    models: ['Arteon', 'Atlas', 'Golf', 'ID.3', 'ID.4', 'ID.5', 'ID.Buzz', 'Jetta', 'Passat', 'Taos', 'Tiguan', 'Beetle', 'CC', 'Touareg', 'Eos', 'Rabbit', 'Polo', 'Scirocco', 'Sharan', 'Touran', 'Up!', 'T-Roc', 'T-Cross', 'Amarok', 'Phaeton']
  },
  {
    name: 'Volvo',
    logo: 'https://www.carlogos.org/car-logos/volvo-logo.png',
    models: ['S60', 'S90', 'V60', 'V90', 'XC40', 'XC60', 'XC90', 'C40', 'C30', 'S40', 'V40', 'V50', 'S80', 'C70', 'EX30', 'EX90']
  }
];
