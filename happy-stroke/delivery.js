/* ==========================================================================
   Happy Stroke — Sendit delivery tariffs
   Source: https://www.sendit.ma/tarifs/
   eta codes:  a = 24h · b = 24–48h · c = 24–72h · d = 48–96h
   Each city: [name, etaCode]; fee is per tier.
   ========================================================================== */
window.HS_DELIVERY = {
  provider: 'Sendit',
  etaLabels: {
    en: { a: '24h', b: '24–48h', c: '24–72h', d: '48–96h' },
    fr: { a: '24h', b: '24–48h', c: '24–72h', d: '48–96h' },
    ar: { a: '24 ساعة', b: '24–48 ساعة', c: '24–72 ساعة', d: '48–96 ساعة' },
  },
  tiers: [
    { fee: 19, cities: [['Casablanca', 'a']] },
    { fee: 29, cities: [
      ['Bouskoura-Centre', 'a'], ['Errahma', 'b'], ['Dar Bouaza', 'b'], ['Mohammedia', 'b'], ['Mediouna', 'b'],
      ['Nouacer', 'b'], ['Ain Harrouda', 'b'], ['Tit Melil', 'b'], ['Deroua', 'b'], ['Tamaris', 'b'],
      ['Mohammedia - Parc', 'b'], ['Mohammedia - Kasbah', 'b'], ['Bouskoura-Ville Verte', 'a'], ['Bouskoura-Ouled Saleh', 'a'],
      ['Mohammedia - Al Wahda', 'b'], ['Mohammedia - Al Massira', 'b'], ['Mohammedia - Nassim', 'b'],
      ['Mohammedia - Hassania', 'b'], ['Mohammedia - Hay Wafa', 'b'], ['Mohammedia - Alia', 'b'],
    ] },
    { fee: 35, cities: [
      ['Beni Mellal', 'b'], ['Khouribga', 'b'], ['Berrechid', 'b'], ['Settat', 'c'], ['Had Soualem', 'b'],
      ['Bouznika', 'd'], ['Sidi Rahal', 'b'], ['El Jadida', 'b'], ['Benslimane', 'b'], ['Chellalat Mohammedia', 'b'],
      ['Bni Yakhlef', 'b'], ['El Mansouria', 'd'], ['Oulad Azzouz Dar 16', 'b'], ['Fes', 'b'], ['Meknes', 'b'],
      ['Nador', 'b'], ['Oujda', 'b'], ['Marrakech', 'b'], ['Essaouira', 'c'], ['Safi', 'b'],
      ['Sidi Bouzid (Safi)', 'b'], ['Rabat', 'b'], ['Kenitra', 'b'], ['Sale', 'b'], ['Temara', 'b'],
      ['Zaer', 'b'], ['Agadir', 'b'], ['Aït Melloul', 'b'], ['Inzegane', 'b'], ['Tikiwin', 'b'], ['Tanger', 'b'],
    ] },
    { fee: 39, cities: [
      ['Bejaad', 'c'], ['Boujniba', 'c'], ['Kasba Tadla', 'c'], ['Khenifra', 'c'], ['Mrirt', 'c'], ['Oued Zem', 'b'],
      ['Zaouiat Cheikh', 'c'], ['Bounoir', 'c'], ['Hettan', 'c'], ['Oulad Yaich', 'd'], ['Ighrem Laâlam', 'd'],
      ['Tagzirt', 'd'], ['Oulad Youssef', 'd'], ['Oulad Ali', 'd'], ['Oulad Zmam', 'd'], ['Sidi Jaber', 'd'],
      ['Souk Sebt', 'd'], ['Dar Ould Zidouh', 'd'], ['Oulad Ayad', 'd'], ['Sidi Aïssa', 'd'], ["Oulad M'barek", 'd'],
      ['Afourar', 'd'], ['Timoulilt', 'd'], ['Beni Ayat', 'd'], ['Ouaouizeght', 'd'], ['Aguelmous', 'd'],
      ['Tighassaline', 'd'], ['Aït Ishaq', 'd'], ['Bradia', 'd'], ['Had Boumoussa', 'd'], ['Foum Oudi', 'd'],
      ['Laayayta', 'd'], ['El Gara', 'b'], ['Azemmour', 'b'], ['Khemis Des Zemamra', 'b'], ['Moulay Abdellah', 'b'],
      ['Sidi Bennour', 'b'], ['Sidi Bouzid (El Jadida)', 'b'], ['Ben Ahmed', 'c'], ['Dakhla', 'd'], ['Ouarzazate', 'c'],
      ['Taza', 'c'], ['Taounate', 'c'], ['Oulad Tayeb', 'd'], ['Ain Chkaf', 'c'], ['Moulay Yâcoub', 'c'], ['Saiss', 'c'],
      ['Oued Amlil', 'd'], ['Aknoul', 'd'], ['Guelmim', 'c'], ['Beni Ensar', 'c'], ['Berkane', 'b'], ['Selouane', 'd'],
      ['Guercif', 'c'], ['Saidia', 'd'], ['Sidi Hrazem', 'c'], ['Zeghanghane', 'c'], ["Ras El Ma - Cap de l'eau", 'c'],
      ['Madagh', 'c'], ['Bouarg', 'c'], ['Afra', 'c'], ['Jaadar', 'c'], ['Laâyoune', 'd'], ['Benguerir', 'c'],
      ['Chichaoua', 'b'], ['El Kelaa Des Sraghna', 'c'], ['Laattaouia', 'c'], ['Sebt Gzoula', 'b'], ['Tamansourt', 'b'],
      ['Youssoufia', 'c'], ['Dar Essalam', 'c'], ['Harbile', 'c'], ['Tssoultante', 'c'], ['Douar Lahna', 'c'],
      ['Tamellalt', 'd'], ['Skhour Rehamna', 'c'], ['Echemmaia', 'c'], ['Oualidia', 'b'], ['Souira Guedima', 'b'],
      ['Tlat Bouguedra', 'b'], ['Tahanaout', 'd'], ['Loudaya', 'd'], ['Ghazoua', 'd'], ['El-Afak', 'b'],
      ['Mers El Kheir', 'b'], ['Harhoura', 'b'], ['Mehdia', 'b'], ['Rommani', 'd'], ['Bassatine El Menzeh', 'b'],
      ['Khemisset', 'c'], ['Ain El Aouda', 'b'], ['Ain Attig', 'b'], ['Sala El Jadida', 'b'], ['Skhirat', 'b'],
      ['Tamesna', 'b'], ['Tiflet', 'c'], ['Sidi Bouknadel', 'b'], ['Biougra', 'c'], ['Anza', 'b'], ['Drarga', 'b'],
      ['Oulad Teima', 'c'], ['Taroudant', 'c'], ['Tiznit', 'c'], ['Temsia', 'c'], ['Ait Amira', 'c'],
      ['Chtouka - Région Agadir', 'c'], ['Aourir (Région Agadir)', 'b'], ['Tarast', 'd'], ['Leqliaa', 'd'],
      ['Dcheira El Jihadia', 'd'], ['Cabo Negro', 'c'], ['Rencon', 'd'], ['Al Hoceima', 'c'], ['Fnideq', 'c'],
      ['Martil', 'b'], ['Assilah', 'c'], ['Bab Berred', 'c'], ['Chefchaouen', 'b'], ['Ksar El Kebir', 'c'],
      ['Laarache', 'b'], ['Mdiq', 'c'], ['Tetouan', 'b'],
    ] },
    { fee: 45, cities: [
      ['Azilal', 'd'], ['Fquih Ben Salah', 'c'], ['Sebt Oulad Nemma', 'd'], ['El Ksiba', 'd'], ['Loulad', 'd'],
      ['El Kebab', 'd'], ['Ras El Ain (Région Settat)', 'b'], ['Sidi El Ayedi', 'b'], ['Oulad Said (Région Settat)', 'b'],
      ['Oulad Abbou', 'b'], ['El Borouj (Région Settat)', 'b'], ['Guisser', 'b'], ['Bir Jdid', 'c'], ['Oulad Frej', 'b'],
      ['Sidi Smaïl', 'b'], ['Messawerr Rasso', 'b'], ['El Haouzia (El Jadida)', 'b'], ['Oulad Amrane (El Jadida)', 'b'],
      ['Sidi Hajjaj (Région Settat)', 'b'], ['Arfoud', 'd'], ['Er-Rich', 'd'], ['Errachidia', 'c'], ["Kelaat M'Gouna", 'd'],
      ['Merzouga', 'd'], ['Midelt', 'd'], ['Rissani', 'd'], ['Tinghir', 'd'], ['Zagoura', 'd'], ['Goulmima', 'd'],
      ['Skoura', 'c'], ['Taznakht', 'c'], ['Agdz (Zagoura)', 'c'], ['Tansifte', 'd'], ["M'Hamid El Ghizlane", 'd'],
      ['Tinzouline', 'd'], ['Taghbalt', 'd'], ['Tamezmoute', 'd'], ['Ternata', 'd'], ['Tazarine', 'd'],
      ["Ighrem N'ougdal", 'c'], ['Aït Ben Haddou', 'c'], ['Amerzgane', 'c'], ['Agouim', 'c'], ['Tabourahte', 'c'],
      ['Tabounte Ouarzazate', 'c'], ['Timedline', 'c'], ['Anzal', 'c'], ['Fezouata', 'd'], ['Errouha', 'd'],
      ['Ait Boudaoud', 'd'], ['Tagounite', 'd'], ['Bleida', 'd'], ['Beni Zoli', 'd'], ['Nkoub', 'd'], ['Tamegroute', 'd'],
      ['Tinejdad', 'd'], ['Boumalen Dades', 'd'], ['Zaida', 'd'], ['Boumia', 'd'], ['Missour', 'd'], ['Aoufous', 'd'],
      ['Ait Aissa Ou Brahim', 'd'], ['Aït Tarzout', 'd'], ['Alnif', 'd'], ['Ait Sedrate Sahl Gharbia', 'd'],
      ['Msemrir', 'd'], ['Ayt Ihya', 'd'], ['Boulman', 'd'], ['Outat El Haj', 'd'], ['Ain-Cheggag', 'c'],
      ['Agourai', 'd'], ['Boured', 'd'], ['Tizi Ouasli', 'd'], ['Tahla', 'd'], ['Ghafsai', 'd'], ['Ain Leuh', 'd'],
      ['Tissa', 'd'], ['Ain Aicha', 'd'], ['Bani Walid', 'd'], ['Bouhouda', 'd'], ['Ain Mediouna', 'd'], ['Marnissa', 'd'],
      ['Bab Marzouka', 'd'], ['Timahdite', 'c'], ['Bouderbala', 'c'], ['Ain Taoujdate', 'c'], ['Azrou (Fès-Meknès)', 'c'],
      ['Haj Kaddour', 'd'], ['Ifran', 'c'], ['Imouzzer du Kandar', 'd'], ['Moulay Idriss Zerhouni', 'c'], ['Sefrou', 'd'],
      ['Sidi Addi', 'c'], ['Boufakrane', 'b'], ['El Hajeb', 'b'], ['Skhinate', 'd'], ['Mejat (Fès-Meknès)', 'b'],
      ['Ouislane', 'b'], ["M'haya", 'c'], ['Sebt Jahjouhe', 'c'], ['Galaz', 'b'], ['Hajria Ouled Daoud', 'd'],
      ['Ourtzagh', 'd'], ['Fricha', 'd'], ['Khlalfa', 'd'], ['Kariat Ba Mohamed', 'd'], ['Assa', 'd'], ['Sidi Ifni', 'd'],
      ['Tan-Tan', 'c'], ['Ahfir', 'd'], ['Al Aaroui', 'c'], ['Taourirt', 'c'], ['Jerada', 'd'], ['Zaio', 'd'],
      ['Aklim', 'd'], ['El Aïoun Charqiya', 'd'], ['Aïn-Béni-Mathar', 'd'], ['Touima', 'b'], ['Farkhana', 'b'],
      ['Driouch', 'd'], ['Midar', 'd'], ['Ben Taieb', 'd'], ['Tiztoutine', 'd'], ['Beni Chiker', 'd'], ['Figuig', 'c'],
      ['Bouârfa', 'c'], ['Tendrara', 'c'], ['Beni Drar', 'c'], ['Boughriba', 'c'], ['Aïn Erreggada', 'd'],
      ['Dar-El Kebdani', 'd'], ['Boudinar', 'd'], ['Tamsamane', 'd'], ['Telat Azlaf', 'd'], ['Kassita', 'd'],
      ['Tafersit', 'd'], ['Ouled Settout', 'd'], ['Kariat Arekmane', 'd'], ['Beni Sidal Jbel', 'd'], ['Mariouari', 'd'],
      ['Afsou (Nador)', 'c'], ['Sakia El Hamra', 'd'], ['Boujdour', 'd'], ['Essemara', 'd'], ['Demnate', 'd'],
      ['Jamaat Shaim', 'b'], ['Tameslouht', 'c'], ['Chwiter', 'c'], ['Alouidane', 'c'], ['Souihla', 'c'],
      ['Ouled Hassoune', 'c'], ['Sidi Moussa (Marrakech)', 'c'], ['Lahbichat', 'c'], ['Sidi Abdellah Ghiyat', 'c'],
      ['Talmest', 'c'], ['Ounagha', 'c'], ['Ait Daoud', 'c'], ['Birkouate', 'c'], ['Aquermoud', 'b'], ['Tamanar', 'c'],
      ['Smimou', 'c'], ['Tidzi', 'c'], ['Sidi Kaouki', 'c'], ['Ouahat Sidi Brahim', 'c'], ['Had Draa', 'c'],
      ['Tafetachte', 'c'], ['Meskala', 'c'], ['Chrifia', 'd'], ['Belaaguid', 'b'], ['Agafay', 'c'], ['Asni', 'd'],
      ['Ben Rahmoun', 'd'], ['Sidi Bou Othmane', 'd'], ['Tleta-El Henchane', 'c'], ['Sidi Zouine', 'd'],
      ['Sebt Ben Sassi', 'd'], ['Douar Laarab (Essaouira)', 'c'], ['Ait Ourir', 'd'], ['Ourika', 'd'], ['Assahrij', 'd'],
      ['Imintanout', 'c'], ["Sid L'Mokhtar", 'c'], ['Sidi Bou Zid (Chichaoua)', 'd'], ['Mzoudia', 'c'],
      ['Mejjat (Marrakech)', 'd'], ['Ait Hadi', 'd'], ['Sidi Chiker', 'd'], ['Ighoud', 'd'], ['Bouaboud', 'd'],
      ['Agouidir', 'd'], ['Ouled Moumna', 'd'], ['Timezgadiouine', 'b'], ['Mechra Bel Ksiri', 'c'], ['Jorf El Melha', 'c'],
      ['Khenichet', 'c'], ['Moulay Bousselham', 'd'], ['El Aarjate', 'c'], ['Oulmès', 'd'], ['Sidi Allal Tazi', 'd'],
      ['Tiddas', 'c'], ['Sidi Allal El Bahraoui', 'c'], ['Sidi Kacem', 'c'], ['Sidi Slimane', 'c'],
      ['Souk El Arbaa Du Gharb', 'c'], ['Sidi Yahya El Gharb', 'c'], ['Sidi Taibi', 'c'], ['Mirleft', 'c'],
      ['Imi Ouaddar', 'c'], ['Tata', 'd'], ['Aoulouz', 'd'], ['Ait Aiaaza', 'd'], ['Lagfifat', 'd'], ['Massa', 'd'],
      ['Oulad Berhil', 'd'], ['Taliouine', 'd'], ['Tamraght', 'd'], ['Ouled Dahhou', 'd'], ['Taghazout', 'c'],
      ["Azrou (Région d'Agadir)", 'b'], ['Belfaa', 'c'], ['Sebt El Guerdane', 'c'], ['Sidi Bibi', 'c'], ['Ksar Sghir', 'd'],
      ['Ouazzane', 'c'], ['Oued Laou', 'd'], ['Imzouren', 'c'], ['Bab Taza', 'd'], ['Gueznaia', 'd'], ['Sidi Hssain', 'd'],
      ['Mnar', 'd'], ['Jebila', 'd'], ['Khandagour', 'd'], ['Laaouamera', 'd'], ['Ajdir (Al Hoceima)', 'd'],
      ['Boukidaren', 'd'], ['Ait-Kamara', 'd'], ['Bni Hadifa', 'd'], ['Targuist', 'd'], ['Issaguen', 'd'],
      ['Bni Bouayach', 'd'], ['Khemis du Sahel', 'c'], ['Zouada', 'c'], ['Lalla Mimouna', 'd'], ['Dlalha', 'd'],
      ['Achakkar', 'b'], ['Bni Boufrah', 'b'], ['Ahejarr Ennehal', 'd'], ['Melloussa', 'd'], ['Ain Lahcen', 'c'],
      ['Beni Hassane', 'c'], ['Belyounech', 'c'], ['Azla', 'c'], ['Bni Ahmed Cherqia', 'c'], ['Kaa Asrass', 'c'],
      ['El Jebeha', 'c'], ['Stehat', 'c'], ['Ben Karrich', 'c'],
    ] },
  ],
};

/* Flat, searchable index built once */
window.HS_DELIVERY.flat = (function () {
  const out = [];
  window.HS_DELIVERY.tiers.forEach((t) => t.cities.forEach((c) => out.push({ name: c[0], fee: t.fee, eta: c[1] })));
  // normalised key for accent-insensitive search
  const strip = (s) => s.toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[''`]/g, "'");
  out.forEach((c) => (c.key = strip(c.name)));
  out.sort((a, b) => a.name.localeCompare(b.name));
  return out;
})();
