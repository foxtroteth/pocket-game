// Word pairs: [wordA, wordB, category]. Each game picks one pair from the
// selected category (or any category when random); the two words go to
// civilians and spies at random. Both lists use single-word entries from the
// same category that are clearly different rather than close synonyms.
window.WORD_CATEGORIES = [
  { id: `places`, en: `Places`, idName: `Tempat` },
  { id: `things`, en: `Things`, idName: `Benda` },
  { id: `food`, en: `Food & drink`, idName: `Makanan` },
  { id: `fruit`, en: `Fruit & vegetables`, idName: `Buah & sayur` },
  { id: `animals`, en: `Animals`, idName: `Hewan` },
  { id: `people`, en: `Jobs & people`, idName: `Orang` },
  { id: `activities`, en: `Activities`, idName: `Aktivitas` },
  { id: `sports`, en: `Sports`, idName: `Olahraga` },
  { id: `body`, en: `Body`, idName: `Tubuh` },
  { id: `home`, en: `Home & furniture`, idName: `Rumah` },
  { id: `school`, en: `School & office`, idName: `Sekolah & kantor` },
  { id: `tech`, en: `Tech & apps`, idName: `Teknologi` },
  { id: `music`, en: `Music & instruments`, idName: `Musik` },
  { id: `movies`, en: `Movies & characters`, idName: `Film & tokoh` },
  { id: `transport`, en: `Transport`, idName: `Transportasi` },
  { id: `nature`, en: `Nature`, idName: `Alam` },
  { id: `countries`, en: `Countries & cities`, idName: `Negara & kota` },
  { id: `clothing`, en: `Clothing`, idName: `Pakaian` },
  { id: `brands`, en: `Brands`, idName: `Merek` },
  { id: `fun`, en: `Fun`, idName: `Hiburan` },
];

window.WORD_PAIRS = (() => {
  const en = [];
  const id = [];
  const add = (list, cat, pairs) => pairs.forEach(p => list.push([p[0], p[1], cat]));

  add(en, `places`, [
    [`Beach`, `Pool`], [`Hotel`, `Hospital`], [`Cinema`, `Opera`], [`Library`, `Bookstore`],
    [`Pyramid`, `Castle`], [`Kitchen`, `Bathroom`], [`Bank`, `Postoffice`], [`Gym`, `Stadium`],
    [`Zoo`, `Aquarium`], [`Airport`, `Harbor`], [`Mall`, `Market`], [`Church`, `Mosque`],
    [`Park`, `Cemetery`], [`Bakery`, `Pharmacy`], [`Cafe`, `Restaurant`], [`School`, `Factory`],
    [`Museum`, `Theater`], [`Nightclub`, `Karaoke`], [`Farm`, `Vineyard`], [`Prison`, `Courtroom`],
    [`Lighthouse`, `Windmill`], [`Casino`, `Arcade`], [`Cabin`, `Tent`],
  ]);
  add(en, `things`, [
    [`Toothbrush`, `Comb`], [`Teapot`, `Toaster`], [`Candle`, `Flashlight`],
    [`Umbrella`, `Fan`], [`Soap`, `Shampoo`], [`Hammer`, `Screwdriver`],
    [`Bucket`, `Broom`], [`Knife`, `Scissors`], [`Watch`, `Compass`],
    [`Camera`, `Telescope`], [`Nail`, `Screw`], [`Jar`, `Bottle`],
    [`Rope`, `Chain`], [`Spoon`, `Fork`], [`Book`, `Newspaper`],
    [`Key`, `Padlock`], [`Needle`, `Thread`], [`Lighter`, `Match`],
    [`Mirror`, `Scale`], [`Ladder`, `Shovel`], [`Sponge`, `Towel`],
  ]);
  add(en, `food`, [
    [`Coffee`, `Tea`], [`Burger`, `Taco`], [`Bread`, `Cake`], [`Pizza`, `Pasta`],
    [`Milk`, `Yogurt`], [`Rice`, `Noodles`], [`Sundae`, `Popsicle`], [`Chocolate`, `Cookie`],
    [`Egg`, `Sausage`], [`Pancake`, `Waffle`], [`Honey`, `Jam`], [`Sushi`, `Ramen`],
    [`Cheese`, `Butter`], [`Juice`, `Soda`], [`Popcorn`, `Pretzel`], [`Soup`, `Salad`],
    [`Steak`, `Salmon`], [`Donut`, `Croissant`], [`Ketchup`, `Mustard`], [`Sugar`, `Salt`],
  ]);
  add(en, `fruit`, [
    [`Apple`, `Pear`], [`Banana`, `Mango`], [`Orange`, `Lemon`], [`Watermelon`, `Pineapple`],
    [`Strawberry`, `Blueberry`], [`Grape`, `Cherry`], [`Peach`, `Plum`], [`Coconut`, `Papaya`],
    [`Avocado`, `Kiwi`], [`Pomegranate`, `Guava`], [`Carrot`, `Potato`], [`Tomato`, `Cucumber`],
    [`Onion`, `Garlic`], [`Broccoli`, `Spinach`], [`Corn`, `Peas`], [`Mushroom`, `Eggplant`],
    [`Pumpkin`, `Zucchini`], [`Cabbage`, `Lettuce`], [`Celery`, `Asparagus`], [`Ginger`, `Chili`],
  ]);
  add(en, `animals`, [
    [`Lion`, `Tiger`], [`Shark`, `Dolphin`], [`Bee`, `Ant`], [`Penguin`, `Seal`],
    [`Hamster`, `Rabbit`], [`Snake`, `Frog`], [`Horse`, `Camel`], [`Cow`, `Goat`],
    [`Owl`, `Eagle`], [`Whale`, `Walrus`], [`Crab`, `Octopus`], [`Spider`, `Scorpion`],
    [`Duck`, `Swan`], [`Wolf`, `Bear`], [`Parrot`, `Peacock`], [`Turtle`, `Snail`],
    [`Giraffe`, `Zebra`], [`Pig`, `Sheep`], [`Bat`, `Squirrel`], [`Cat`, `Dog`], [`Butterfly`, `Beetle`],
  ]);
  add(en, `people`, [
    [`Doctor`, `Nurse`], [`Teacher`, `Student`], [`Police`, `Soldier`], [`Dentist`, `Pharmacist`],
    [`Bride`, `Groom`], [`Chef`, `Waiter`], [`Pilot`, `Captain`], [`Bartender`, `Barista`],
    [`Lawyer`, `Judge`], [`Farmer`, `Fisherman`], [`Singer`, `Dancer`], [`Actor`, `Director`],
    [`Firefighter`, `Lifeguard`], [`Photographer`, `Journalist`], [`Astronaut`, `Scientist`],
    [`Priest`, `Monk`], [`Plumber`, `Electrician`], [`Tailor`, `Barber`], [`President`, `King`],
    [`Architect`, `Engineer`], [`Uncle`, `Aunt`], [`Neighbor`, `Landlord`],
  ]);
  add(en, `activities`, [
    [`Chess`, `Checkers`], [`Fishing`, `Hunting`], [`Painting`, `Sculpting`], [`Reading`, `Writing`],
    [`Camping`, `Hiking`], [`Knitting`, `Sewing`], [`Cooking`, `Baking`], [`Cards`, `Dominoes`],
    [`Photography`, `Filming`], [`Gardening`, `Pottery`], [`Singing`, `Dancing`], [`Shopping`, `Traveling`],
    [`Origami`, `Calligraphy`], [`Meditation`, `Praying`], [`Juggling`, `Magic`], [`Birdwatching`, `Stargazing`],
    [`Crossword`, `Sudoku`], [`Karaoke`, `Disco`], [`Picnic`, `Barbecue`], [`Drawing`, `Coloring`],
  ]);
  add(en, `sports`, [
    [`Football`, `Basketball`], [`Tennis`, `Badminton`], [`Golf`, `Cricket`], [`Boxing`, `Karate`],
    [`Swimming`, `Diving`], [`Skiing`, `Snowboarding`], [`Surfing`, `Rowing`], [`Running`, `Cycling`],
    [`Volleyball`, `Handball`], [`Baseball`, `Rugby`], [`Archery`, `Fencing`], [`Gymnastics`, `Skating`],
    [`Wrestling`, `Judo`], [`Bowling`, `Billiards`], [`Marathon`, `Triathlon`], [`Hockey`, `Lacrosse`],
    [`Yoga`, `Pilates`], [`Climbing`, `Bouldering`], [`Weightlifting`, `Crossfit`], [`Polo`, `Equestrian`],
  ]);
  add(en, `body`, [
    [`Hand`, `Foot`], [`Eye`, `Ear`], [`Nose`, `Mouth`], [`Finger`, `Toe`],
    [`Knee`, `Elbow`], [`Shoulder`, `Hip`], [`Heart`, `Brain`], [`Lungs`, `Stomach`],
    [`Liver`, `Kidney`], [`Tooth`, `Tongue`], [`Hair`, `Beard`], [`Eyebrow`, `Eyelash`],
    [`Chin`, `Cheek`], [`Neck`, `Throat`], [`Wrist`, `Ankle`], [`Thumb`, `Palm`],
    [`Rib`, `Spine`], [`Muscle`, `Bone`], [`Skin`, `Nail`], [`Forehead`, `Scalp`],
  ]);
  add(en, `home`, [
    [`Chair`, `Sofa`], [`Table`, `Desk`], [`Bed`, `Hammock`], [`Pillow`, `Blanket`],
    [`Wardrobe`, `Dresser`], [`Bookshelf`, `Cabinet`], [`Curtain`, `Blinds`], [`Carpet`, `Doormat`],
    [`Lamp`, `Chandelier`], [`Window`, `Door`], [`Stove`, `Oven`], [`Fridge`, `Freezer`],
    [`Washer`, `Dryer`], [`Sink`, `Bathtub`], [`Toilet`, `Shower`], [`Roof`, `Chimney`],
    [`Balcony`, `Veranda`], [`Stairs`, `Elevator`], [`Garage`, `Basement`], [`Fence`, `Gate`],
  ]);
  add(en, `school`, [
    [`Pen`, `Pencil`], [`Marker`, `Highlighter`], [`Eraser`, `Sharpener`], [`Ruler`, `Protractor`],
    [`Notebook`, `Binder`], [`Stapler`, `Paperclip`], [`Tape`, `Glue`], [`Scissors`, `Cutter`],
    [`Calculator`, `Abacus`], [`Globe`, `Atlas`], [`Blackboard`, `Whiteboard`], [`Chalk`, `Crayon`],
    [`Backpack`, `Lunchbox`], [`Dictionary`, `Encyclopedia`], [`Exam`, `Homework`], [`Diploma`, `Trophy`],
    [`Printer`, `Scanner`], [`Folder`, `Envelope`], [`Calendar`, `Planner`], [`Projector`, `Monitor`],
  ]);
  add(en, `tech`, [
    [`Laptop`, `Tablet`], [`Smartphone`, `Smartwatch`], [`Keyboard`, `Mouse`], [`Headphones`, `Speaker`],
    [`Microphone`, `Webcam`], [`Router`, `Modem`], [`Battery`, `Charger`], [`Cable`, `Adapter`],
    [`Drone`, `Robot`], [`WhatsApp`, `Telegram`], [`Instagram`, `TikTok`], [`YouTube`, `Netflix`],
    [`Spotify`, `SoundCloud`], [`Zoom`, `Skype`], [`Google`, `Bing`], [`Bluetooth`, `Wifi`],
    [`Password`, `Fingerprint`], [`Website`, `Podcast`], [`Email`, `Message`], [`Console`, `Joystick`],
  ]);
  add(en, `music`, [
    [`Guitar`, `Violin`], [`Piano`, `Organ`], [`Drums`, `Tambourine`], [`Flute`, `Clarinet`],
    [`Trumpet`, `Saxophone`], [`Harp`, `Cello`], [`Ukulele`, `Banjo`], [`Accordion`, `Harmonica`],
    [`Xylophone`, `Marimba`], [`Pop`, `Rock`], [`Jazz`, `Blues`], [`Rap`, `Reggae`],
    [`Techno`, `Disco`], [`Opera`, `Musicals`], [`Choir`, `Orchestra`], [`Singer`, `Conductor`],
    [`Album`, `Single`], [`Melody`, `Rhythm`], [`Concert`, `Festival`], [`Vinyl`, `Cassette`],
  ]);
  add(en, `movies`, [
    [`Superman`, `Batman`], [`Spiderman`, `Ironman`], [`Thor`, `Hulk`], [`Harry`, `Voldemort`],
    [`Sherlock`, `Bond`], [`Mickey`, `Donald`], [`Tom`, `Jerry`], [`Shrek`, `Fiona`],
    [`Simba`, `Mufasa`], [`Elsa`, `Anna`], [`Cinderella`, `Rapunzel`], [`Aladdin`, `Tarzan`],
    [`Pikachu`, `Mario`], [`Naruto`, `Goku`], [`Spongebob`, `Patrick`], [`Doraemon`, `Nobita`],
    [`Woody`, `Buzz`], [`Batman`, `Joker`], [`Godzilla`, `Kong`], [`Minion`, `Pinocchio`],
  ]);
  add(en, `transport`, [
    [`Train`, `Bus`], [`Car`, `Motorbike`], [`Airplane`, `Helicopter`], [`Bicycle`, `Scooter`],
    [`Ferry`, `Yacht`], [`Submarine`, `Speedboat`], [`Taxi`, `Limousine`], [`Truck`, `Tractor`],
    [`Tram`, `Subway`], [`Rocket`, `Satellite`], [`Jeep`, `Campervan`], [`Rickshaw`, `Tricycle`],
    [`Skateboard`, `Rollerblades`], [`Canoe`, `Raft`], [`Glider`, `Parachute`], [`Carriage`, `Sleigh`],
    [`Ambulance`, `Firetruck`], [`Van`, `Minibus`], [`Kayak`, `Surfboard`], [`Blimp`, `Balloon`],
  ]);
  add(en, `nature`, [
    [`Sun`, `Moon`], [`Rain`, `Snow`], [`River`, `Lake`], [`Mountain`, `Volcano`],
    [`Desert`, `Jungle`], [`Fire`, `Lightning`], [`Rose`, `Tulip`], [`Fog`, `Dew`],
    [`Rainbow`, `Eclipse`], [`Cliff`, `Canyon`], [`Forest`, `Meadow`], [`Storm`, `Blizzard`],
    [`Thunder`, `Earthquake`], [`Star`, `Comet`], [`Cave`, `Geyser`], [`Waterfall`, `Rapids`],
    [`Oak`, `Pine`], [`Sand`, `Clay`], [`Island`, `Peninsula`], [`Wave`, `Tide`], [`Glacier`, `Iceberg`],
  ]);
  add(en, `countries`, [
    [`Japan`, `Korea`], [`China`, `India`], [`France`, `Italy`], [`Germany`, `Spain`],
    [`Brazil`, `Argentina`], [`Canada`, `Mexico`], [`Egypt`, `Morocco`], [`Australia`, `Canada`],
    [`Thailand`, `Vietnam`], [`Malaysia`, `Singapore`], [`Indonesia`, `Philippines`], [`Turkey`, `Greece`],
    [`London`, `Paris`], [`Tokyo`, `Seoul`], [`Rome`, `Madrid`], [`Berlin`, `Vienna`],
    [`Sydney`, `Melbourne`], [`Dubai`, `Doha`], [`Bangkok`, `Jakarta`], [`Cairo`, `Istanbul`],
  ]);
  add(en, `clothing`, [
    [`Shirt`, `Jacket`], [`Sock`, `Shoe`], [`Lipstick`, `Mascara`], [`Anklet`, `Bracelet`],
    [`Tattoo`, `Piercing`], [`Dress`, `Skirt`], [`Gloves`, `Mittens`], [`Glasses`, `Sunglasses`],
    [`Scarf`, `Tie`], [`Belt`, `Suspenders`], [`Boots`, `Sandals`], [`Jeans`, `Shorts`],
    [`Ring`, `Necklace`], [`Sweater`, `Hoodie`], [`Swimsuit`, `Wetsuit`], [`Pajamas`, `Bathrobe`],
    [`Helmet`, `Cap`], [`Slippers`, `Sneakers`], [`Crown`, `Tiara`], [`Vest`, `Coat`],
  ]);
  add(en, `brands`, [
    [`Nike`, `Adidas`], [`Puma`, `Reebok`], [`Apple`, `Samsung`], [`Sony`, `Nintendo`],
    [`Microsoft`, `Google`], [`Amazon`, `Alibaba`], [`Toyota`, `Honda`], [`Ferrari`, `Lamborghini`],
    [`BMW`, `Mercedes`], [`Pepsi`, `Sprite`], [`Starbucks`, `Dunkin`], [`McDonalds`, `KFC`],
    [`Burgerking`, `Subway`], [`Gucci`, `Prada`], [`Rolex`, `Casio`], [`Ikea`, `Lego`],
    [`Disney`, `Pixar`], [`Visa`, `Mastercard`], [`Boeing`, `Airbus`], [`Canon`, `Nikon`],
  ]);
  add(en, `fun`, [
    [`Wedding`, `Birthday`], [`Ghost`, `Zombie`], [`Vampire`, `Werewolf`], [`Pirate`, `Ninja`],
    [`Clown`, `Magician`], [`Snowman`, `Scarecrow`], [`Christmas`, `Easter`], [`Halloween`, `Thanksgiving`],
    [`Fireworks`, `Confetti`], [`Carnival`, `Parade`], [`Fortnite`, `Minecraft`], [`Circus`, `Rodeo`],
    [`Lottery`, `Bingo`], [`Rollercoaster`, `Ferriswheel`], [`Balloon`, `Pinata`], [`Monster`, `Alien`],
    [`Dragon`, `Unicorn`], [`Mermaid`, `Fairy`], [`Knight`, `Samurai`], [`Wizard`, `Witch`],
  ]);

  add(id, `places`, [
    [`Pasar`, `Mal`], [`Bioskop`, `Teater`], [`Kafe`, `Warung`], [`Sekolah`, `Kampus`],
    [`Masjid`, `Gereja`], [`Museum`, `Galeri`], [`Dapur`, `Gudang`], [`Bandara`, `Stasiun`],
    [`Hotel`, `Vila`], [`Kantor`, `Pabrik`], [`Taman`, `Alun-alun`], [`Klinik`, `Apotek`],
    [`Terminal`, `Pelabuhan`], [`Toko`, `Bengkel`], [`Perpustakaan`, `Laboratorium`], [`Penjara`, `Pengadilan`],
    [`Pantai`, `Kolam`], [`Sawah`, `Kebun`], [`Asrama`, `Kos`], [`Istana`, `Benteng`],
  ]);
  add(id, `things`, [
    [`Lilin`, `Senter`], [`Sapu`, `Pel`], [`Palu`, `Obeng`], [`Ember`, `Gayung`],
    [`Pisau`, `Gunting`], [`Dompet`, `Tas`], [`Kipas`, `Setrika`], [`Teko`, `Termos`],
    [`Piring`, `Mangkuk`], [`Sendok`, `Garpu`], [`Sabun`, `Sampo`], [`Sikat`, `Sisir`],
    [`Jam`, `Kompas`], [`Gelas`, `Botol`], [`Kunci`, `Gembok`], [`Payung`, `Mantel`],
    [`Jarum`, `Benang`], [`Korek`, `Obor`], [`Cermin`, `Timbangan`], [`Tangga`, `Cangkul`],
  ]);
  add(id, `food`, [
    [`Nasi`, `Mie`], [`Bakso`, `Soto`], [`Sate`, `Gulai`], [`Rendang`, `Rawon`],
    [`Tempe`, `Tahu`], [`Kerupuk`, `Emping`], [`Sambal`, `Kecap`], [`Garam`, `Gula`],
    [`Roti`, `Kue`], [`Susu`, `Yoghurt`], [`Kopi`, `Teh`], [`Sirup`, `Jus`],
    [`Telur`, `Daging`], [`Madu`, `Selai`], [`Cokelat`, `Permen`], [`Keju`, `Mentega`],
    [`Martabak`, `Pukis`], [`Ketoprak`, `Gado-gado`], [`Pempek`, `Siomay`], [`Bubur`, `Lontong`],
    [`Klepon`, `Onde-onde`], [`Gudeg`, `Pecel`],
  ]);
  add(id, `fruit`, [
    [`Durian`, `Nangka`], [`Mangga`, `Pepaya`], [`Salak`, `Rambutan`], [`Pisang`, `Apel`],
    [`Semangka`, `Melon`], [`Jeruk`, `Lemon`], [`Anggur`, `Stroberi`], [`Nanas`, `Sirsak`],
    [`Jambu`, `Belimbing`], [`Manggis`, `Duku`], [`Alpukat`, `Kelapa`], [`Wortel`, `Kentang`],
    [`Tomat`, `Timun`], [`Bayam`, `Kangkung`], [`Kubis`, `Sawi`], [`Terong`, `Labu`],
    [`Bawang`, `Cabai`], [`Jagung`, `Kacang`], [`Jahe`, `Kunyit`], [`Jamur`, `Tauge`],
  ]);
  add(id, `animals`, [
    [`Kucing`, `Anjing`], [`Singa`, `Harimau`], [`Hiu`, `Lumba-lumba`], [`Lebah`, `Semut`],
    [`Kelinci`, `Hamster`], [`Ular`, `Kadal`], [`Ayam`, `Bebek`], [`Sapi`, `Kambing`],
    [`Kuda`, `Keledai`], [`Monyet`, `Kancil`], [`Cicak`, `Tokek`], [`Kupu-kupu`, `Capung`],
    [`Buaya`, `Komodo`], [`Pinguin`, `Beruang`], [`Merpati`, `Elang`], [`Cumi-cumi`, `Gurita`],
    [`Kepiting`, `Udang`], [`Tikus`, `Tupai`], [`Kura-kura`, `Penyu`], [`Badak`, `Gajah`],
    [`Katak`, `Kodok`], [`Nyamuk`, `Lalat`],
  ]);
  add(id, `people`, [
    [`Dokter`, `Perawat`], [`Guru`, `Murid`], [`Polisi`, `Tentara`], [`Pilot`, `Pramugari`],
    [`Petani`, `Nelayan`], [`Koki`, `Pelayan`], [`Bidan`, `Apoteker`], [`Penyanyi`, `Penari`],
    [`Aktor`, `Sutradara`], [`Pengacara`, `Hakim`], [`Satpam`, `Kurir`], [`Pelaut`, `Penyelam`],
    [`Sopir`, `Masinis`], [`Pengantin`, `Penghulu`], [`Paman`, `Bibi`], [`Kakak`, `Adik`],
    [`Sepupu`, `Keponakan`], [`Wartawan`, `Fotografer`], [`Mahasiswa`, `Dosen`], [`Atlet`, `Wasit`],
    [`Presiden`, `Gubernur`], [`Tukang`, `Mandor`],
  ]);
  add(id, `activities`, [
    [`Mancing`, `Berburu`], [`Menyanyi`, `Menari`], [`Membaca`, `Menulis`], [`Melukis`, `Memahat`],
    [`Layangan`, `Kelereng`], [`Berkebun`, `Memasak`], [`Mendaki`, `Berkemah`], [`Catur`, `Domino`],
    [`Belanja`, `Piknik`], [`Mengobrol`, `Bercanda`], [`Menjahit`, `Merajut`], [`Memotret`, `Merekam`],
    [`Karambol`, `Congklak`], [`Arisan`, `Ronda`], [`Mudik`, `Liburan`], [`Pameran`, `Konser`],
    [`Berdoa`, `Meditasi`], [`Menyapu`, `Mengepel`], [`Mencuci`, `Menyetrika`], [`Tidur`, `Melamun`],
  ]);
  add(id, `sports`, [
    [`Sepakbola`, `Basket`], [`Futsal`, `Voli`], [`Badminton`, `Tenis`], [`Renang`, `Selam`],
    [`Lari`, `Bersepeda`], [`Silat`, `Karate`], [`Tinju`, `Gulat`], [`Yoga`, `Senam`],
    [`Memanah`, `Menembak`], [`Berkuda`, `Balap`], [`Golf`, `Biliar`], [`Boling`, `Kasti`],
    [`Selancar`, `Dayung`], [`Ski`, `Seluncur`], [`Panjat`, `Parkour`], [`Taekwondo`, `Judo`],
    [`Maraton`, `Estafet`], [`Binaraga`, `Aerobik`], [`Sofbol`, `Kriket`], [`Anggar`, `Kempo`],
  ]);
  add(id, `body`, [
    [`Tangan`, `Kaki`], [`Mata`, `Telinga`], [`Hidung`, `Mulut`], [`Jari`, `Kuku`],
    [`Lutut`, `Siku`], [`Bahu`, `Pinggang`], [`Jantung`, `Otak`], [`Paru-paru`, `Lambung`],
    [`Hati`, `Ginjal`], [`Gigi`, `Lidah`], [`Rambut`, `Jenggot`], [`Alis`, `Kumis`],
    [`Dagu`, `Pipi`], [`Leher`, `Tenggorokan`], [`Dada`, `Perut`], [`Jempol`, `Telapak`],
    [`Tulang`, `Otot`], [`Kulit`, `Darah`], [`Dahi`, `Ubun-ubun`], [`Betis`, `Paha`],
  ]);
  add(id, `home`, [
    [`Meja`, `Kursi`], [`Sofa`, `Karpet`], [`Kasur`, `Dipan`], [`Bantal`, `Guling`],
    [`Selimut`, `Sprei`], [`Lemari`, `Rak`], [`Laci`, `Bufet`], [`Gorden`, `Tirai`],
    [`Lampu`, `Lilin`], [`Jendela`, `Pintu`], [`Kompor`, `Oven`], [`Kulkas`, `Dispenser`],
    [`Blender`, `Mikser`], [`Wastafel`, `Bak`], [`Kloset`, `Pancuran`], [`Atap`, `Genteng`],
    [`Teras`, `Balkon`], [`Tangga`, `Pagar`], [`Garasi`, `Gudang`], [`Dinding`, `Lantai`],
  ]);
  add(id, `school`, [
    [`Pulpen`, `Pensil`], [`Spidol`, `Kapur`], [`Penghapus`, `Rautan`], [`Penggaris`, `Jangka`],
    [`Buku`, `Majalah`], [`Kertas`, `Karton`], [`Stapler`, `Klip`], [`Lem`, `Lakban`],
    [`Gunting`, `Cutter`], [`Kalkulator`, `Sempoa`], [`Peta`, `Globe`], [`Proyektor`, `Layar`],
    [`Ransel`, `Tas`], [`Kamus`, `Ensiklopedia`], [`Ujian`, `Tugas`], [`Ijazah`, `Rapor`],
    [`Seragam`, `Dasi`], [`Printer`, `Fotokopi`], [`Amplop`, `Map`], [`Kalender`, `Jadwal`],
  ]);
  add(id, `tech`, [
    [`Laptop`, `Tablet`], [`Ponsel`, `Telepon`], [`Televisi`, `Radio`], [`Keyboard`, `Mouse`],
    [`Headset`, `Speaker`], [`Kamera`, `Proyektor`], [`Baterai`, `Charger`], [`Kabel`, `Antena`],
    [`Robot`, `Drone`], [`WhatsApp`, `Telegram`], [`Instagram`, `TikTok`], [`YouTube`, `Netflix`],
    [`Spotify`, `Joox`], [`Google`, `Yahoo`], [`Wifi`, `Bluetooth`], [`Sandi`, `Pin`],
    [`Email`, `SMS`], [`Flashdisk`, `Harddisk`], [`Konsol`, `Stik`], [`Website`, `Aplikasi`],
  ]);
  add(id, `music`, [
    [`Gitar`, `Biola`], [`Piano`, `Organ`], [`Drum`, `Rebana`], [`Suling`, `Terompet`],
    [`Angklung`, `Gamelan`], [`Kecapi`, `Sasando`], [`Gendang`, `Tifa`], [`Ukulele`, `Mandolin`],
    [`Harmonika`, `Akordeon`], [`Dangdut`, `Keroncong`], [`Pop`, `Rock`], [`Jazz`, `Campursari`],
    [`Konser`, `Orkes`], [`Paduan`, `Band`], [`Lagu`, `Lirik`], [`Melodi`, `Irama`],
    [`Kaset`, `Piringan`], [`Mikrofon`, `Speaker`], [`Penyanyi`, `Komponis`], [`Nada`, `Kunci`],
  ]);
  add(id, `movies`, [
    [`Upin`, `Ipin`], [`Doraemon`, `Nobita`], [`Unyil`, `Usro`], [`Naruto`, `Sasuke`],
    [`Spongebob`, `Patrick`], [`Superman`, `Batman`], [`Spiderman`, `Ironman`], [`Gundala`, `Gatotkaca`],
    [`Kabayan`, `Aladin`], [`Cinderella`, `Rapunzel`], [`Elsa`, `Anna`], [`Mickey`, `Donald`],
    [`Tom`, `Jerry`], [`Pikachu`, `Digimon`], [`Shrek`, `Simba`], [`Harry`, `Sherlock`],
    [`Godzilla`, `Ultraman`], [`Sinetron`, `Kartun`], [`Horor`, `Komedi`], [`Wayang`, `Lenong`],
  ]);
  add(id, `transport`, [
    [`Kereta`, `Bus`], [`Mobil`, `Motor`], [`Pesawat`, `Helikopter`], [`Kapal`, `Perahu`],
    [`Angkot`, `Metromini`], [`Becak`, `Delman`], [`Bajaj`, `Bentor`], [`Truk`, `Traktor`],
    [`Sepeda`, `Skuter`], [`Ambulans`, `Damkar`], [`Taksi`, `Ojek`], [`Feri`, `Tongkang`],
    [`Kano`, `Rakit`], [`Roket`, `Satelit`], [`Balon`, `Parasut`], [`Trem`, `Monorel`],
    [`Minibus`, `Travel`], [`Pikap`, `Kontainer`], [`Jet`, `Glider`], [`Tank`, `Panser`],
  ]);
  add(id, `nature`, [
    [`Matahari`, `Bulan`], [`Hujan`, `Salju`], [`Gunung`, `Bukit`], [`Sungai`, `Danau`],
    [`Gurun`, `Hutan`], [`Laut`, `Pantai`], [`Pulau`, `Semenanjung`], [`Kabut`, `Embun`],
    [`Petir`, `Badai`], [`Banjir`, `Kekeringan`], [`Gempa`, `Tsunami`], [`Awan`, `Pelangi`],
    [`Bintang`, `Komet`], [`Pasir`, `Lumpur`], [`Batu`, `Karang`], [`Gua`, `Jurang`],
    [`Api`, `Asap`], [`Rawa`, `Lembah`], [`Mawar`, `Melati`], [`Pohon`, `Rumput`],
  ]);
  add(id, `countries`, [
    [`Jakarta`, `Bandung`], [`Surabaya`, `Semarang`], [`Yogyakarta`, `Solo`], [`Medan`, `Palembang`],
    [`Makassar`, `Manado`], [`Malang`, `Bogor`], [`Bali`, `Lombok`], [`Jawa`, `Sumatra`],
    [`Kalimantan`, `Sulawesi`], [`Papua`, `Maluku`], [`Aceh`, `Padang`], [`Banten`, `Cirebon`],
    [`Indonesia`, `Malaysia`], [`Singapura`, `Thailand`], [`Jepang`, `Korea`], [`Cina`, `India`],
    [`Arab`, `Mesir`], [`Inggris`, `Prancis`], [`Amerika`, `Kanada`], [`Australia`, `Selandia`],
  ]);
  add(id, `clothing`, [
    [`Sandal`, `Sepatu`], [`Kemeja`, `Kaos`], [`Jas`, `Rompi`], [`Celana`, `Rok`],
    [`Topi`, `Peci`], [`Batik`, `Kebaya`], [`Hijab`, `Cadar`], [`Sarung`, `Mukena`],
    [`Gelang`, `Kalung`], [`Cincin`, `Anting`], [`Tato`, `Tindik`], [`Kacamata`, `Masker`],
    [`Bando`, `Jepit`], [`Dasi`, `Sabuk`], [`Daster`, `Piyama`], [`Jaket`, `Sweater`],
    [`Korset`, `Celemek`], [`Helm`, `Mahkota`], [`Selendang`, `Syal`], [`Kancing`, `Ritsleting`],
  ]);
  add(id, `brands`, [
    [`Indomie`, `Sarimi`], [`Aqua`, `Vit`], [`Gojek`, `Grab`], [`Shopee`, `Tokopedia`],
    [`Indomaret`, `Alfamart`], [`Tehbotol`, `Floridina`], [`Fore`, `Starbucks`], [`JCO`, `Dunkin`],
    [`KFC`, `McD`], [`Garuda`, `Citilink`], [`BCA`, `Mandiri`], [`Pertamina`, `PLN`],
    [`Telkomsel`, `Indosat`], [`Honda`, `Yamaha`], [`Toyota`, `Daihatsu`], [`Samsung`, `Xiaomi`],
    [`Uniqlo`, `Zara`], [`Nike`, `Adidas`], [`Bango`, `ABC`], [`Pepsodent`, `Lifebuoy`],
  ]);
  add(id, `fun`, [
    [`Lebaran`, `Natal`], [`Imlek`, `Nyepi`], [`Pocong`, `Kuntilanak`], [`Tuyul`, `Genderuwo`],
    [`Badut`, `Pesulap`], [`Pernikahan`, `Khitanan`], [`Mercon`, `Petasan`], [`Sirkus`, `Karnaval`],
    [`Barongsai`, `Ondel-ondel`], [`Lomba`, `Karnaval`], [`Kelereng`, `Gasing`], [`Bajak`, `Ninja`],
    [`Putri`, `Penyihir`], [`Naga`, `Raksasa`], [`Lotre`, `Undian`], [`Komidi`, `Bianglala`],
    [`Balon`, `Lampion`], [`Pesta`, `Festival`], [`Sulap`, `Akrobat`], [`Zombie`, `Vampir`],
  ]);

  return { en, id };
})();
