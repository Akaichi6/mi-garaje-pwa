/* Diagnóstico visible de errores para navegadores móviles. No modifica datos. */
(function(){
 function report(message,where){
  try{
   let box=document.getElementById('garage-runtime-error');
   if(!box){
    box=document.createElement('div');box.id='garage-runtime-error';
    box.style.cssText='position:fixed;inset:12px;z-index:2147483647;overflow:auto;padding:18px;border:2px solid #ffb84d;border-radius:14px;background:#17141c;color:#fff;font:14px/1.5 system-ui,sans-serif;white-space:pre-wrap;overflow-wrap:anywhere;box-shadow:0 8px 36px #0009';
    const heading=document.createElement('strong');heading.textContent='Mi Garaje ha encontrado un error al iniciarse';
    const detail=document.createElement('pre');detail.id='garage-runtime-error-detail';detail.style.cssText='white-space:pre-wrap;overflow-wrap:anywhere;font:13px/1.5 monospace;color:#ffe0a6;margin:12px 0';
    const note=document.createElement('p');note.textContent='No borres los datos de la aplicación. Envía este mensaje para poder corregirlo.';
    box.append(heading,detail,note);document.body.appendChild(box);
   }
   const detail=document.getElementById('garage-runtime-error-detail');
   if(detail)detail.textContent=String(message||'Error sin descripción')+(where?'\n'+where:'');
  }catch(ignore){}
 }
 window.addEventListener('error',function(e){
  report(e.message||'Error de ejecución',e.filename?e.filename+':'+e.lineno+':'+e.colno:'');
 });
 window.addEventListener('unhandledrejection',function(e){
  const reason=e.reason;report(reason&&reason.message?reason.message:String(reason),'Promesa no gestionada');
 });
})();

const B={"car":{"Abarth":"500,500e,595,695,Grande Punto,Punto Evo,600e,Grande Panda","Aiways":"U5,U6","Alfa Romeo":"145,146,147,155,156,159,166,4C,8C,Giulia,Giulietta,GT,MiTo,Stelvio,Tonale,Alfasud,Arna,Brera,Junior,Montreal,Spider,Sprint","Alpine":"A110,A290,A310,A610,A110S,A110 R,Alpine GTA","Aston Martin":"DB7,DB9,DB11,DBS,Vantage,Vanquish,DBX,Rapide,DB12,DBX707,DBX S,Virage,Valhalla,Valour","Audi":"A1,A2,A3,A4,A5,A6,A7,A8,Q2,Q3,Q4 e-tron,Q5,Q6 e-tron,Q7,Q8,e-tron,TT,R8,100,200,80,90,A4 allroad,A6 allroad,A8 L,e-tron GT,Q8 e-tron,Q8 Sportback e-tron,RS3,RS4,RS5,RS6,RS7,RS Q3,RS Q8,S3,S4,S5,S6,S7,S8,SQ5,SQ7,SQ8","Bentley":"Arnage,Azure,Bentayga,Continental GT,Flying Spur,Mulsanne,Brooklands,Brooklands Coupe,Batur,Continental Flying Spur,Continental GTC,Mark VI,T-series","BMW":"Serie 1,Serie 2,Serie 3,Serie 4,Serie 5,Serie 6,Serie 7,Serie 8,X1,X2,X3,X4,X5,X6,X7,XM,Z3,Z4,i3,i4,i5,i7,i8,iX,iX1,iX2,iX3,C 650 Sport,C 650 GT,F 650,F 800 GT,F 800 S,F 800 ST,F 850 GS Adventure,F 900 GS,F 900 GS Adventure,G 450 X,K 100,K 1100 LT,K 1200 R,K 1200 S,K 1300 S,R 100,R 100 GS,R 1100 R,R 1150 R,R 1200 R,R 1200 RT,R 1250 RT,R 1300 R,R 1300 GS Adventure,R nineT Scrambler,S 1000 M,S 1000 XR,M 1000 RR,M 1000 R","BYD":"Atto 3,Dolphin,Han,Seal,Seal U,Tang,Seagull,Denza D9,Seal 6,Sealion 7,Sealion 5,Sealion 9,Dolphin Surf","Cadillac":"ATS,CTS,CT4,CT5,Escalade,SRX,XT4,XT5,XT6,BLS,CT6,DeVille,Escalade IQ,STS,XTS","Chevrolet":"Aveo,Captiva,Cruze,Epica,Kalos,Lacetti,Matiz,Orlando,Spark,Trax,Blazer,Camaro,Corvette,Equinox,Malibu,Silverado,Suburban,Tahoe,Trailblazer,Volt","Chrysler":"300C,PT Cruiser,Sebring,Voyager,Crossfire,Grand Voyager,Neon,Stratus","Citroën":"2CV,AX,Berlingo,C1,C2,C3,C3 Aircross,C3 Picasso,C4,C4 Cactus,C4 Picasso,C4 X,C5,C5 Aircross,C5 X,C6,C8,C-Elysée,DS3,Nemo,Saxo,Xantia,XM,Xsara,C3 Pluriel,C4 Aircross,C4 Spacetourer,C5 Tourer,DS4,DS5,Grand C4 Picasso,Grand C4 Spacetourer,ë-C3,ë-C4","Cupra":"Ateca,Born,Formentor,Leon,Tavascan,Terramar,Ateca VZ,Leon Sportstourer,Raval","Dacia":"Dokker,Duster,Jogger,Lodgy,Logan,Sandero,Spring,Bigster,Pick-Up,Solenza,SuperNova","Daewoo":"Espero,Evanda,Kalos,Lanos,Leganza,Matiz,Nexia,Nubira,Lacetti,Nubira Wagon","DFSK":"580,Glory 500,Glory 580,Glory ix5,Glory ix7,Fengon 5,Fengon 7,F5,ix5,ix7,Seres 3,Seres 5","DS Automobiles":"DS 3,DS 3 Crossback,DS 4,DS 4 Crossback,DS 5,DS 7,DS 7 Crossback,DS 9,DS 3 E-Tense,DS 4 E-Tense,DS 7 E-Tense,DS N°4,DS N°8","Ferrari":"296,348,360,458,488,812,California,F12,F430,FF,GTC4Lusso,Portofino,Purosangue,Roma,Testarossa,250,288 GTO,308,328,355,400,412,456,512,550,575M,599,612,812 Competizione,California T,Enzo,F8,LaFerrari,Lusso,Monza SP1,Monza SP2,SF90,296 GTB,296 GTS,12Cilindri","Fiat":"124 Spider,500,500e,500L,500X,600,600e,Bravo,Barchetta,Croma,Doblo,Ducato,Fiorino,Freemont,Grande Punto,Idea,Multipla,Panda,Punto,Scudo,Seicento,Stilo,Talento,Tipo,Uno,126,127,128,131,132,147,850,Cinquecento,Coupe,Fullback,Linea,Punto Evo,Regata,Ritmo,Stilo Uproad,Tempra,Tipo Cross,Topolino,Ulysse","Ford":"B-Max,C-Max,Capri,Connect,Cougar,Courier,EcoSport,Edge,Escape,Escort,Explorer,Fiesta,Focus,Fusion,Galaxy,Granada,Grand C-Max,Kuga,Maverick,Mondeo,Mustang,Probe,Puma,Ranger,Scorpio,Sierra,S-Max,Streetka,Taunus,Transit,Transit Courier,Tourneo Connect,Tourneo Courier,Tourneo Custom,Bronco,Consul,Excursion,Expedition,F-150,Flex,Ka,Ka+,Mustang Mach-E,Orion,Thunderbird,Windstar","Genesis":"G70,G80,G90,GV60,GV70,GV80,Electrified G80,Electrified GV70,G70 Shooting Brake,G80 Sport","Honda":"Accord,City,Civic,CR-V,CR-Z,FR-V,HR-V,Insight,Jazz,Legend,Prelude,e,ZR-V,CB1000 Hornet,CB1100,CB1300,CB250,CB300F,CB400,CB500,CB600F Hornet,CBF 125,CBF 500,CBF 600,CBF 1000,CBR1000RR-R,CRF1000L Africa Twin,CRF1100L Africa Twin Adventure Sports,CRF250R,CRF450R,CRF450RX,Forza 125,Forza 750,GB350,NTV 650,Pan European 1300,Silver Wing 400,ST1300,Varadero 1000,Vision 110","Hyundai":"Accent,Bayon,Coupe,Elantra,Getz,i10,i20,i30,i40,Ioniq,Ioniq 5,Ioniq 6,Kona,ix20,ix35,Matrix,Nexo,Santa Fe,Sonata,Tucson,Trajet,Veloster,Atos,Grandeur,ix55,Ioniq Electric,Ioniq Hybrid,Ioniq Plug-in,Palisade,Staria,Terracan","Infiniti":"EX,FX,G,M,Q30,Q50,Q60,QX30,QX50,QX70,EX37,FX35,FX37,FX50,QX60,QX80","Isuzu":"D-Max,Trooper,Campo,Faster,MU-X","Jaguar":"E-Pace,F-Pace,F-Type,I-Pace,S-Type,X-Type,XE,XF,XJ,XK,Daimler,Mark 2,XJ6,XJ8,XJR,XK8,XKR,X-Type Estate","Jeep":"Avenger,Cherokee,Commander,Compass,Gladiator,Grand Cherokee,Patriot,Renegade,Wrangler,CJ,Liberty,Wagoneer,Grand Wagoneer,Wrangler 4xe","Kia":"Carens,Carnival,Ceed,EV3,EV6,EV9,Niro,Optima,Picanto,Proceed,Rio,Sorento,Soul,Sportage,Stinger,Stonic,Venga,XCeed,Cerato,EV4,EV5,EV6 GT,EV9 GT-Line,K4,K5,Magentis,Opirus,Retona,Shuma,Stinger GT,Telluride","KGM":"Korando,Musso,Rexton,Tivoli,Torres,Actyon,Kyron,Musso Sports,Rodius,XLV","Lancia":"Delta,Flavia,Lybra,Musa,Phedra,Thema,Y,Ypsilon,Aurelia,Beta,Dedra,Fulvia,Gamma,Kappa,Prisma,Thesis,Zeta","Land Rover":"Defender,Discovery,Discovery Sport,Freelander,Range Rover,Range Rover Evoque,Range Rover Sport,Range Rover Velar,Defender 90,Defender 110,Defender 130,Discovery 4,Discovery 5,Freelander 2,Range Rover Classic,Range Rover Sport SV","Lexus":"CT,ES,GS,IS,LBX,LC,LFA,LM,LS,LX,NX,RC,RX,UX,GS F,IS F,LBX Morizo RR,LC Convertible,NX PHEV,RZ,SC","Lotus":"Eletre,Elise,Emira,Esprit,Evora,Exige,2-Eleven,3-Eleven,340R,Carlton,Europa,Evija,Exige Sport,Elan","Lucid":"Air,Gravity,Air Sapphire","Maserati":"Ghibli,GranCabrio,GranTurismo,Grecale,Levante,MC20,Quattroporte,Biturbo,GranSport,GranTurismo Folgore,MC12,Quattroporte VI,Shamal,Spyder","Mazda":"2,3,5,6,121,323,626,CX-3,CX-30,CX-5,CX-60,CX-7,CX-9,CX-8,CX-80,MX-30,MX-5,Premacy,RX-8,2 Hybrid,323F,929,BT-50,CX-4,CX-50,CX-90,Demio,MPV,MX-3,MX-6,Tribute","Mercedes-Benz":"190,Clase A,Clase B,Clase C,Clase CLA,Clase CLS,Clase E,Clase G,Clase GL,Clase GLA,Clase GLB,Clase GLC,Clase GLE,Clase GLS,Clase S,Clase SL,Clase SLC,Clase V,CLK,CL,CLC,EQA,EQB,EQC,EQE,EQS,EQV,GLK,ML,SLK,Sprinter,Vaneo,Viano,Vito,190E,200,220,Clase A Sedan,Clase C Coupé,Clase C Estate,Clase E All-Terrain,Clase E Coupé,Clase G 4x4²,Clase GLC Coupé,Clase GLE Coupé,Clase R,Clase S Coupé,Clase T,Clase X,CLS,GL,GLA,GLC,GLS,MB 100,SLR McLaren,SLS AMG,AMG GT,AMG GT 4 puertas,EQS SUV","MG":"3,4,5,ZS,HS,EHS,Marvel R,Cyberster,MG4,MG5,MG6,MG7,ZS EV,MG F,TF","MINI":"Clubman,Clubvan,Cooper,Countryman,Coupe,Electric,Paceman,Roadster,Aceman,Cabrio,Cooper S,Cooper SE,Countryman Electric,Countryman S,John Cooper Works","Mitsubishi":"ASX,Carisma,Colt,Eclipse Cross,Galant,Grandis,L200,Lancer,Montero,Outlander,Pajero,Pinin,Space Star,Space Wagon,3000GT,ASX PHEV,Colt CZC,Delica,i-MiEV,Lancer Evolution,Outlander PHEV,Space Runner","Nissan":"370Z,Almera,ariya,Cabstar,Evalia,GT-R,Juke,Leaf,Micra,Murano,Navara,Note,NV200,NV300,NV400,Pathfinder,Patrol,Primera,Pulsar,Qashqai,Serena,Terrano,Townstar,X-Trail,200SX,350Z,400Z,Almera Tino,Bluebird,Interstar,Maxima,Primastar,Silvia,Sunny,Terrano II,Vanette","Opel":"Adam,Agila,Ampera,Astra,Calibra,Combo,Corsa,Crossland,Grandland,GT,Insignia,Kadett,Karl,Meriva,Mokka,Movano,Omega,Signum,Tigra,Vectra,Vivaro,Zafira,Antara,Ascona,Campo,Cascada,Combo Life,Commodore,Crossland X,Frontera,Frontera Electric,Grandland X,Insignia Country Tourer,Manta,Monterey,Rekord,Senator,Speedster,Tigra TwinTop","Peugeot":"1007,106,107,108,2008,205,206,207,208,3008,301,305,306,307,308,4007,4008,405,406,407,408,5008,508,605,607,806,807,iOn,Partner,RCZ,Rifter,Traveller,Expert,Boxer,Citystar 125,Geopolis 300,Jetforce 125,Looxor 125,Speedfight 2,Speedfight 3,Speedfight 4,Sum-up 125","Polestar":"1,2,3,4,Polestar 2 BST,Polestar 5,Polestar 6","Porsche":"718 Boxster,718 Cayman,911,918,924,928,944,968,Boxster,Cayenne,Cayman,Macan,Panamera,Taycan,356,550,597,904,906,907,908,910,917,959,Boxster Spyder,Cayman GT4,Cayenne Coupe,Macan Electric,911 Dakar,911 GT3,911 Turbo,Panamera Sport Turismo","Renault":"Alaskan,Arkana,Austral,Avantime,Captur,Clio,Espace,Express,Fluence,Grand Scenic,Kadjar,Kangoo,Koleos,Laguna,Latitude,Master,Megane,Modus,Rafale,Scenic,Symbioz,Talisman,Thalia,Trafic,Twingo,Twizy,Vel Satis,Zoe,4,5,8,9,11,12,14,16,18,19,21,25,30,Alpine GTA,Caravelle,Chamade,Clio Grandtour,Clio V6,Grand Espace,Kangoo E-Tech,Laguna Coupe,Laguna Grandtour,Master E-Tech,Megane E-Tech,Modus Grand,Ondine,Rapid,Rodeo,Rafale E-Tech,Super 5,Twingo E-Tech,Wind","Rolls-Royce":"Cullinan,Dawn,Ghost,Phantom,Spectre,Wraith","Rover":"25,45,75,200,400,600,800,Streetwise,100,200 Coupe,800 Coupe,Metro,Mini,SD1","Saab":"9-3,9-5,900,9000,90,95,96,99,900 Cabrio,9-4X,9-7X","SEAT":"Alhambra,Altea,Arona,Arosa,Ateca,Cordoba,Exeo,Ibiza,Leon,Mii,Tarraco,Toledo,600,850,Marbella,Malaga,Inca,Leon ST","Škoda":"Citigo,Enyaq,Fabia,Kamiq,Karoq,Kodiaq,Octavia,Scala,Superb,Yeti,Elroq,Roomster,Rapid,100,105,110,120,Favorit,Felicia,Forman,Enyaq Coupe,Octavia RS,Superb Combi","smart":"#1,#3,Forfour,Fortwo,Roadster,Crossblade,Forfour EQ,Fortwo Cabrio,Roadster Coupe","Subaru":"BRZ,Forester,Impreza,Justy,Legacy,Levorg,Outback,Solterra,Tribeca,WRX,XV,Baja,Exiga,Legacy Outback,SVX,WRX STI","Suzuki":"Across,Alto,Baleno,Ignis,Jimny,Kizashi,Liana,S-Cross,Samurai,Splash,Swift,SX4,Vitara,Wagon R,B-King,DR 350,DR 650,DR-Z 400 SM,GSX 1100,GSX 1300R,GSX-R750,GSX-R1100,GSX-S950,GSX-S1000GT,Intruder 800,Intruder 1400,RF 600,SV650S,V-Strom 250,V-Strom 650 XT,V-Strom 800DE,V-Strom 1050DE","Tesla":"Model 3,Model S,Model X,Model Y,Cybertruck,Roadster,Semi","Toyota":"Auris,Aygo,Aygo X,Avensis,C-HR,Camry,Carina,Celica,Corolla,GR86,GR Supra,GR Yaris,Hiace,Hilux,iQ,Land Cruiser,Prius,Proace,Proace City,RAV4,Starlet,Urban Cruiser,Verso,Yaris,Alphard,Celica GT-Four,Corolla Cross,GR Corolla,Mirai,Previa,Proace Verso,Supra,Verso-S","Volkswagen":"Amarok,Arteon,Beetle,Bora,Caddy,California,Caravelle,CC,Crafter,Eos,Fox,Golf,ID.3,ID.4,ID.5,ID.7,ID.Buzz,Jetta,Lupo,Multivan,New Beetle,Passat,Phaeton,Polo,Scirocco,Sharan,T-Cross,T-Roc,Tiguan,Touareg,Touran,Transporter,Up!,Derby,ID. Buzz Cargo,ID.2all,ID.7 Tourer,Passat Alltrack,Passat CC,Polo Cross,Santana,Tayron,Taigo,XL1","Volvo":"C30,C40,C70,S40,S60,S70,S80,S90,V40,V50,V60,V70,V90,XC40,XC60,XC70,XC90,EX30,EX40,EX90,240,340,440,460,480,740,760,850,940,960,C40 Recharge,V90 Cross Country,XC40 Recharge,XC60 Recharge,XC90 Recharge","Xpeng":"G6,G9,P7,G3,P5,X9","Zeekr":"001,X,X1,001 FR,007,009,Mix,7X"},"moto":{"AEON":"Elite,Overland,Urban,Cobra 50,Cobra 100,Elite 300,Urban 350","AJP":"PR3,PR4,PR5,SPR,PR7","Aprilia":"Atlantic,Dorsoduro,ETV Caponord,Mana,Pegaso,RS 125,RS 250,RS 457,RS 660,RSV4,Shiver,SR 50,SR GT,Tuono 125,Tuono 660,Tuono V4,Area 51,CapoNord 1200,Classic 50,ETV 1000,Leonardo 125,RS 50,RS 125 GP Replica,Scarabeo 125,Scarabeo 250,SR 125,SR 150,SRV 850,Tuareg 660","Benelli":"BN 125,BN 302,Leoncino 250,Leoncino 500,Leoncino 800,TRK 251,TRK 502,TRK 702,TRK 800,502C,TNT 125,TNT 300,TNT 600,752S,902S,Leoncino 125,Leoncino 800 Trail,TRK 502 X,TRK 702 X,TNT 899,Tornado 900","Benda":"Chinchilla 300,Dark Flag 500,LFC 700,Napoleon 500,Rock 300,Rock 500,Redstone 500","Beta":"RR 2T,RR 4T,RR Motard,Xtrainer,Alp,ALP 200,ALP 4.0,RR 125,RR 200,RR 250,RR 300,RR 350,RR 390,RR 430,RR 480,RR 500","BMW":"C 400 GT,C 400 X,C 600 Sport,C 650 GT,C Evolution,F 650 GS,F 700 GS,F 750 GS,F 800 GS,F 800 R,F 850 GS,F 900 R,F 900 XR,G 310 GS,G 310 R,G 650 GS,K 1600 GT,K 1600 GTL,R  nineT,R 1100 GS,R 1150 GS,R 1200 GS,R 1250 GS,R 1300 GS,R 1300 RT,R 18,S 1000 R,S 1000 RR,S 1000 XR,C 650 Sport,F 650,F 800 GT,F 800 S,F 800 ST,F 850 GS Adventure,F 900 GS,F 900 GS Adventure,G 450 X,K 100,K 1100 LT,K 1200 R,K 1200 S,K 1300 S,R 100,R 100 GS,R 1100 R,R 1150 R,R 1200 R,R 1200 RT,R 1250 RT,R 1300 R,R 1300 GS Adventure,R nineT Scrambler,S 1000 M,M 1000 RR,M 1000 R","Brixton":"Crossfire 125,Crossfire 500,Cromwell 125,Cromwell 250,Cromwell 500,Felsberg 125,Rayburn 125,Crossfire 125 XS,Crossfire 500 X,Cromwell 1200,Felsberg 250,Felsberg 500,Rayburn 250","Can-Am":"Spyder F3,Spyder RT,Ryker,Spyder RT Limited,Spyder F3-S,Origin,Pulse","CFMOTO":"125 NK,250 NK,300 NK,300 SR,450 CL-C,450 MT,450 NK,450 SR,650 GT,650 MT,650 NK,650 TK,700 CL-X,700 MT,800 MT,800 NK,800 SR,1000 MT-X,125 CL-C,250 CL-X,500 SR,625 NK,700 CL-X Sport,700 CL-X Heritage,800 MT Explore,800 MT Sport,800 MT-X,800 NK Advanced","Daelim":"Besbi 125,Daystar 125,NS 125,S3 125,S2 125,Roadwin 125,VC 125,VS 125","Derbi":"Boulevard 125,GPR 50,GPR 125,Mulhacen 125,Rambla 125,Senda 50,Terra 125,Variant Sport,Atlantis 50,GP1 50,GP1 125,senda DRD,Terra Adventure","Ducati":"Diavel,DesertX,Hypermotard,Monster,Multistrada,Panigale V2,Panigale V4,Scrambler,Streetfighter,SuperSport,1198,1299 Panigale,848,899 Panigale,996,998,Desmosedici RR,Hypermotard 698 Mono,Monster 696,Monster 797,Monster 821,Monster 937,Multistrada V2,Multistrada V4 RS,Panigale 899,Panigale 959,Panigale V4 R,Scrambler 1100,Streetfighter V4,SuperSport 950","Fantic":"Caballero 125,Caballero 500,Caballero 700,Enduro,XX 125,XXF 250,Caballero 250,Caballero 500 Rally,Caballero 700 Rally,Imola 125,Stealth 125","FB Mondial":"HPS 125,HPS 300,Imola 125,Pagani 125,SMX 125,Spartan 125,Piega 125,SMX 300","GasGas":"EC 250,EC 300,ES 700,MC 125,MC 250,MC 450,SM 700,EC 125,EC 200,EC 350F,EC 450F,MC 350F,MC  MC 65","Gilera":"DNA 50,Fuoco 500,Nexus 300,Nexus 500,Runner 50,Runner 125,Runner 200,Runner 180,Runner VX 125,Typhoon 125","Harley-Davidson":"Breakout,Electra Glide,Fat Boy,Heritage Classic,Iron 883,LiveWire,Pan America,Road Glide,Road King,Softail,Sportster,Street Bob,Street Glide,Dyna,Electra Glide Ultra Classic,Forty-Eight,Low Rider,Pan America 1250 Special,Softail Heritage,Street 750,VRSC V-Rod","Honda":"ADV 350,CB125F,CB125R,CB300R,CB500F,CB500X,CB650F,CB650R,CB750 Hornet,CB1000R,CBR125R,CBR250R,CBR300R,CBR500R,CBR600RR,CBR650R,CBR900RR,CBR1000RR,CRF250L,CRF300L,CRF300 Rally,CRF450L,CRF1100L Africa Twin,Forza 125,Forza 250,Forza 300,Forza 350,Forza 750,GL1800 Gold Wing,Monkey,NC700X,NC750X,NT1100,PCX 125,Rebel 500,Rebel 1100,SH 125,SH 150,SH 300,SH 350,Super Cub 125,Transalp 750,X-ADV,XL750 Transalp,CB1000 Hornet,CB1100,CB1300,CB250,CB300F,CB400,CB500,CB600F Hornet,CBF 125,CBF 500,CBF 600,CBF 1000,CBR1000RR-R,CRF1000L Africa Twin,CRF1100L Africa Twin Adventure Sports,CRF250R,CRF450R,CRF450RX,GB350,NTV 650,Pan European 1300,Silver Wing 400,ST1300,Varadero 1000,Vision 110","Husqvarna":"701 Enduro,701 Supermoto,Norden 901,Svartpilen 125,Svartpilen 401,Svartpilen 801,Vitpilen 401,Vitpilen 701,401 Svartpilen,401 Vitpilen,701 Vitpilen,FE 250,FE 350,FE 450,FE 501,TE 150,TE 250,TE 300,TC 125,TC 250","Indian":"Chief,Chieftain,FTR,Scout,Springfield,Roadmaster,Challenger,Chief Bobber,Chief Dark Horse,Scout Bobber,Scout Sixty,Super Chief,Super Scout","Italjet":"Dragster 125,Dragster 200,Dragster 300","Jawa":"350,42,Perak,350 OHC,660 Sportard,Perak 350","Kawasaki":"Eliminator 500,KLE 500,KLR 650,KLV 1000,KX 250,KX 450,Ninja 125,Ninja 250,Ninja 300,Ninja 400,Ninja 500,Ninja 650,Ninja 1000SX,Ninja H2,Ninja ZX-4R,Ninja ZX-6R,Ninja ZX-10R,Ninja ZX-14R,Versys 300,Versys 650,Versys 1000,Vulcan S,W 800,Z125,Z300,Z400,Z500,Z650,Z750,Z800,Z900,Z1000,Z H2,ER-5,ER-6n,GPZ 500,GPZ 900R,KLE 650 Versys,KLR 600,KLX 250,KLX 300,Ninja 600,Ninja 750,Ninja 900,Ninja 1000,Ninja 1100SX,Versys 1100,VN 900,Vulcan 900,W 650,W 800 Cafe,Z 650 RS,Z 650 S,Z 750,Z 900 RS,Z 1000 SX,ZZR 600,ZZR 1100,ZZR 1400","Keeway":"ARN 125,Blackster 250,Cityblade 125,Fact 50,Logik 125,Outlook 125,RKS 125,Superlight 125,Vieste 300,K-Light 125,K-Light 202,Vieste 125,Vieste 300 XDV","KTM":"125 Duke,200 Duke,250 Duke,390 Duke,690 Duke,790 Duke,890 Duke,990 Duke,1290 Super Duke,RC 125,RC 200,RC 390,RC 8C,390 Adventure,790 Adventure,890 Adventure,1290 Super Adventure,250 EXC,300 EXC,350 EXC-F,450 EXC-F,500 EXC-F,1050 Adventure,1090 Adventure,1190 Adventure,125 Enduro R,125 SMC R,390 Enduro R,390 SMC R,690 Enduro R,690 SMC R,790 Adventure R,890 SMT,990 Adventure,1290 Super Adventure R,1290 Super Adventure S,1290 Super Duke GT,250 SX,300 SX,350 SX-F,450 SX-F","Kymco":"Agility 50,Agility 125,AK 550,DTX 125,DTX 360,Downtown 125,Downtown 350,Grand Dink 125,Like 125,People S 125,Super Dink 125,Super Dink 350,Xciting 400,Agility City 125,AK 550 Premium,Downtown 300i,Grand Dink 250,People 250,People GT 300,Super Dink 125i,Super Dink 300i,Venox 250,X-Town 125,X-Town 300","Lambretta":"V50,V125,V200,X125,X300,G350 Special","Macbor":"Eight Mile 125,Fun 125,Johnny Be Good 125,Montana XR1,Montana XR5,Rockster 125,Eight Mile 500,Montana XR3,Montana XR5 510,Rockster 410","Malaguti":"Dune 125,Madison 300,Monte Pro 125,XSM 125,Madison 125,Madison 400,Spidermax 500","Mash":"Black Seven 125,Five Hundred,Seventy 125,Side Force,Two Fifty,Dirt Track 125,Force 400,Seventy 250,TT40","MBK":"Booster,BW's,Doodo,Flame,Skyliner,Nitro,Skyliner 125,Thunder","Montesa":"Cota 4RT,Cota 301RR,Cota 125,Cota 315R,Cota 4RT 260,Enduro 360","Moto Guzzi":"California,Griso,Norge,V7,V9,V85 TT,V100 Mandello,850 Le Mans,Audace,California 1400,Daytona,Griso 8V,Stelvio 1200,V7 Stone,V7 Special,V85 TT Travel","Moto Morini":"Calibro,Corsaro,Granpasso,Seiemmezzo,X-Cape,3 1/2,1200 Corsaro,1200 Granpasso,X-Cape 650,X-Cape 700","MV Agusta":"Brutale,F3,F4,Lucky Explorer,Rivale,Turismo Veloce,F4 1000,Brutale 800,Brutale 1000,Dragster 800,Superveloce 800,Turismo Veloce Lusso","NIU":"MQi,NQi,RQi,BQi,CQi,Gova 3,UQi","Orcal":"Astor 125,SK 01,SK 03,Tabor 125,Astor 300,Flat 4,SK 03 300","Peugeot":"Belville 125,Django 125,Jet Force,Kisbee 50,Metropolis 400,Tweet 125,XP400,Citystar 125,Geopolis 300,Jetforce 125,Looxor 125,Speedfight 2,Speedfight 3,Speedfight 4,Sum-up 125","Piaggio":"Beverly 300,Beverly 400,Fly 125,Liberty 50,Liberty 125,Medley 125,MP3 300,MP3 400,MP3 500,MP3 530,Typhoon 50,X10,Zip 50,Beverly 125,Beverly 350,Hexagon 125,Liberty 150,Medley 150,MP3 250,MP3 350,MP3 400 HPE,MP3 500 LT,NRG 50,Runner 50,Skipper 125,Typhoon 125,X7,X8,X9","QJMotor":"Fort 4.0,SRK 125,SRK 400,SRK 600,SRK 800,SRV 300,SRV 550,SRT 550,SRT 700,SRT 800,SRK 125 S,SRK 300,SRK 700,SRK 900,SRV 125,SRV 700,SRT 600,SRT 700 SX,SRT 900,SX 125","Rieju":"Aventura 500,MRT 50,MRT 125,Marathon 125,MR 300,RS3,Tango 125,Aventura 125,Aventura 307,Century 125,Marathon 200,MR 250,MR 450,MX 50,Tango 50","Royal Enfield":"Bullet 350,Classic 350,Continental GT 650,Himalayan 411,Himalayan 450,Hunter 350,Interceptor 650,Meteor 350,Super Meteor 650,Shotgun 650,Bullet 500,Classic 500,Continental GT 535,Electra 350,Electra 500,Goan Classic 350,Himalayan 650,Interceptor Bear 650,Scram 411,Scram 440","Segway":"E125S,E300SE,E110S,E125,E250S","Sherco":"SE 125,SE 250,SE 300,SEF 250,SEF 300,SEF 450,SM 125,SE 125 Factory,SE 250 Factory,SE 300 Factory,SEF 300 Factory,SEF 450 Factory,ST 125,ST 250,ST 300","Silence":"S01,S02,S04,S01+,S01 Connected,S02 Low Speed,S02 High Speed,S03","SWM":"Ace of Spades,Gran Milano,RS 125R,RS 300R,Superdual,Tourismo,Gran Turismo 440,RS 500 R,Silver Vase 650,Superdual X","SYM":"ADX 125,ADX 300,CruiSym 300,Jet 14,Jet X,Joymax Z+,Joyride 125,Maxsym 400,Orbit 50,Symphony 50,Symphony 125,Cruisym 125,Jet 4 RX,Jet X 125,Joymax 300,Maxsym TL 508,Symphony ST 125,Wild 125","Suzuki":"Address 110,Bandit 600,Bandit 650,Bandit 1200,Burgman 125,Burgman 200,Burgman 400,Burgman 650,DL 650 V-Strom,DL 800 V-Strom,DL 1050 V-Strom,DR-Z400,GS500,GSF 650,GSX-8R,GSX-8S,GSX-R125,GSX-R600,GSX-R750,GSX-R1000,GSX-S125,GSX-S750,GSX-S1000,Hayabusa,Katana,SV650,VanVan 125,B-King,DR 350,DR 650,DR-Z 400 SM,GSX 1100,GSX 1300R,GSX-R1100,GSX-S950,GSX-S1000GT,Intruder 800,Intruder 1400,RF 600,SV650S,V-Strom 250,V-Strom 650 XT,V-Strom 800DE,V-Strom 1050DE","Super Soco":"CPx,TC,TS,TSx,CUx,TC Max,TS Street Hunter","Triumph":"Bonneville Bobber,Bonneville Speedmaster,Bonneville T100,Bonneville T120,Daytona 660,Daytona 675,Rocket 3,Scrambler 400,Scrambler 900,Scrambler 1200,Speed 400,Speed Triple,Street Triple,Street Twin,Thruxton,Tiger 660,Tiger 800,Tiger 850,Tiger 900,Tiger 1200,Trident 660,Bonneville T100 Black,Bonneville T120 Black,Daytona  Moto2 765,Daytona 955i,Explorer 1200,Legend TT,Speed Four,Speed Triple 1050,Speed Triple 1200 RS,Street Scrambler,Street Triple 765,Tiger 1050,Tiger 800 XC,Tiger 900 GT,Tiger 900 Rally,Tiger Sport 660,Tiger Sport 800","Ural":"Gear Up,cT,M70,Retro,T","Vespa":"946,Elettrica,GTS 125,GTS 250,GTS 300,GTV,Primavera 50,Primavera 125,Primavera 150,Sprint 50,Sprint 125,Sprint 150,ET2,ET4,GTS Super 300,GT 125,GT 200,GT 250,LX 50,LX 125,PK 50,PK 125,PX 125,PX 200","Vmoto":"CPx,CUx,Stash,CPx Explorer,VS1","Voge":"300AC,300DS,300R,500AC,500DS,650DS,650DSX,900DSX,SR1,SR4,SR16,300 Rally,525DSX,525R,525RR,625DSX,650R,DS900X,SR3,SR4 Max,SR16 125,SR16 200","Yamaha":"Aerox 50,MT-03,MT-07,MT-09,MT-10,NMAX 125,NMAX 155,TDM 900,TMAX 500,TMAX 530,TMAX 560,Tracer 7,Tracer 9,Tricity 125,Tricity 300,TT-R 125,XJ6,XMAX 125,XMAX 250,XMAX 300,XSR 700,XSR 900,YBR 125,YZF-R125,YZF-R3,YZF-R6,YZF-R7,YZF-R1,Tenere 700,125 XSR,125 MT,125 Tricity,125 NMAX,125 XMAX,125 YZF-R,250 Majesty,250 XMAX,350 Majesty,400 Majesty,450 MT,500 TMAX,600 Fazer,600 FZ6,600 XJ,600 XT,650 Drag Star,660 Tenere,700 Raptor,750 Super Tenere,900 Diversion,900 FZ,900 Tracer,1000 Fazer,1000 FZ1,1000 R1,1100 Bulldog,1200 Super Tenere,1300 FJR,DT 125,Majesty 400,WR 125,WR 250,WR 450,XJ 900,XJR 1300,XT 660,XT 1200,Zuma","Zero":"DS,DSR,FX,SR,SR/F,SR/S,DSR/X,FXE,S,SF,SR-X","Zontes":"125 D,125 G,125 M,125 U,125 X,310 T,310 V,310 X,350 D,350 E,350 R,350 T,350 X,703 F,703 RR,125 C,125 GK,125 U1,310 R,310 T2,350 GK,350 X1,368 G,368 K,368 Q"}};
const IC={car:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 17H3v-5l2-5h14l2 5v5h-2M3 12h18M9 17h6"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/></svg>',moto:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="5.500" cy="16" r="3.500"/><circle cx="18.500" cy="16" r="3.500"/><path d="M5.500 16L9 10h6l3.500 6M12 16h-1.500L9 10M15 10l-1.500-4H11"/></svg>',edit:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l4-1L19 8l-3-3L5 16zM14 7l3 3"/></svg>',fuel:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 21V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v17M3 21h14M7 6h6v5H7zM16 8h2l2 2v7a2 2 0 0 0 4 0v-5l-2-2"/></svg>',cal:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="17" rx="2"/><path d="M16 2v4M8 2v4M3 9h18M8 13h3M8 17h2"/></svg>',file:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h8"/></svg>'};
const T=['Reparación','Mantenimiento','ITV','Seguro','Factura','Repostaje','Otro'];
// Modelo de recordatorio independiente del historial. Mantener campos simples/serializables facilita su migración a Android.
function normalizeReminder(x){return {id:String(x.id),v:String(x.v||''),type:String(x.type||'custom'),title:String(x.title||x.t||'Recordatorio'),dueDate:String(x.dueDate||x.date||''),dueKm:x.dueKm==null?'':String(x.dueKm),repeatUnit:String(x.repeatUnit||'none'),repeatEvery:Math.max(1,parseInt(x.repeatEvery,10)||1),leadDays:Math.max(0,parseInt(x.leadDays==null?30:x.leadDays,10)||0),leadKm:Math.max(0,parseInt(x.leadKm==null?1000:x.leadKm,10)||0),enabled:x.enabled!==false,notes:String(x.notes||''),createdAt:String(x.createdAt||new Date().toISOString()),updatedAt:String(x.updatedAt||new Date().toISOString()),lastCompletedAt:String(x.lastCompletedAt||''),sourceDocId:String(x.sourceDocId||'')}}
let S={v:[],r:[],k:[],m:[]},view='i',cm=new Date(),sel='',fv='',fq='',ft='',vehiclePhotoDraft='';
let dataRecoveryBlocked=true,dataRecoveryReason='Comprobando el estado de recuperación antes de habilitar la aplicación.',dataRecoveryLoadValid=false;
let recoveryCandidateId='',recoveryCandidateIds=[],recoveryPreviewReady=false,recoveryBusy=false,recoveryStatus='';
const RECOVERY_LOCK_KEY='garage-recovery-lock';
const RECOVERY_DB_NAME='MiGarajeRecovery1';
const RECOVERY_JOURNAL_DB_NAME='MiGarajeRecoveryJournal1';
let recoveryDB=null;
let recoveryJournalDB=null;
function openRecoveryJournalDB(){
 return new Promise((resolve,reject)=>{
  if(recoveryJournalDB){try{if(recoveryJournalDB.objectStoreNames.contains('operations'))return resolve(recoveryJournalDB)}catch(e){}}
  let req;
  try{req=indexedDB.open(RECOVERY_JOURNAL_DB_NAME,1)}catch(e){reject(e);return}
  req.onupgradeneeded=()=>{
   const db=req.result;
   if(!db.objectStoreNames.contains('operations'))db.createObjectStore('operations',{keyPath:'id'});
  };
  req.onsuccess=()=>{
   const db=req.result;
   db.onversionchange=()=>{db.close();if(recoveryJournalDB===db)recoveryJournalDB=null};
   db.onclose=()=>{if(recoveryJournalDB===db)recoveryJournalDB=null};
   recoveryJournalDB=db;resolve(db);
  };
  req.onerror=()=>reject(req.error||new Error('No se pudo abrir el diario de recuperación'));
  req.onblocked=()=>reject(new Error('El diario de recuperación está bloqueado por otra pestaña'));
 });
}
function recoveryJournalWrite(record){
 if(!record||record.id!=='restore'||record.schema!==1||typeof record.backupId!=='string'||!record.backupId||typeof record.state!=='string')return Promise.reject(new Error('Registro del diario de recuperación no válido'));
 return openRecoveryJournalDB().then(db=>new Promise((resolve,reject)=>{
  let tx;
  try{tx=db.transaction('operations','readwrite');tx.objectStore('operations').put(record)}
  catch(e){reject(e);return}
  tx.oncomplete=()=>resolve(true);
  tx.onerror=()=>reject(tx.error||new Error('No se pudo guardar el diario de recuperación'));
  tx.onabort=()=>reject(tx.error||new Error('Se canceló el guardado del diario de recuperación'));
 }));
}
function recoveryJournalRead(){
 return openRecoveryJournalDB().then(db=>new Promise((resolve,reject)=>{
  let tx,req,value=null;
  try{tx=db.transaction('operations','readonly');req=tx.objectStore('operations').get('restore')}
  catch(e){reject(e);return}
  req.onsuccess=()=>{value=req.result||null};
  req.onerror=()=>{try{tx.abort()}catch(e){}};
  tx.oncomplete=()=>resolve(value);
  tx.onerror=()=>reject(tx.error||new Error('No se pudo leer el diario de recuperación'));
  tx.onabort=()=>reject(tx.error||new Error('Se canceló la lectura del diario de recuperación'));
 }));
}
function recoveryJournalDelete(){
 return openRecoveryJournalDB().then(db=>new Promise((resolve,reject)=>{
  let tx;
  try{tx=db.transaction('operations','readwrite');tx.objectStore('operations').delete('restore')}
  catch(e){reject(e);return}
  tx.oncomplete=()=>resolve(true);
  tx.onerror=()=>reject(tx.error||new Error('No se pudo retirar el diario de recuperación'));
  tx.onabort=()=>reject(tx.error||new Error('Se canceló la retirada del diario de recuperación'));
 }));
}
async function writeRecoveryJournal(backupId,state,details={}){
 const previous=await recoveryJournalRead();
 const now=new Date().toISOString();
 const record={
  id:'restore',schema:1,backupId,state,
  startedAt:previous&&previous.backupId===backupId?previous.startedAt:now,
  updatedAt:now,
  stores:['garage','files'],
  targetDigest:typeof details.targetDigest==='string'?details.targetDigest:'',
  previousDigest:typeof details.previousDigest==='string'?details.previousDigest:'',
  attachmentCount:Number.isSafeInteger(details.attachmentCount)?details.attachmentCount:null
 };
 await recoveryJournalWrite(record);
 return record;
}

function openRecoveryDB(){
 return new Promise((resolve,reject)=>{
  if(recoveryDB){try{if(recoveryDB.objectStoreNames.contains('locks'))return resolve(recoveryDB)}catch(e){}}
  let req;
  try{req=indexedDB.open(RECOVERY_DB_NAME,1)}catch(e){reject(e);return}
  req.onupgradeneeded=()=>{
   const db=req.result;
   if(!db.objectStoreNames.contains('locks'))db.createObjectStore('locks',{keyPath:'id'});
  };
  req.onsuccess=()=>{
   const db=req.result;
   db.onversionchange=()=>{db.close();if(recoveryDB===db)recoveryDB=null};
   db.onclose=()=>{if(recoveryDB===db)recoveryDB=null};
   recoveryDB=db;resolve(db);
  };
  req.onerror=()=>reject(req.error||new Error('No se pudo abrir el registro de recuperación'));
  req.onblocked=()=>reject(new Error('El registro de recuperación está bloqueado por otra pestaña'));
 });
}
function recoveryLockWrite(record){
 return openRecoveryDB().then(db=>new Promise((resolve,reject)=>{
  let tx;
  try{tx=db.transaction('locks','readwrite');tx.objectStore('locks').put(record)}
  catch(e){reject(e);return}
  tx.oncomplete=()=>resolve(true);
  tx.onerror=()=>reject(tx.error||new Error('No se pudo guardar el bloqueo de recuperación'));
  tx.onabort=()=>reject(tx.error||new Error('Se canceló el guardado del bloqueo'));
 }));
}
function recoveryLockRead(){
 return openRecoveryDB().then(db=>new Promise((resolve,reject)=>{
  let tx,req,value=null;
  try{tx=db.transaction('locks','readonly');req=tx.objectStore('locks').get('recovery')}
  catch(e){reject(e);return}
  req.onsuccess=()=>{value=req.result||null};
  req.onerror=()=>{try{tx.abort()}catch(e){}};
  tx.oncomplete=()=>resolve(value);
  tx.onerror=()=>reject(tx.error||new Error('No se pudo leer el registro de recuperación'));
  tx.onabort=()=>reject(tx.error||new Error('Se canceló la lectura del registro de recuperación'));
 }));
}
function recoveryLockDelete(){
 return openRecoveryDB().then(db=>new Promise((resolve,reject)=>{
  let tx;
  try{tx=db.transaction('locks','readwrite');tx.objectStore('locks').delete('recovery')}
  catch(e){reject(e);return}
  tx.oncomplete=()=>resolve(true);
  tx.onerror=()=>reject(tx.error||new Error('No se pudo retirar el bloqueo de recuperación'));
  tx.onabort=()=>reject(tx.error||new Error('Se canceló la retirada del bloqueo'));
 }));
}
async function setRecoveryLock(reason,state='recovery-required',metadata={}){
 const record={id:'recovery',state,reason:String(reason||''),createdAt:new Date().toISOString(),backupId:metadata&&typeof metadata.backupId==='string'?metadata.backupId:''};
 let localSaved=false;
 try{localStorage.setItem(RECOVERY_LOCK_KEY,JSON.stringify(record));localSaved=true}catch(e){}
 let dbSaved=false;
 try{await recoveryLockWrite(record);dbSaved=true}catch(e){}
 if(!localSaved||!dbSaved)throw new Error('No se pudo guardar el bloqueo de recuperación en ambos almacenes');
 return true;
}
// Primero se elimina el marcador IndexedDB; el marcador local se conserva hasta confirmar ese borrado.
async function clearRecoveryLockStores(){
 let dbCleared=false;
 try{await recoveryLockDelete();dbCleared=true}catch(e){}
 if(!dbCleared)return false;
 let localCleared=false;
 try{localStorage.removeItem(RECOVERY_LOCK_KEY);localCleared=true}catch(e){}
 return localCleared;
}
async function verifyRecoveryLockAtStartup(){
 const record=await recoveryLockRead();
 const journal=await recoveryJournalRead();
 let localRecord=null;
 try{const raw=localStorage.getItem(RECOVERY_LOCK_KEY);if(raw)localRecord=JSON.parse(raw)}catch(e){throw new Error('No se pudo consultar el bloqueo local')}
 const candidates=[record&&record.backupId,localRecord&&localRecord.backupId,journal&&journal.backupId,
  ...(Array.isArray(record&&record.backupIds)?record.backupIds:[]),
  ...(Array.isArray(localRecord&&localRecord.backupIds)?localRecord.backupIds:[])].filter(id=>typeof id==='string'&&id);
 recoveryCandidateIds=[...new Set(candidates)];
 recoveryCandidateId=recoveryCandidateIds.length===1?recoveryCandidateIds[0]:'';
 recoveryPreviewReady=false;recoveryStatus='';
 if(record||localRecord||journal){
  dataRecoveryBlocked=true;
  dataRecoveryReason=journal?'Hay una operación de restauración pendiente registrada.':'Se detectó una recuperación pendiente en uno de los registros de seguridad.';
  return;
 }
 if(!dataRecoveryLoadValid){
  dataRecoveryBlocked=true;
  dataRecoveryReason='Los datos principales no han superado la validación inicial.';
  return;
 }
 dataRecoveryBlocked=false;
 dataRecoveryReason='';
}
const validStoredRecords=value=>Array.isArray(value)&&value.every(x=>x&&typeof x==='object'&&!Array.isArray(x)&&x.id!=null&&String(x.id).length>0);
let storedGarageRawAtLoad=null;
try{
 const recoveryLock=localStorage.getItem(RECOVERY_LOCK_KEY);
 if(recoveryLock){
  dataRecoveryBlocked=true;
  dataRecoveryReason='Se detectó una restauración anterior que no pudo completarse con seguridad.';
 }else{
  const storedText=localStorage.getItem('garage');
  storedGarageRawAtLoad=storedText;
  if(storedText!==null){
   const raw=JSON.parse(storedText);
   if(!raw||typeof raw!=='object'||Array.isArray(raw)||!validStoredRecords(raw.v)||!validStoredRecords(raw.r)||(raw.k!=null&&!validStoredRecords(raw.k))||(raw.m!=null&&!validStoredRecords(raw.m)))throw new Error('La estructura de los datos guardados no es válida');
   S={v:raw.v,r:raw.r,k:raw.k||[],m:(raw.m||[]).map(normalizeReminder)};
  }
  dataRecoveryLoadValid=true;
 }
}catch(e){
 dataRecoveryBlocked=true;
 dataRecoveryReason='No se han podido leer o validar los datos guardados.';
 S={v:[],r:[],k:[],m:[]};
}
S.k=S.k||[];
// Último estado confirmado en localStorage; permite revertir la memoria si falla una escritura.
let persistedStateSnapshot=dataRecoveryBlocked?'':storedGarageRawAtLoad;
const $=s=>document.querySelector(s);
const safeImage=value=>{const v=String(value||'');return /^data:image\/(?:png|jpeg|webp|gif);base64,[a-z0-9+/=]+$/i.test(v)?v:'';};
async function withGarageWriteLock(operation){
 if(!navigator.locks||typeof navigator.locks.request!=='function')throw new Error('Este navegador no ofrece bloqueo seguro entre pestañas. No se ha modificado el almacenamiento.');
 return navigator.locks.request('mi-garaje-state-write-v1',{mode:'exclusive'},operation);
}
const save=async()=>{
 try{
  return await withGarageWriteLock(async()=>{
   if(!dataRecoveryBlocked){
    try{
     if(localStorage.getItem(RECOVERY_LOCK_KEY)!==null)blockForConcurrentRecovery();
     else if(localStorage.getItem('garage')!==persistedStateSnapshot){
      dataRecoveryBlocked=true;
      dataRecoveryReason='Los datos guardados han cambiado desde que se abrió esta sesión. Se ha bloqueado el guardado para evitar sobrescribir cambios de otra pestaña. Recarga Mi Garaje para cargar el estado actualizado.';
     }
    }catch(storageCheckError){
     dataRecoveryBlocked=true;
     dataRecoveryReason='No se ha podido comprobar la integridad del almacenamiento. Esta sesión permanecerá protegida hasta volver a abrir Mi Garaje.';
    }
   }
   if(dataRecoveryBlocked){
    try{render()}catch(e){}
    toast('Protección de datos activa: no se permite sobrescribir el almacenamiento.');
    return false;
   }
   try{
    const serialized=JSON.stringify(S);
    localStorage.setItem('garage',serialized);
    persistedStateSnapshot=serialized;
    return true;
   }catch(e){
    try{if(persistedStateSnapshot)S=JSON.parse(persistedStateSnapshot)}catch(rollbackError){dataRecoveryBlocked=true;dataRecoveryReason='Ha fallado el guardado y no se ha podido recuperar el último estado confirmado en memoria.'}
    toast('No se pudieron guardar los datos. Se ha conservado el último estado guardado; libera espacio o revisa el almacenamiento antes de volver a intentarlo.');
    return false;
   }
  });
 }catch(lockError){
  dataRecoveryBlocked=true;
  dataRecoveryReason='No se ha podido obtener el bloqueo seguro entre pestañas. No se ha permitido guardar para proteger los datos. Recarga Mi Garaje cuando el navegador vuelva a estar disponible.';
  try{render()}catch(e){}
  toast('No se ha podido proteger el guardado entre pestañas. No se han guardado cambios.');
  return false;
 }
};
async function activateDataRecoveryProtection(reason){
 dataRecoveryBlocked=true;
 dataRecoveryReason=String(reason||'No se ha podido garantizar la recuperación de los datos.');
 const recoveryReason=dataRecoveryReason;
 let localPrevious=null,dbPrevious=null;
 try{const raw=localStorage.getItem(RECOVERY_LOCK_KEY);if(raw)localPrevious=JSON.parse(raw)}catch(e){}
 try{dbPrevious=await recoveryLockRead()}catch(e){}
 let journalPrevious=null;
 try{journalPrevious=await recoveryJournalRead()}catch(e){}
 const candidates=[localPrevious&&localPrevious.backupId,dbPrevious&&dbPrevious.backupId,journalPrevious&&journalPrevious.backupId,...(Array.isArray(localPrevious&&localPrevious.backupIds)?localPrevious.backupIds:[]),...(Array.isArray(dbPrevious&&dbPrevious.backupIds)?dbPrevious.backupIds:[])].filter(id=>typeof id==='string'&&id);
 const backupIds=[...new Set(candidates)];
 const backupId=backupIds.length===1?backupIds[0]:'';
 const record={id:'recovery',state:'recovery-required',reason:recoveryReason,createdAt:new Date().toISOString(),backupId,backupIds};
 let localSaved=false;
 try{localStorage.setItem(RECOVERY_LOCK_KEY,JSON.stringify(record));localSaved=true}catch(e){}
 let dbSaved=false;
 try{await recoveryLockWrite(record);dbSaved=true}catch(e){}
 try{render()}catch(e){}
 return localSaved||dbSaved;
}
// Archivos adjuntos se guardan en IndexedDB para no llenar el localStorage.
let fileDB;
function dbFiles(){return new Promise((resolve,reject)=>{if(fileDB&&fileDB.objectStoreNames.contains('files'))return resolve(fileDB);const req=indexedDB.open('MiGarajeFiles13',1);req.onupgradeneeded=()=>{const db=req.result;if(!db.objectStoreNames.contains('files')){const st=db.createObjectStore('files',{keyPath:'id'});st.createIndex('vehicle','v',{unique:false})}};req.onblocked=()=>reject(new Error('El almacén de documentos está bloqueado por otra pestaña. Cierra las otras pestañas de Mi Garaje e inténtalo de nuevo.'));req.onsuccess=()=>{const db=req.result;db.onversionchange=()=>{db.close();if(fileDB===db)fileDB=null};db.onclose=()=>{if(fileDB===db)fileDB=null};fileDB=db;resolve(db)};req.onerror=()=>reject(req.error||new Error('No se pudo abrir el almacén de archivos'))})}
function fileReq(mode,fn){return dbFiles().then(db=>new Promise((resolve,reject)=>{let tx;try{tx=db.transaction('files',mode)}catch(e){reject(e);return}const st=tx.objectStore('files');let result;try{result=fn(st)}catch(e){try{tx.abort()}catch(ignore){}reject(e);return}tx.oncomplete=()=>resolve(result&&result.result);tx.onerror=()=>reject(tx.error||new Error('Error guardando archivos'));tx.onabort=()=>reject(tx.error||new Error('Operación cancelada'))}))}
function allFiles(){return dbFiles().then(db=>new Promise((resolve,reject)=>{const req=db.transaction('files','readonly').objectStore('files').getAll();req.onsuccess=()=>resolve(req.result||[]);req.onerror=()=>reject(req.error)}))}
// Todas las escrituras del lote comparten una única transacción IndexedDB.
function writeFilesAtomically({put=[],deleteIds=[]}={}){
 return dbFiles().then(db=>new Promise((resolve,reject)=>{
  let tx;
  try{tx=db.transaction('files','readwrite')}catch(e){reject(e);return}
  let settled=false;
  const fail=e=>{if(settled)return;settled=true;reject(e||new Error('No se pudo completar la operación de documentos'))};
  tx.oncomplete=()=>{if(settled)return;settled=true;resolve()};
  tx.onerror=()=>fail(tx.error||new Error('Error escribiendo documentos'));
  tx.onabort=()=>fail(tx.error||new Error('La operación de documentos se ha cancelado'));
  try{
   const store=tx.objectStore('files');
   for(const record of put)store.put(record);
   for(const id of deleteIds)store.delete(id);
  }catch(e){try{tx.abort()}catch(ignore){}fail(e)}
 }));
}
function deleteFile(id){return fileReq('readwrite',st=>st.delete(id))}
function clearFiles(){return fileReq('readwrite',st=>st.clear())}
function fileSize(n){if(n<1024)return n+' B';if(n<1024*1024)return (n/1024).toFixed(1)+' KB';return (n/1024/1024).toFixed(1)+' MB'}
function fileIcon(){return '<svg viewBox="0 0 24 24"><path d="M6 3h8l4 4v14H6zM14 3v5h5M9 13h6M9 17h6"/></svg>'}
function safeName(n){return String(n||'archivo').replace(/[\\/:*?"<>|]/g,'_')}

const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,5);
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const today=()=>iso(new Date());
const fmt=s=>s?s.split('-').reverse().join('/'):'';
const eur=n=>(+n||0).toLocaleString('es-ES',{minimumFractionDigits:2,maximumFractionDigits:2})+' €';
const a=(n,...p)=>'data-a="'+n+'" data-p="'+esc(JSON.stringify(p))+'"';
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const V=id=>S.v.find(x=>x.id==id);
const vn=id=>{const v=V(id);return v?v.brand+' '+v.model:'—'};
const km=v=>Math.max(+v.km||0,...S.r.filter(r=>r.v==v.id).map(r=>+r.km||0));
function toast(t){const e=$('#t');e.textContent=t;e.style.display='block';setTimeout(()=>e.style.display='none',2200)}
let pend='';function sure(k){if(pend==k)return true;pend=k;toast('Pulsa otra vez para confirmar');setTimeout(()=>pend='',3000);return false}
let handlingPop=false,modalHistory=false,appViewStack=[];
const validViews=['i','v','h','c','s','a'];
function go(v){if(!validViews.includes(v))return;if(v!==view){appViewStack.push(view);if(history.pushState)history.pushState({garageView:v,garageApp:true},'',location.href);view=v;render()}}
function backInApp(){if($('#md').firstElementChild){closeM();return}if(view==='i')return;if(appViewStack.length&&history.back){history.back();return}view='i';render()}
function clearModal(){releaseAttachmentUrls();const md=$('#md');if(md)md.innerHTML='';modalHistory=false}
function closeM(){const opened=!!$('#md').firstElementChild,wasModal=modalHistory;clearModal();if(opened&&wasModal&&!handlingPop&&history.state&&history.state.garageModal)history.back()}
function modal(h){const alreadyOpen=!!$('#md').firstElementChild;if(!alreadyOpen&&!handlingPop&&history.pushState){history.pushState({garageView:view,garageModal:true},'',location.href);modalHistory=true}$('#md').innerHTML='<div class="md"><section class="sh" role="dialog" aria-modal="true" aria-labelledby="dialog-title">'+h+'</section></div>';const title=$('#md .sh h2');if(title){title.id='dialog-title';title.tabIndex=-1;title.focus()}enhanceLongSelects($('#md .sh'));labelControls($('#md .sh'));} 
function labelControls(root){if(!root)return;root.querySelectorAll('input,select,textarea').forEach(el=>{if(el.type==='hidden')return;let label=el.id&&root.querySelector('label[for="'+CSS.escape(el.id)+'"]');if(!label){let prev=el.previousElementSibling;if(prev&&prev.tagName==='LABEL'){if(!el.id)el.id='field-'+Math.random().toString(36).slice(2,9);prev.htmlFor=el.id;label=prev;}}if(!label&&!el.hasAttribute('aria-label')&&!el.getAttribute('aria-labelledby')){const hint=el.getAttribute('placeholder')||el.getAttribute('title')||el.name||el.id||'Campo';el.setAttribute('aria-label',hint)}})}
function enhanceLongSelects(root){
 if(!root)return;
 root.querySelectorAll('select').forEach(select=>{
  const options=[...select.options].filter(o=>!o.disabled);
  if(options.length<12||select.dataset.searchEnhanced==='1')return;
  select.dataset.searchEnhanced='1';
  const wrap=document.createElement('div');wrap.className='select-search';
  const input=document.createElement('input');input.type='search';input.className='select-search-input';input.placeholder='Buscar entre '+options.length+' opciones…';input.autocomplete='off';
  input.setAttribute('aria-label','Buscar opciones para '+(select.getAttribute('aria-label')||select.id||'este campo'));
  const status=document.createElement('span');status.className='select-search-status';status.setAttribute('aria-live','polite');status.textContent=options.length+' opciones';
  select.parentNode.insertBefore(wrap,select);wrap.append(input,status);
  const reset=()=>{input.value='';for(const option of select.options)option.hidden=false;status.textContent=options.length+' opciones'};
  input.addEventListener('input',()=>{const q=input.value.trim().toLocaleLowerCase('es');let shown=0;for(const option of select.options){const match=!q||option.text.toLocaleLowerCase('es').includes(q)||String(option.value).toLocaleLowerCase('es').includes(q)||option.selected;option.hidden=!match;if(match&&!option.disabled)shown++}status.textContent=q?(shown+' coincidencias'):(options.length+' opciones')});
  select.addEventListener('change',reset);
 });
}
const BLOCK_ORDER_KEY='mi-garaje-block-order-v1';
let blockOrderMode=false,orderPointer=null,activeOrderGroup='home';
function readBlockOrders(){try{return JSON.parse(localStorage.getItem(BLOCK_ORDER_KEY)||'{}')}catch(e){return {}}}
function saveBlockOrder(group,container){const orders=readBlockOrders();orders[group]=[...container.querySelectorAll(':scope > .order-item')].map(x=>x.dataset.orderKey);try{localStorage.setItem(BLOCK_ORDER_KEY,JSON.stringify(orders))}catch(e){toast('No se pudo guardar el orden')}}
function applyBlockOrder(group,container){
 const orders=readBlockOrders()[group],nodes=[...container.querySelectorAll(':scope > .order-item')];
 const fixed=nodes.filter(x=>x.dataset.orderKey==='showroom'||x.classList.contains('order-fixed'));
 const movable=nodes.filter(x=>!fixed.includes(x));
 const ordered=Array.isArray(orders)?orders.map(key=>movable.find(x=>x.dataset.orderKey===key)).filter(Boolean):[];
 movable.filter(x=>!ordered.includes(x)).forEach(x=>ordered.push(x));
 [...fixed,...ordered].forEach(node=>container.appendChild(node));
 fixed.forEach(node=>node.classList.add('order-fixed'));
}
function wrapOrderNode(node,key){const wrap=document.createElement('div');wrap.className='order-item';wrap.dataset.orderKey=key;node.parentNode.insertBefore(wrap,node);wrap.appendChild(node)}
function initBlockOrdering(){
 const main=$('#m');if(!main)return;
 let group='',container=null;
 if(view==='i'){
  group='home';container=main.querySelector('.blk-root');
  if(container){
   [...container.children].filter(node=>node.matches('.blk,.shw,.showroom')).forEach((node,i)=>{
    if(!node.classList.contains('order-item'))wrapOrderNode(node,node.classList.contains('shw')||node.classList.contains('showroom')?'showroom':(node.className.match(/blk-\\d+/)||['block-'+i])[0]);
    const item=node.classList.contains('order-item')?node:node.parentElement;
    if(item&&item.dataset.orderKey==='showroom')item.classList.add('order-fixed');
   });
  }
   // El escaparate es siempre el primer bloque y nunca ofrece controles de orden.
   const firstHomeBlock=container.querySelector(':scope > .order-item');
   if(firstHomeBlock){
    firstHomeBlock.dataset.orderKey='showroom';
    firstHomeBlock.classList.add('order-fixed');
    firstHomeBlock.classList.remove('order-editing');
    firstHomeBlock.querySelectorAll('.order-tools').forEach(el=>el.remove());
   }
 }else if(view==='v'){
  group='vehicles';
  container=main.querySelector(':scope > .vehicles-order-list');
  if(!container){
   const cards=[...main.querySelectorAll(':scope > .card.veh')];
   if(cards.length){
    container=document.createElement('div');container.className='order-list vehicles-order-list';
    main.insertBefore(container,cards[0]);
    cards.forEach((node,i)=>{
     const edit=node.querySelector('[data-a="openV"]');let id=String(i);
     try{const p=JSON.parse(edit?.dataset.p||'[]');if(p.length)id=String(p[0])}catch(e){}
     const w=document.createElement('div');w.className='order-item';w.dataset.orderKey='vehicle-'+id;container.appendChild(w);w.appendChild(node);
    });
   }
  }
 }else if(view==='s'){
  group='expenses';
  container=main.querySelector(':scope > .expenses-order-list');
  if(!container){
   const original=[...main.children],groups=[];
   let current=null;
   const slug=t=>String(t||'').toLocaleLowerCase('es').normalize('NFD').replace(/[\\u0300-\\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,42);
   original.forEach(node=>{
    if(node.matches&&node.matches('h2.sec')){current={key:'expense-'+slug(node.textContent),nodes:[node]};groups.push(current);return}
    if(node.classList&&node.classList.contains('fuel-summary')){current=null;groups.push({key:'expense-fuel-history',nodes:[node]});return}
    if(current)current.nodes.push(node);
   });
   if(groups.length){
    container=document.createElement('div');container.className='order-list expenses-order-list';
    main.insertBefore(container,groups[0].nodes[0]);
    groups.forEach(g=>{const item=document.createElement('div');item.className='order-item';item.dataset.orderKey=g.key;container.appendChild(item);g.nodes.forEach(node=>{if(node.parentElement===main)item.appendChild(node)})});
   }
  }

 }
 if(!container||!blockOrderMode||group!==activeOrderGroup){
  main.querySelectorAll('.order-toolbar').forEach(el=>el.remove());
  main.querySelectorAll('.order-tools').forEach(el=>el.remove());
  main.querySelectorAll('.order-item').forEach(el=>el.classList.remove('order-editing'));
  return;
 }
 applyBlockOrder(group,container);
 container.querySelectorAll(':scope > .order-item').forEach(item=>{
  const fixed=(view==='i'&&item===container.querySelector(':scope > .order-item'))||item.dataset.orderKey==='showroom'||item.classList.contains('order-fixed');
  if(fixed){item.dataset.orderKey='showroom';item.classList.remove('order-editing');item.classList.add('order-fixed');item.querySelectorAll('.order-tools').forEach(el=>el.remove())}
  else {item.classList.remove('order-fixed');item.classList.toggle('order-editing',blockOrderMode)}

  let tools=item.querySelector(':scope > .order-tools');
  if(blockOrderMode&&!fixed&&!tools){
   tools=document.createElement('div');tools.className='order-tools';
   tools.innerHTML='<button type="button" class="order-grip" aria-label="Arrastrar bloque" title="Mantén pulsado y arrastra">⠿</button><button type="button" data-order-up aria-label="Mover arriba">↑</button><button type="button" data-order-down aria-label="Mover abajo">↓</button>';
   item.insertBefore(tools,item.firstChild);
  }else if((!blockOrderMode||fixed)&&tools)tools.remove();
  if(tools){
   const prev=item.previousElementSibling,next=item.nextElementSibling;
   const up=tools.querySelector('[data-order-up]'),down=tools.querySelector('[data-order-down]');
   if(up)up.disabled=!prev||prev.classList.contains('order-fixed');
   if(down)down.disabled=!next;
  }
 });
}
function restoreOriginalBlockOrder(){
 if(orderPointer)finishOrderDrag();
 const group=activeOrderGroup;
 const targetView=group==='home'?'i':group==='vehicles'?'v':'s';
 const orders=readBlockOrders();
 delete orders[group];
 try{
  if(Object.keys(orders).length)localStorage.setItem(BLOCK_ORDER_KEY,JSON.stringify(orders));
  else localStorage.removeItem(BLOCK_ORDER_KEY);
 }catch(e){toast('No se pudo restaurar el diseño original');return}
 blockOrderMode=false;orderPointer=null;activeOrderGroup='home';
 // Reconstruir la vista desde su orden estructural original, sin alterar datos.
 view=targetView;appViewStack=[];render();
 view='a';appViewStack=[];render();
 toast('Diseño original restaurado');
}
function finishBlockOrganization(){
 if(orderPointer)finishOrderDrag();
 const targetView=activeOrderGroup==='home'?'i':activeOrderGroup==='vehicles'?'v':'s';
 if(view===targetView){
  const main=$('#m');
  const container=activeOrderGroup==='home'?main.querySelector('.blk-root'):activeOrderGroup==='vehicles'?main.querySelector('.vehicles-order-list'):main.querySelector('.expenses-order-list');
  if(container)saveBlockOrder(activeOrderGroup,container);
 }
 blockOrderMode=false;orderPointer=null;activeOrderGroup='home';
 if(view!=='a'){view='a';appViewStack=[]}
 render();toast('Organización guardada');
}
function refreshOrderControls(container){
 if(!container)return;
 [...container.querySelectorAll(':scope > .order-item')].forEach(item=>{
  const tools=item.querySelector(':scope > .order-tools');if(!tools)return;
  const fixed=item.classList.contains('order-fixed')||item.dataset.orderKey==='showroom';
  const prev=item.previousElementSibling,next=item.nextElementSibling;
  const up=tools.querySelector('[data-order-up]'),down=tools.querySelector('[data-order-down]');
  if(up)up.disabled=fixed||!prev||prev.classList.contains('order-fixed');
  if(down)down.disabled=fixed||!next;
 });
}
function moveOrderItem(item,dir){
 const group=view==='i'?'home':view==='v'?'vehicles':'expenses',container=item&&item.parentElement;
 if(!blockOrderMode||group!==activeOrderGroup||!container||!item.classList.contains('order-item')||item.classList.contains('order-fixed'))return;
 const sibling=dir<0?item.previousElementSibling:item.nextElementSibling;
 if(!sibling||!sibling.classList.contains('order-item')||sibling.classList.contains('order-fixed'))return;
 animateOrderMove(container,()=>{if(dir<0)container.insertBefore(item,sibling);else container.insertBefore(sibling,item)});
 saveBlockOrder(group,container);refreshOrderControls(container);
}
let scrollRevealObserver=null;
function initScrollReveal(){
 const main=$('#m');if(!main)return;
 if(scrollRevealObserver){scrollRevealObserver.disconnect();scrollRevealObserver=null}
 const reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 const homeTargets=[];
 const addHomeTargets=(section,selector)=>{
  if(!section)return;
  [...section.querySelectorAll(selector)].forEach((el,index)=>{
   el.classList.add('home-reveal-item');
   el.style.setProperty('--reveal-delay',Math.min(index,7)*125+'ms');
   homeTargets.push(el);
  });
 };
 addHomeTargets(main.querySelector('.blk-3'),':scope > h2, .home-actions > button');
 addHomeTargets(main.querySelector('.blk-4'),':scope > h2, .list > .due, .empty, :scope > .row');
 addHomeTargets(main.querySelector('.blk-5'),':scope > h2, .list > .home-mini, .empty, :scope > .row');
 const general=[...main.querySelectorAll('.blk, .card, .home-kpis, .panel, .filecard, button, input, select, textarea, a, .cal .dy, .v4-chip, .pill')]
  .filter(el=>!el.closest('.blk-3,.blk-4,.blk-5'));
 const targets=[...new Set([...general,...homeTargets])].filter(el=>!el.closest('.order-tools,.order-toolbar'));
 if(reduce){targets.forEach(el=>el.classList.add('scroll-revealed'));return}
 if(!('IntersectionObserver' in window)){targets.forEach(el=>el.classList.add('scroll-revealed'));return}
 scrollRevealObserver=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
   if(entry.isIntersecting){
    const el=entry.target;
    el.classList.remove('scroll-revealed');
    void el.offsetWidth;
    el.classList.add('scroll-revealed');
   }else{
    entry.target.classList.remove('scroll-revealed');
   }
  });
 },{root:null,rootMargin:'0px 0px -5% 0px',threshold:0.025});
 targets.forEach(el=>{el.classList.remove('scroll-revealed');scrollRevealObserver.observe(el)});
}
function render(){
 const main=$('#m');
 if(dataRecoveryBlocked){
  main.replaceChildren();
  const notice=document.createElement('section');
  notice.className='card';
  notice.setAttribute('role','alert');
  notice.style.cssText='margin:18px;padding:20px;border:2px solid #c47b22;background:var(--cd,#fff);color:var(--tx,#17211b);border-radius:16px';
  const heading=document.createElement('h2');heading.textContent='Protección de datos activada';
  const message=document.createElement('p');message.textContent=dataRecoveryReason+' Mi Garaje ha bloqueado las operaciones para evitar sobrescribir la información original.';
  const advice=document.createElement('p');advice.textContent='No desinstales la aplicación ni borres los datos del navegador. La recuperación solo se ofrecerá si se puede identificar y validar una copia preventiva.';
  notice.append(heading,message,advice);
  const recoveryInfo=document.createElement('p');
  recoveryInfo.textContent=recoveryStatus||(recoveryCandidateId?'Se ha identificado una copia preventiva pendiente de comprobar.':recoveryCandidateIds.length?'Hay varias referencias de copia y no se elegirá una automáticamente.':'No hay una referencia inequívoca a una copia preventiva.');
  notice.appendChild(recoveryInfo);
  const recoveryButton=document.createElement('button');
  recoveryButton.type='button';recoveryButton.className='g';recoveryButton.textContent=recoveryBusy?'Comprobando…':recoveryPreviewReady?'Confirmar recuperación de la copia preventiva':'Comprobar copia preventiva';
  recoveryButton.disabled=recoveryBusy||!recoveryCandidateId;
  recoveryButton.setAttribute('data-a','recoveryAction');recoveryButton.setAttribute('data-p','[]');
  notice.appendChild(recoveryButton);main.appendChild(notice);
  document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('on',b.dataset.v==view));
  const back=$('#backApp');if(back)back.hidden=view==='i';
  return;
 }
 main.innerHTML=({i:rI,v:rV,h:rH,c:rC,s:rS,a:rA}[view]||rI)();enhanceLongSelects(main);labelControls(main);shAnimate();fitNames();initScrollReveal();
 document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('on',b.dataset.v==view));
 const back=$('#backApp');if(back)back.hidden=view==='i';
 initBlockOrdering();
}
// Una pestaña que detecta una restauración iniciada en otra sesión queda bloqueada hasta recargar.
function blockForConcurrentRecovery(){
 if(dataRecoveryBlocked)return;
 dataRecoveryBlocked=true;
 dataRecoveryReason='Otra pestaña ha iniciado una operación de recuperación. Esta sesión se ha bloqueado para evitar sobrescribir los datos. Cuando termine, cierra y vuelve a abrir Mi Garaje para cargar el estado verificado.';
 recoveryPreviewReady=false;
 try{render()}catch(e){}
}
window.addEventListener('storage',event=>{
 if(event.key===RECOVERY_LOCK_KEY&&event.newValue!==null)blockForConcurrentRecovery();
});

function dateDues(v){
 const by={},now=today();
 S.r.filter(r=>r.v==v.id&&r.n&&/^\d{4}-\d{2}-\d{2}$/.test(r.n)).forEach(r=>{(by[r.t]=by[r.t]||[]).push(r)});
 return Object.values(by).map(a=>{const future=a.filter(r=>r.n>=now).sort((x,y)=>x.n.localeCompare(y.n));return future[0]||a.filter(r=>r.n<now).sort((x,y)=>y.n.localeCompare(x.n))[0]}).filter(Boolean);
}
function dues(v){return dateDues(v).sort((a,b)=>a.n.localeCompare(b.n)).slice(0,2);
}
function rV(){
 let h='<button class="w" data-a="openV">Añadir vehículo</button>';
 if(!S.v.length)h+='<div class="empty"><p>Aún no tienes vehículos. Añade el primero para llevar sus gastos y avisos.</p></div>';
 S.v.forEach(v=>{
  const tot=S.r.filter(r=>r.v==v.id).reduce((a,r)=>a+(+r.c||0),0);
  const d=dues(v).map(r=>'<div class="al-l '+(r.n<today()?'red':ds(r.n)<=60?'amb':'grn')+'">'+(r.n<today()?'Vencido: ':'Próximo: ')+esc(r.t)+', '+esc(fmt(r.n))+'</div>').join('');
  const sub=[v.year,v.type=='moto'&&v.cc?v.cc+' cc':''].filter(Boolean).map(esc).join(', ');
  h+='<div class="card veh"><div class="bd"><div class="tt">'+(v.photo?'<img class="vphoto" src="'+safeImage(v.photo)+'" alt="Foto de '+esc(v.brand+' '+v.model)+'">':'<span class="vic">'+IC[v.type=='moto'?'moto':'car']+'</span>')+'<div class="nm"><h2>'+esc(v.brand)+' '+esc(v.model)+'</h2><div class="mu">'+(sub||(v.type=='moto'?'Moto':'Coche'))+'</div></div><button class="i" aria-label="Editar vehículo" '+a('openV',v.id)+'>'+IC.edit+'</button></div>'
  +(v.plate?'<div class="meta"><span class="plate"><i>E</i><span>'+esc(v.plate)+'</span></span></div>':'')
  +'<div class="figs"><div><span class="mu">Kilómetros</span><b>'+km(v).toLocaleString('es-ES')+'</b></div><div><span class="mu">Gasto total</span><b>'+eur(tot)+'</b></div></div>'+d+'<div class="al-l">'+kr(v)+'</div>'+cs(v)+'</div>'
  +'<div class="acts v4-acts"><button class="v4-main" '+a('openR','',v.id)+'>+ Nuevo registro</button><button class="g" '+a('viewVehicle',v.id)+'>Ver ficha</button></div></div>';
 });
 return h;
}
function hL(){
 const q=fq.toLowerCase();
 const l=S.r.filter(r=>(!gv||r.v==gv)&&(!ft||r.t==ft)&&(!q||[r.t,r.x,r.f,vn(r.v),r.d].join(' ').toLowerCase().includes(q))).sort((x,y)=>x.d<y.d?1:-1);
 return '<p class="mu">'+l.length+' registros · Total: <b>'+eur(l.reduce((s,r)=>s+(+r.c||0),0))+'</b></p>'+l.map(r=>rec(r)).join('');
}
function rH(){
 return vehicleFilterBar()+'<div class="row" style="margin-bottom:8px;flex-wrap:wrap"><button data-a="openR">Añadir</button><button class="g" data-a="openImport">Importar historial</button></div>'
 +'<div class="row" style="margin-bottom:10px"><input placeholder="Buscar…" aria-label="Buscar en el historial" value="'+esc(fq)+'" data-in="q"><select data-ch="ftype" style="width:48%;flex:none"><option value="">Todos los tipos</option>'+T.map(t=>'<option'+(ft==t?' selected':'')+'>'+t+'</option>').join('')+'</select></div><div id="hl">'+hL()+'</div>';
}
function rec(r){
 const fuel=r.t==='Repostaje'&&(+r.l>0)?' · '+eur((+r.c||0)/(+r.l))+'/L':'';
 return '<div class="card rec" '+a('openR',r.id)+'><div class="row"><b>'+esc(r.t)+'</b><span class="amt">'+eur(r.c)+'</span></div><div class="mu">'+esc(fmt(r.d))+' · '+esc(vn(r.v))+(r.k?' · '+(+r.k).toLocaleString('es-ES')+' km':'')+(r.f?' · Fra. '+esc(r.f):'')+(+r.l>0?' · '+r.l+' L':'')+fuel+'</div>'
 +(r.x?'<div style="margin-top:6px">'+esc(r.x)+'</div>':'')+(r.n?'<div class="'+(r.n<today()?'red':'grn')+'" style="margin-top:6px">Próxima: '+esc(fmt(r.n))+'</div>':'')+'</div>';
}
function rC(){
 const y=cm.getFullYear(),m=cm.getMonth(),off=(new Date(y,m,1).getDay()+6)%7,n=new Date(y,m+1,0).getDate(),ev={};
 S.r.filter(r=>!gv||r.v===gv).forEach(r=>{(ev[r.d]=ev[r.d]||[]).push({r,k:'d'});if(r.n)(ev[r.n]=ev[r.n]||[]).push({r,k:'n'})});
 S.m.filter(r=>r.enabled&&r.dueDate&&(!gv||r.v===gv)).forEach(r=>{(ev[r.dueDate]=ev[r.dueDate]||[]).push({r,k:'m'})});
 if(!sel)sel=today();
 let h=vehicleFilterBar()+'<div class="row" style="margin-bottom:10px"><button class="g" data-a="prev" aria-label="Mes anterior">‹</button><b class="mes">'+cm.toLocaleDateString('es-ES',{month:'long',year:'numeric'})+'</b><button class="g" data-a="next" aria-label="Mes siguiente">›</button></div><div class="cal">';
 'LMXJVSD'.split('').forEach(c=>h+='<div class="h">'+c+'</div>');
 for(let i=0;i<off;i++)h+='<div></div>';
 for(let d=1;d<=n;d++){
  const s=y+'-'+String(m+1).padStart(2,'0')+'-'+String(d).padStart(2,'0'),e=ev[s]||[];
  h+='<div class="dy'+(s==sel?' sl':'')+(s==today()?' td':'')+'" '+a('pick',s)+'>'+d+'<br>'
  +(e.some(x=>x.k=='d')?'<span class="dot" style="background:var(--ok)"></span>':'')+(e.some(x=>x.k=='n')?'<span class="dot" style="background:var(--due)"></span>':'')+'</div>';
 }
 h+='</div><p class="mu"><span class="dot" style="background:var(--ok)"></span> Hecho &nbsp; <span class="dot" style="background:var(--due)"></span> Próxima fecha (ITV, revisión…)</p>';
 h+='<div class="row" style="margin:8px 0"><h2>'+esc(fmt(sel))+'</h2><button '+a('openR','','',sel)+'>Nuevo registro</button></div>';
 h+='<div class="row" style="margin:8px 0"><b>Recordatorios</b><button class="g" '+a('openReminder','',gv||S.v[0]?.id||'',sel)+'>+ Nuevo recordatorio</button></div>';
 const e=ev[sel]||[];
 if(!e.length)h+='<p class="mu">Nada este día.</p>';
 e.forEach(x=>{if(x.k=='m'){h+='<div class="card" '+a('openReminder',x.r.id)+'><b>'+esc(x.r.title)+'</b><div class="mu">'+esc(vn(x.r.v))+' · Recordatorio'+(x.r.dueKm?' · '+nf(x.r.dueKm)+' km':'')+'</div></div>'}else h+=(x.k=='n'?'<p class="red" style="margin:4px 0">Toca: ':'')+(x.k=='n'?esc(x.r.t)+' de '+esc(vn(x.r.v))+'</p>':rec(x.r))});
 h+='<h2 class="sec">Todos los recordatorios</h2>';
 const rr=S.m.filter(r=>!gv||r.v===gv).slice().sort((a,b)=>(a.dueDate||'9999').localeCompare(b.dueDate||'9999'));
 h+=rr.length?'<div class="list">'+rr.map(r=>'<div class="due '+(!r.enabled?'':'v'+(r.dueDate&&r.dueDate<today()?0:r.dueDate&&ds(r.dueDate)<=60?1:2))+'" '+a('openReminder',r.id)+'><div><b>'+esc(r.title)+'</b><span class="mu">'+esc(vn(r.v))+' · '+(r.enabled?'Activo':'Pausado')+'</span></div><span class="st8">'+(r.dueDate?esc(fmt(r.dueDate)):'Sin fecha')+(r.dueKm?' <br>'+nf(r.dueKm)+' km':'')+'</span></div>').join('')+'</div>':'<p class="mu">Aún no has creado recordatorios.</p>';
 return h;
}
function fillBrands(){syncBody();
 const t=$('#vt').value;
 $('#bl').innerHTML=Object.keys(B[t]).sort().map(b=>'<option value="'+b+'">').join('');
 $('#cw').style.display=t=='moto'?'block':'none';fillModels();
}
function fillModels(){
 const t=$('#vt').value,b=$('#vb').value;
 $('#ml').innerHTML=(B[t][b]||'').split(',').filter(Boolean).map(x=>'<option value="'+x+'">').join('');
}
function openV(id){
 const v=V(id)||{type:'car'};vehiclePhotoDraft=v.photo||'';
 modal('<h2>'+(id?'Editar':'Nuevo')+' vehículo</h2>'
 +'<label>Foto del vehículo</label><input id="vphotoFile" type="file" accept="image/png,image/jpeg,image/webp,image/gif"><img id="vphotoPreview" class="photo-preview"'+(vehiclePhotoDraft?' src="'+safeImage(vehiclePhotoDraft)+'"':' style="display:none"')+' alt="Vista previa de la foto"><div class="row" style="margin-top:6px"><button type="button" class="g" data-a="removeVehiclePhoto">Quitar foto</button></div>'
 +'<label>Tipo</label><select id="vt" data-ch="fillBrands"><option value="car"'+(v.type=='car'?' selected':'')+'>Coche</option><option value="moto"'+(v.type=='moto'?' selected':'')+'>Moto</option></select>'
 +'<label>Marca (elige o escribe otra)</label><input id="vb" list="bl" value="'+esc(v.brand)+'" data-in="fillModels">'
 +'<label>Modelo (elige o escribe otro)</label><input id="vm" list="ml" value="'+esc(v.model)+'">'
 +'<div id="cw"><label>Cilindrada (cc)</label><input id="vc" type="number" inputmode="numeric" list="cc" value="'+esc(v.cc)+'"></div>'
 +'<label>Año</label><input id="vy" type="number" inputmode="numeric" value="'+esc(v.year)+'">'
 +'<label>Matrícula</label><input id="vp" value="'+esc(v.plate)+'">'
 +'<label>Kilómetros actuales</label><input id="vk" type="number" inputmode="numeric" value="'+esc(v.km)+'">'
 +'<h3 class="sec">Ficha técnica</h3>'
 +'<label>Combustible</label><select id="vf"><option value="">Sin indicar</option>'+['Gasolina','Diésel','Híbrido','Híbrido enchufable','Eléctrico','GLP','GNC','Otro'].map(x=>'<option'+(v.fuel==x?' selected':'')+'>'+x+'</option>').join('')+'</select>'
 +'<label>Potencia (CV)</label><input id="vpow" type="number" value="'+esc(v.power)+'">'
 +'<label>Motor / versión</label><input id="veng" value="'+esc(v.engine)+'">'
 +'<label>Color</label><input id="vcol" value="'+esc(v.color)+'">'
 +'<label>Color de pintura (para el escaparate)</label><div class="sws">'+PAINTS.map(p=>'<button type="button" class="swb" title="'+p.n+'" aria-label="'+p.n+'" style="background:'+p.h+'" '+a('pickPaint',p.h)+'></button>').join('')+'</div><input id="vpaint" type="color" value="'+paintOf(v.id?v:{})+'">'
 +'<label>Carrocería (para la silueta)</label><select id="vbody">'+[['turismo','Turismo'],['suv','SUV'],['moto','Moto'],['scooter','Scooter']].map(x=>'<option value="'+x[0]+'"'+((v.body||(v.type=='moto'?'moto':'turismo'))==x[0]?' selected':'')+'>'+x[1]+'</option>').join('')+'</select>'
 +'<label style="display:flex;gap:10px;align-items:center"><input id="vsil" type="checkbox" style="width:22px;min-height:0"'+(v.useSil?' checked':'')+'>Usar silueta aunque tenga foto</label>'
 +'<label>Nº de bastidor (VIN)</label><input id="vvin" value="'+esc(v.vin)+'">'
 +'<label>Fecha de compra</label><input id="vpurch" type="date" value="'+esc(v.purchaseDate)+'">'
 +'<label>Precio de compra (€)</label><input id="vprice" type="number" step="0.01" value="'+esc(v.purchasePrice)+'">'
 +'<label>Notas</label><textarea id="vnotes" rows="3">'+esc(v.notes)+'</textarea>'
 +'<div class="row" style="margin-top:16px"><button '+a('saveV',id||'')+'>Guardar</button>'+(id?'<button class="d" '+a('delV',id)+'>Borrar</button>':'')+'<button class="g" data-a="closeM">Cancelar</button></div>');
 fillBrands();
}
function removeVehiclePhoto(){vehiclePhotoDraft='';const p=$('#vphotoPreview');if(p){p.removeAttribute('src');p.style.display='none'}const f=$('#vphotoFile');if(f)f.value=''}
function hasAlpha(d){for(let i=3;i<d.length;i+=4)if(d[i]<250)return true;return false}
function encodePhoto(c,img){
 if(!hasAlpha(c.getContext('2d').getImageData(0,0,c.width,c.height).data))return c.toDataURL('image/jpeg',.72);
 let url=c.toDataURL('image/png');
 while(url.length>900000&&c.width>240){c.width=Math.round(c.width*.8);c.height=Math.round(c.height*.8);c.getContext('2d').drawImage(img,0,0,c.width,c.height);url=c.toDataURL('image/png')}
 return url;
}
function loadVehiclePhoto(file){if(!file)return;const type=String(file.type||'').toLowerCase();if(!['image/png','image/jpeg','image/webp','image/gif'].includes(type))return toast('Formato de imagen no permitido. Usa PNG, JPG, WebP o GIF.');if(!Number.isFinite(file.size)||file.size<=0||file.size>10*1024*1024)return toast('La imagen debe pesar más de 0 bytes y como máximo 10 MB.');const reader=new FileReader();reader.onload=()=>{const img=new Image();img.onload=()=>{const pixels=(img.naturalWidth||img.width)*(img.naturalHeight||img.height);if(!Number.isFinite(pixels)||pixels<=0||pixels>25000000)return toast('La imagen supera el límite de resolución permitido (25 megapíxeles).');const max=720,scale=Math.min(1,max/Math.max(img.width,img.height)),c=document.createElement('canvas');c.width=Math.round(img.width*scale);c.height=Math.round(img.height*scale);c.getContext('2d').drawImage(img,0,0,c.width,c.height);vehiclePhotoDraft=encodePhoto(c,img);const p=$('#vphotoPreview');if(p){p.src=vehiclePhotoDraft;p.style.display='block'}toast('Foto preparada. Pulsa Guardar para conservarla')};img.onerror=()=>toast('No se pudo procesar la imagen');img.src=String(reader.result||'')};reader.onerror=()=>toast('No se pudo leer la imagen');reader.readAsDataURL(file)}
async function saveV(id){
 const o={id:id||uid(),type:$('#vt').value,brand:$('#vb').value.trim(),model:$('#vm').value.trim(),cc:$('#vc').value,year:$('#vy').value,plate:$('#vp').value.trim().toUpperCase(),km:$('#vk').value,fuel:$('#vf').value,power:$('#vpow').value,engine:$('#veng').value.trim(),color:$('#vcol').value.trim(),vin:$('#vvin').value.trim().toUpperCase(),purchaseDate:$('#vpurch').value,purchasePrice:$('#vprice').value,notes:$('#vnotes').value.trim(),photo:vehiclePhotoDraft,paint:$('#vpaint').value,body:$('#vbody').value,useSil:$('#vsil').checked};
 if(!o.brand||!o.model)return toast('Pon marca y modelo');
 if(o.type!='moto')o.cc='';
 const i=S.v.findIndex(x=>x.id==id);i>=0?S.v[i]=o:S.v.push(o);
 if(!await save())return;closeM();render();
}
function viewVehicle(id){
 const v=V(id);if(!v)return;
 gv=id;fv=id;try{localStorage.setItem('mi-garaje-vehicle-filter',id)}catch(e){}
 const records=S.r.filter(r=>r.v==id).sort((a,b)=>b.d.localeCompare(a.d));
 const total=records.reduce((n,r)=>n+(+r.c||0),0),fuel=records.filter(r=>r.t=='Repostaje');
 const fields=[['Tipo',v.type=='moto'?'Moto':'Coche'],['Matrícula',v.plate],['Año',v.year],['Cilindrada',v.cc? v.cc+' cc':''],['Combustible',v.fuel],['Potencia',v.power?v.power+' CV':''],['Motor / versión',v.engine],['Color',v.color],['VIN',v.vin],['Fecha de compra',fmt(v.purchaseDate)],['Precio de compra',v.purchasePrice?eur(v.purchasePrice):'']];
 const row=(label,value)=>value?'<div class="row"><span class="mu">'+esc(label)+'</span><b>'+esc(value)+'</b></div>':'';
 modal((v.photo?'<img class="photo-preview" style="max-height:220px" src="'+safeImage(v.photo)+'" alt="Foto del vehículo">':'')+'<h2 style="margin-top:10px">'+esc(v.brand+' '+v.model)+'</h2><p class="mu">Ficha del vehículo</p>'
 +'<div class="st"><div class="card"><b>'+nf(km(v))+' km</b><span class="mu">Kilometraje</span></div><div class="card"><b>'+eur(total)+'</b><span class="mu">Gasto registrado</span></div></div>'
 +'<div class="card">'+fields.map(x=>row(x[0],x[1])).join('')+'</div>'
 +(v.notes?'<div class="card"><b>Notas</b><p>'+esc(v.notes)+'</p></div>':'')
 +'<h2 class="sec">Avisos por kilómetros</h2><div class="card">'+(kr(v)||'<span class="mu">Sin avisos de km</span>')+'</div><button class="g" '+a('openK','',id)+'>+ Nuevo aviso por km</button>'
 +'<h2 class="sec">Últimos registros</h2>'+(records.slice(0,5).map(rec).join('')||'<p class="mu">Todavía no hay registros.</p>')+'<button class="g" '+a('vhist',id)+'>Ver historial completo</button>'
 +'<h2 class="sec">Documentos, fotos y facturas</h2><div id="vfiles" class="fileempty">Cargando archivos…</div>'
 +'<div class="row" style="margin-top:14px;flex-wrap:wrap"><button class="g" '+a('printVehicle',id)+'>Imprimir / Guardar PDF</button><button '+a('openD',id,'')+'>Adjuntar archivo</button><button class="g" '+a('openV',id)+'>Editar ficha</button><button class="g" '+a('openR','',id)+'>Añadir registro</button><button class="g" '+a('closeM')+'>Cerrar</button></div>');
 loadVehicleFiles(id);
}
function loadVehicleFiles(id){
 releaseAttachmentUrls();
 const box=$('#vfiles');if(!box)return;
 allFiles().then(files=>{const el=$('#vfiles');if(!el)return;const arr=files.filter(f=>f.v==id).sort((a,b)=>(b.date||'').localeCompare(a.date||''));
 if(!arr.length){el.className='fileempty';el.textContent='Todavía no hay archivos adjuntos.';return}
 el.className='filegrid';el.innerHTML=arr.map(f=>{const safeBlob=safeAttachmentBlob(f.blob),url=createAttachmentUrl(safeBlob),isImg=SAFE_IMAGE_MIME.has(safeBlob.type),left=f.expiryDate?Math.ceil((new Date(f.expiryDate+'T12:00:00')-new Date(today()+'T12:00:00'))/86400000):null,expiry=f.expiryDate?'<small style="color:'+(left<0?'var(--due)':left<=30?'var(--wr)':'var(--ok)')+';font-weight:600">'+(left<0?'Caducado hace '+Math.abs(left)+' días':left===0?'Caduca hoy':'Caduca el '+esc(fmt(f.expiryDate)))+'</small>':'';return '<article class="filecard"><div class="filethumb">'+(isImg?'<img src="'+url+'" alt="">':fileIcon())+'</div><div class="fileinfo"><b>'+esc(f.name)+'</b><small>'+esc(f.kind||'Documento')+' · '+esc(f.date||'')+'</small>'+expiry+'<small>'+fileSize(f.blob.size)+'</small><div class="row"><a href="'+url+'" download="'+esc(safeName(f.name))+'" style="font-size:13px">Abrir/descargar</a><button class="d" '+a('delD',f.id,id)+'>Borrar</button></div></div></article>'}).join('');
 }).catch(()=>{const el=$('#vfiles');if(el){el.className='fileempty';el.textContent='No se pudieron cargar los archivos. Comprueba que el navegador permita almacenamiento local.'}})
}
function openD(id,recordId){
 const v=V(id);if(!v)return;
 modal('<h2>Adjuntar documento</h2><p class="mu">Se guardará en este vehículo. Si indicas una fecha de caducidad, Mi Garaje creará automáticamente un aviso en la Agenda con 30 días de antelación.</p>'
 +'<label>Tipo de documento</label><select id="dk">'+['ITV','Póliza / seguro','Impuesto de circulación','Permiso de circulación','Ficha técnica','Factura','Foto','Informe / revisión','Documento','Otro'].map(x=>'<option>'+x+'</option>').join('')+'</select>'
 +'<label>Fecha del documento</label><input id="dd" type="date" value="'+today()+'">'
 +'<label>Fecha de caducidad (opcional)</label><input id="dx" type="date"><p class="mu">Al guardar, se añadirá un recordatorio automático 30 días antes del vencimiento. Puedes gestionarlo desde Agenda.</p>'
 +'<label>Relacionar con un registro (opcional)</label><select id="dr"><option value="">Sin registro concreto</option>'+S.r.filter(r=>r.v==id).sort((a,b)=>b.d.localeCompare(a.d)).map(r=>'<option value="'+esc(r.id)+'"'+(r.id==recordId?' selected':'')+'>'+esc(r.d+' · '+r.t+(r.x?' · '+r.x:''))+'</option>').join('')+'</select>'
 +'<label>Descripción (opcional)</label><input id="dn" placeholder="Ej. Seguro a terceros, ITV favorable…">'
 +'<label>Seleccionar archivo(s)</label><input id="df" type="file" multiple accept="image/*,.pdf,.doc,.docx,.xls,.xlsx,.txt">'
 +'<p class="mu">Máximo 10 MB por archivo. Los archivos permanecen en este dispositivo y navegador.</p>'
 +'<div class="row" style="margin-top:14px;flex-wrap:wrap"><button '+a('saveD',id)+'>Guardar documento</button><button class="g" '+a('closeM')+'>Cancelar</button></div>');
}
const ATTACHMENT_MIME=Object.freeze({'.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp','.gif':'image/gif','.pdf':'application/pdf','.doc':'application/msword','.docx':'application/vnd.openxmlformats-officedocument.wordprocessingml.document','.xls':'application/vnd.ms-excel','.xlsx':'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet','.txt':'text/plain'});
const SAFE_ATTACHMENT_MIME=new Set(Object.values(ATTACHMENT_MIME));
const SAFE_IMAGE_MIME=new Set(['image/png','image/jpeg','image/webp','image/gif']);
function attachmentMime(file){
 const name=String(file&&file.name||'').toLowerCase(),dot=name.lastIndexOf('.'),expected=dot>=0?ATTACHMENT_MIME[name.slice(dot)]:'';
 const supplied=String(file&&file.type||'').toLowerCase();
 return expected&&(!supplied||supplied==='application/octet-stream'||supplied===expected)?expected:'';
}
function safeAttachmentBlob(blob){
 const type=String(blob&&blob.type||'').toLowerCase();
 return SAFE_ATTACHMENT_MIME.has(type)?blob:new Blob([blob],{type:'application/octet-stream'});
}
const activeAttachmentUrls=new Set();
function createAttachmentUrl(blob){
 const url=URL.createObjectURL(blob);
 activeAttachmentUrls.add(url);
 return url;
}
function releaseAttachmentUrls(){
 for(const url of activeAttachmentUrls){
  try{URL.revokeObjectURL(url)}catch(ignore){}
 }
 activeAttachmentUrls.clear();
}
async function saveD(id){
 const input=$('#df'),files=Array.from(input.files||[]);if(!files.length)return toast('Selecciona al menos un archivo');
 if(files.some(f=>!Number.isFinite(f.size)||f.size<=0))return toast('No se pueden adjuntar archivos vacíos');
 if(files.some(f=>f.size>10*1024*1024))return toast('Cada archivo debe pesar como máximo 10 MB');
 const kind=$('#dk').value,date=$('#dd').value||today(),expiryDate=$('#dx').value,record=$('#dr').value,note=$('#dn').value.trim();
 if(expiryDate&&expiryDate<date)return toast('La caducidad no puede ser anterior a la fecha del documento');
 if(files.some(f=>!attachmentMime(f)))return toast('Tipo de archivo no permitido. Usa imágenes PNG/JPG/WebP/GIF, PDF, Word, Excel o TXT.');
  const records=files.map(f=>({id:uid(),v:id,r:record||'',name:f.name,kind,date,expiryDate,note,blob:new Blob([f],{type:attachmentMime(f)})}));
 const reminders=expiryDate?records.map(file=>{const now=new Date().toISOString();return normalizeReminder({id:uid(),v:id,type:'custom',title:'Caduca: '+kind,dueDate:expiryDate,dueKm:'',repeatUnit:'none',leadDays:30,leadKm:0,enabled:true,notes:'Documento: '+file.name+(note?' · '+note:''),createdAt:now,updatedAt:now,sourceDocId:file.id})}):[];
 // Los adjuntos se confirman juntos: si uno falla, IndexedDB revierte el lote completo.
 try{await writeFilesAtomically({put:records})}
 catch(e){toast('No se ha guardado ningún documento. La operación completa se ha cancelado; comprueba el espacio disponible.');return}
 if(reminders.length){
  S.m.push(...reminders);
  if(!await save()){
   // El estado en memoria también debe volver al estado previo, aunque IndexedDB pueda compensarse.
   S.m=S.m.filter(reminder=>!reminders.some(created=>created.id===reminder.id));
   try{await writeFilesAtomically({deleteIds:records.map(file=>file.id)})}
   catch(cleanupError){
    await activateDataRecoveryProtection('Falló el guardado de los recordatorios y no se pudo confirmar la retirada de todos los adjuntos del lote.');
    toast('ATENCIÓN: no se pudo completar ni revertir el guardado de documentos. Protección de datos activada; conserva tus copias de seguridad y no continúes editando.');
   }
   return;
  }
  notifyReminderChange();
 }
 closeM();viewVehicle(id);toast(files.length===1?'Documento guardado':'Documentos guardados');
}
async function delD(fileId,vehicleId){
 if(!sure('file'+fileId))return;
 let file;
 try{file=(await allFiles()).find(x=>x.id===fileId)}catch(e){toast('No se pudo comprobar el archivo; no se ha eliminado nada.');return}
 if(!file){toast('No se encontró el archivo; no se ha modificado ningún recordatorio.');return}
 const previousReminders=S.m;
 const nextReminders=(S.m||[]).filter(r=>r.sourceDocId!==fileId);
 try{await writeFilesAtomically({deleteIds:[fileId]})}
 catch(e){toast('No se pudo borrar el archivo; los recordatorios se han conservado.');return}
 if(nextReminders.length!==(S.m||[]).length){
  S.m=nextReminders;
  if(!await save()){
   try{await writeFilesAtomically({put:[file]})}
   catch(rollbackError){
    S.m=previousReminders;
    await activateDataRecoveryProtection('Falló el guardado de los recordatorios y tampoco se pudo recuperar el documento eliminado.');
    toast('ATENCIÓN: no se pudo recuperar el documento. Protección de datos activada; conserva tus copias de seguridad.');
    return;
   }
   S.m=previousReminders;
   return;
  }
  notifyReminderChange();
 }
 viewVehicle(vehicleId);toast('Archivo borrado');
}
async function delV(id){
 if(!sure('v'+id))return;
 let files=[];try{files=(await allFiles()).filter(x=>x.v==id)}catch(e){toast('No se pudieron revisar los documentos del vehículo; no se ha eliminado nada.');return}
 const previous={v:S.v,r:S.r,k:S.k,m:S.m};
 const ids=files.map(f=>f.id);
 try{if(ids.length)await writeFilesAtomically({deleteIds:ids})}
 catch(e){toast('No se han eliminado el vehículo ni sus datos: ha fallado la eliminación de sus documentos.');return}
 S.v=S.v.filter(x=>x.id!=id);S.r=S.r.filter(r=>r.v!=id);S.k=S.k.filter(k=>k.v!=id);S.m=(S.m||[]).filter(m=>m.v!=id);
 if(!await save()){
  let rollbackFailed=false;
  try{if(files.length)await writeFilesAtomically({put:files})}
  catch(rollbackError){rollbackFailed=true}
  S.v=previous.v;S.r=previous.r;S.k=previous.k;S.m=previous.m;
  if(rollbackFailed){await activateDataRecoveryProtection('Falló el guardado al eliminar el vehículo y tampoco se pudieron recuperar todos sus documentos.');toast('ATENCIÓN: no se pudieron recuperar todos los documentos. Protección de datos activada; conserva tus copias de seguridad.')}
  return;
 }
 if(gv==id){gv='';fv='';try{localStorage.removeItem('mi-garaje-vehicle-filter')}catch(e){}}
 notifyReminderChange();closeM();render();toast('Vehículo y datos asociados eliminados');
}

// Importador local de historiales: DOCX, XLSX, CSV y TXT. Los datos se revisan antes de guardarse.
let importDraft=[];
function openImport(){
 if(!S.v.length)return toast('Primero añade el vehículo al que pertenece el historial');
 importDraft=[];
 modal('<h2>Importar historial</h2><p class="mu">Selecciona un documento Word (.docx), Excel (.xlsx), CSV o TXT. El archivo se procesa en este dispositivo y no sustituye los registros existentes.</p><label>Vehículo de destino</label><select id="iv">'+S.v.map(v=>'<option value="'+esc(v.id)+'"'+((fv&&fv==v.id)?' selected':'')+'>'+esc(v.brand+' '+v.model)+'</option>').join('')+'</select><label>Documento</label><input id="ifile" type="file" accept=".docx,.xlsx,.csv,.txt,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,text/plain,text/csv"><div id="ipreview" class="mu" style="margin-top:12px">Selecciona un archivo para analizarlo.</div><div class="row" style="margin-top:14px"><button class="g" data-a="closeM">Cancelar</button></div>');
}
async function unzipText(file,wanted){
 const MAX_FILE=15*1024*1024,MAX_ENTRY=30*1024*1024,MAX_ENTRIES=10000;
 if(!file||!Number.isFinite(file.size)||file.size<=0||file.size>MAX_FILE)throw Error('El documento supera el límite de 15 MB o está vacío');
 const buf=await file.arrayBuffer(),dv=new DataView(buf),size=dv.byteLength;let eocd=-1;
 for(let i=size-22;i>=Math.max(0,size-65558);i--){if(dv.getUint32(i,true)===0x06054b50){eocd=i;break}}
 if(eocd<0||eocd+22>size)throw Error('El archivo no parece un ZIP válido');
 const disk=dv.getUint16(eocd+4,true),centralDisk=dv.getUint16(eocd+6,true),diskCount=dv.getUint16(eocd+8,true),count=dv.getUint16(eocd+10,true),centralSize=dv.getUint32(eocd+12,true),start=dv.getUint32(eocd+16,true);
 if(disk!==0||centralDisk!==0||diskCount!==count||count>MAX_ENTRIES||start>eocd||centralSize>eocd-start||start+centralSize>eocd)throw Error('La estructura ZIP no supera la validación de seguridad');
 let pos=start;
 for(let n=0;n<count;n++){
  if(pos+46>start+centralSize||dv.getUint32(pos,true)!==0x02014b50)throw Error('Índice ZIP incompleto o no válido');
  const method=dv.getUint16(pos+10,true),csize=dv.getUint32(pos+20,true),usize=dv.getUint32(pos+24,true),nlen=dv.getUint16(pos+28,true),elen=dv.getUint16(pos+30,true),clen=dv.getUint16(pos+32,true),off=dv.getUint32(pos+42,true),next=pos+46+nlen+elen+clen;
  if(next>start+centralSize||off+30>size||csize>MAX_FILE||usize>MAX_ENTRY)throw Error('Una entrada ZIP supera los límites de seguridad');
  const name=new TextDecoder().decode(new Uint8Array(buf,pos+46,nlen));
  if(name===wanted){
   if(dv.getUint32(off,true)!==0x04034b50)throw Error('Cabecera del contenido ZIP no válida');
   const ln=dv.getUint16(off+26,true),le=dv.getUint16(off+28,true),dataStart=off+30+ln+le,dataEnd=dataStart+csize;
   if(dataStart>size||dataEnd>size||dataEnd< dataStart)throw Error('Contenido ZIP truncado o fuera de sus límites');
   const data=new Uint8Array(buf,dataStart,csize);
   if(method===0){if(csize!==usize)throw Error('Tamaño del contenido ZIP no válido');return new TextDecoder().decode(data)}
   if(method===8){
    if(!('DecompressionStream'in window))throw Error('Este navegador no permite descomprimir documentos Office');
    const reader=new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader(),chunks=[];let total=0;
    try{while(true){const part=await reader.read();if(part.done)break;total+=part.value.byteLength;if(total>MAX_ENTRY||total>usize){await reader.cancel();throw Error('El contenido descomprimido supera los límites declarados')}chunks.push(part.value)}}finally{reader.releaseLock()}
    if(total!==usize)throw Error('El contenido descomprimido no coincide con el tamaño declarado');
    const out=new Uint8Array(total);let offset=0;for(const chunk of chunks){out.set(chunk,offset);offset+=chunk.byteLength}
    return new TextDecoder().decode(out)
   }
   throw Error('Compresión del documento no compatible')
  }
  pos=next;
 }
 throw Error('No se encontró el contenido del documento');
}
function xmlParagraphs(xml){const doc=new DOMParser().parseFromString(xml,'application/xml');if(doc.querySelector('parsererror'))throw Error('El documento Word no se pudo leer');const read=n=>{if(n.nodeType===3)return n.nodeValue||'';if(n.nodeType!==1)return '';const tag=(n.localName||'').toLowerCase();if(tag==='br'||tag==='cr')return '\n';if(tag==='tab')return ' ';return [...n.childNodes].map(read).join('')};return [...doc.getElementsByTagNameNS('*','p')].map(p=>read(p).replace(/\u00a0/g,' ').trim()).filter(Boolean).join('\n').split(/\n+/).map(x=>x.trim()).filter(Boolean)}
function parseImportDate(line){let m=line.match(/\b(\d{1,2})[\/-](\d{1,2})[\/-](\d{2}|\d{4})\b/);if(m){let y=+m[3];if(y<100)y+=y<50?2000:1900;return y+'-'+m[2].padStart(2,'0')+'-'+m[1].padStart(2,'0')}return ''}
function parseImportKm(line){const all=[...line.matchAll(/\b(\d{1,3}(?:[.,]\d{3})+|\d{5,6})\b/ig)];return all.length?all[all.length-1][1].replace(/[.,]/g,''):''}
function importType(line){const x=line.toLowerCase();if(/itv|preitv/.test(x))return 'ITV';if(/aceite|filtro|rueda|neum[aá]tic|bater[ií]a|correa|distribuci[oó]n|embrague|amortiguador|revisi[oó]n|equilibrado|cruce/.test(x))return 'Mantenimiento';if(/seguro/.test(x))return 'Seguro';return 'Reparación'}
function parseHistoryText(text){
 const merged=[];let start=0;
 for(let i=0;i<=text.length;i++){
  if(i!==text.length&&text[i]!=='\n'&&text[i]!=='\r')continue;
  const line=text.slice(start,i).replace(/^\s*[-•–]+\s*/,'').trim();start=i+1;
  if(!line||/^historial\b/i.test(line))continue;
  if(line.length>BACKUP_LIMITS.textChars)throw Error('Una línea del historial supera el máximo de 5.000 caracteres.');
  if(/^\d{1,3}(?:[.,]\d{3})+\s*(?:km)?$/i.test(line)&&merged.length){
   const previous=merged[merged.length-1],combined=previous+' · '+line;
   if(combined.length>BACKUP_LIMITS.textChars)throw Error('Una línea del historial supera el máximo de 5.000 caracteres.');
   merged[merged.length-1]=combined;continue;
  }
  if(merged.length>=BACKUP_LIMITS.records)throw Error('El documento supera el máximo de 10.000 registros importables.');
  merged.push(line);
 }
 return merged.map(line=>({id:uid(),t:importType(line),d:parseImportDate(line),k:parseImportKm(line),c:'',l:'',f:'',x:line,n:''})).filter(x=>x.x.length>3);
}
async function readImportFile(file){
 try{
  if(!file||!Number.isFinite(file.size)||file.size<=0||file.size>15*1024*1024)throw Error('El documento debe ocupar entre 1 byte y 15 MB.');
  const name=file.name.toLowerCase();let text='';
  if(name.endsWith('.docx'))text=xmlParagraphs(await unzipText(file,'word/document.xml')).join('\n');
  else if(name.endsWith('.xlsx')){const xml=await unzipText(file,'xl/sharedStrings.xml').catch(()=>''),sheet=await unzipText(file,'xl/worksheets/sheet1.xml');let strings=[];if(xml){const d=new DOMParser().parseFromString(xml,'application/xml');if(d.querySelector('parsererror'))throw Error('El índice de textos de Excel no es XML válido');strings=[...d.getElementsByTagNameNS('*','si')].map(si=>[...si.getElementsByTagNameNS('*','t')].map(t=>t.textContent).join(''))}const d=new DOMParser().parseFromString(sheet,'application/xml');if(d.querySelector('parsererror'))throw Error('La hoja de Excel no es XML válido');text=[...d.getElementsByTagNameNS('*','row')].map(row=>[...row.getElementsByTagNameNS('*','c')].map(c=>{const v=c.getElementsByTagNameNS('*','v')[0]?.textContent||'';return c.getAttribute('t')==='s'?(strings[+v]||''):v}).join(' ; ')).join('\n')}
  else if(name.endsWith('.csv')||name.endsWith('.txt'))text=await file.text();
  else throw Error('Formato no compatible. Usa DOCX, XLSX, CSV o TXT.');
  importDraft=parseHistoryText(text);if(!importDraft.length)throw Error('No se encontraron líneas de historial reconocibles');
  showImportPreview(file.name);
 }catch(e){const p=$('#ipreview');if(p)p.innerHTML='<span class="red">'+esc(e.message||'No se pudo leer el documento')+'</span>'}
}
function showImportPreview(fileName){
 const p=$('#ipreview');if(!p)return;
 p.innerHTML='<b>'+esc(fileName)+'</b><p>'+importDraft.length+' registros detectados. Revisa las descripciones y desmarca los que no quieras importar. Los datos ausentes se dejan en blanco.</p><div style="max-height:42vh;overflow:auto">'+importDraft.map((r,i)=>'<label class="card" style="display:block;margin:6px 0"><span class="row"><input type="checkbox" data-import-check="'+i+'" checked style="width:auto"><b>'+esc(r.t)+'</b><span class="mu">'+(r.k?esc(Number(r.k).toLocaleString('es-ES'))+' km':'Sin km')+'</span></span><span class="mu">'+(r.d?esc(fmt(r.d)):'Sin fecha')+'</span><div>'+esc(r.x)+'</div></label>').join('')+'</div><div class="row" style="margin-top:12px"><button data-a="commitImport">Importar seleccionados</button><button class="g" data-a="closeM">Cancelar</button></div>';
}
async function commitImport(){
 const vid=$('#iv')?.value;if(!vid)return toast('Selecciona el vehículo');
 const chosen=[...document.querySelectorAll('[data-import-check]:checked')].map(el=>importDraft[+el.dataset.importCheck]).filter(Boolean);
 if(!chosen.length)return toast('Marca al menos un registro');
 const existing=new Set(S.r.filter(r=>r.v==vid).map(r=>(r.d||'')+'|'+(r.k||'')+'|'+(r.x||'').toLowerCase()));let added=0,dupes=0;
 chosen.forEach(r=>{const key=(r.d||'')+'|'+(r.k||'')+'|'+r.x.toLowerCase();if(existing.has(key)){dupes++;return}S.r.push({...r,v:vid});existing.add(key);added++});
 if(!await save())return;closeM();fv=vid;view='h';render();toast(added+' registros importados'+(dupes?', '+dupes+' duplicados omitidos':''));
}
function openR(id,vid,date){
 if(!S.v.length)return toast('Primero añade un vehículo');
 const r=S.r.find(x=>x.id==id)||{v:vid||gv||S.v[0].id,t:'Reparación',d:date||today()};
 modal('<h2>'+(id?'Editar':'Nuevo')+' registro</h2>'
 +'<label>Vehículo</label><select id="rv">'+S.v.map(v=>'<option value="'+esc(v.id)+'"'+(r.v==v.id?' selected':'')+'>'+esc(v.brand+' '+v.model)+'</option>').join('')+'</select>'
 +'<label>Tipo</label><select id="rt" data-ch="rtype">'+T.map(t=>'<option'+(r.t==t?' selected':'')+'>'+t+'</option>').join('')+'</select>'
 +'<label>Fecha</label><input id="rd" type="date" value="'+esc(r.d)+'">'
 +'<label>Kilómetros</label><input id="rk" type="number" inputmode="numeric" value="'+esc(r.k)+'">'
 +'<label>Importe (€)</label><input id="rc" type="number" inputmode="decimal" step="0.01" value="'+esc(r.c)+'">'
 +'<div id="lw" style="display:'+(r.t=='Repostaje'?'block':'none')+'"><label>Litros repostados</label><input id="rl" type="number" inputmode="decimal" step="0.01" value="'+esc(r.l)+'"></div>'
 +'<label>Nº de factura</label><input id="rf" value="'+esc(r.f)+'">'
 +'<label>Descripción</label><textarea id="rx" rows="3">'+esc(r.x)+'</textarea>'
 +'<label>Próxima fecha (ITV, revisión…) opcional</label><input id="rn" type="date" value="'+esc(r.n)+'">'
 +'<div class="row" style="margin-top:16px"><button '+a('saveR',id||'')+'>Guardar</button>'+(id?'<button class="d" '+a('delR',id)+'>Borrar</button>':'')+'<button class="g" data-a="closeM">Cancelar</button></div>');
}
async function saveR(id){
 const o={id:id||uid(),v:$('#rv').value,t:$('#rt').value,d:$('#rd').value,k:$('#rk').value,c:$('#rc').value,l:$('#rl').value,f:$('#rf').value.trim(),x:$('#rx').value.trim(),n:$('#rn').value};
 if(!o.d)return toast('Pon la fecha');
 const i=S.r.findIndex(x=>x.id==id);i>=0?S.r[i]=o:S.r.push(o);
 if(!await save())return;closeM();render();
}
async function delR(id){if(!sure('r'+id))return;S.r=S.r.filter(r=>r.id!=id);if(!await save())return;closeM();render()}
function openReminder(id,vid,date){
 if(!S.v.length)return toast('Primero añade un vehículo');
 const old=S.m.find(x=>x.id==id),r=old||normalizeReminder({id:'',v:vid||fv||S.v[0].id,title:'',dueDate:date||today(),repeatUnit:'none'});
 const types=[['itv','ITV'],['oil','Cambio de aceite'],['service','Revisión periódica'],['insurance','Seguro'],['tax','Impuesto de circulación'],['tyres','Neumáticos'],['other','Otro']];
 modal('<h2>'+(id?'Editar':'Nuevo')+' recordatorio</h2><p class="mu">Los avisos se guardan por separado del historial y están preparados para conectarse al planificador de notificaciones Android.</p>'
 +'<label>Vehículo</label><select id="mv">'+S.v.map(v=>'<option value="'+esc(v.id)+'"'+(r.v==v.id?' selected':'')+'>'+esc(v.brand+' '+v.model)+'</option>').join('')+'</select>'
 +'<label>Tipo</label><select id="mt">'+types.map(x=>'<option value="'+x[0]+'"'+(r.type==x[0]?' selected':'')+'>'+x[1]+'</option>').join('')+'</select>'
 +'<label>Nombre del aviso</label><input id="mname" maxlength="90" value="'+esc(r.title)+'" placeholder="Ej. ITV, aceite 5W30…">'
 +'<label>Fecha de vencimiento</label><input id="mdate" type="date" value="'+esc(r.dueDate)+'">'
 +'<label>Kilometraje de vencimiento (opcional)</label><input id="mkm" type="number" min="0" step="1" inputmode="numeric" value="'+esc(r.dueKm)+'">'
 +'<label>Repetición</label><select id="mrepeat"><option value="none"'+(r.repeatUnit=='none'?' selected':'')+'>No se repite</option><option value="day"'+(r.repeatUnit=='day'?' selected':'')+'>Cada X días</option><option value="week"'+(r.repeatUnit=='week'?' selected':'')+'>Cada X semanas (1 = semanal, 2 = cada dos semanas)</option><option value="month"'+(r.repeatUnit=='month'?' selected':'')+'>Cada X meses</option><option value="year"'+(r.repeatUnit=='year'?' selected':'')+'>Cada X años</option><option value="km"'+(r.repeatUnit=='km'?' selected':'')+'>Cada X kilómetros</option></select>'
 +'<label>Intervalo personalizado (por ejemplo, 1 o 2)</label><input id="minterval" type="number" min="1" step="1" value="'+esc(r.repeatEvery)+'">'
 +'<label>Avisar con antelación (días)</label><input id="mlead" type="number" min="0" step="1" value="'+esc(r.leadDays)+'">'
 +'<label>Avisar con antelación (km)</label><input id="mleadkm" type="number" min="0" step="1" value="'+esc(r.leadKm)+'">'
 +'<label>Notas</label><textarea id="mnotes" rows="2">'+esc(r.notes)+'</textarea>'
 +'<label class="row" style="justify-content:flex-start"><input id="menabled" type="checkbox" '+(r.enabled?'checked':'')+' style="width:auto"> Recordatorio activo</label>'
 +'<div class="row" style="margin-top:16px;flex-wrap:wrap"><button '+a('saveReminder',id||'')+'>Guardar</button>'+(id?'<button class="g" '+a('completeReminder',id)+'>Marcar realizado</button><button class="d" '+a('deleteReminder',id)+'>Borrar</button>':'')+'<button class="g" data-a="closeM">Cancelar</button></div>');
}
async function saveReminder(id){
 const old=S.m.find(x=>x.id==id),now=new Date().toISOString();
 const o=normalizeReminder({id:id||uid(),v:$('#mv').value,type:$('#mt').value,title:$('#mname').value.trim(),dueDate:$('#mdate').value,dueKm:$('#mkm').value,repeatUnit:$('#mrepeat').value,repeatEvery:$('#minterval').value,leadDays:$('#mlead').value,leadKm:$('#mleadkm').value,notes:$('#mnotes').value.trim(),enabled:$('#menabled').checked,createdAt:old?.createdAt||now,updatedAt:now,lastCompletedAt:old?.lastCompletedAt||'',sourceDocId:old?.sourceDocId||''});
 if(!o.title)return toast('Escribe el nombre del recordatorio');
 if(!o.dueDate&&!o.dueKm)return toast('Indica una fecha o un kilometraje de vencimiento');
 if(o.repeatUnit!=='none'&&!(+o.repeatEvery>0))return toast('El intervalo de repetición debe ser mayor que cero');
 if(['day','week','month','year'].includes(o.repeatUnit)&&!o.dueDate)return toast('Para repetir por tiempo, indica una fecha de vencimiento');
 if(o.repeatUnit==='km'&&!o.dueKm)return toast('Para repetir por kilómetros, indica el kilometraje');
 if(o.repeatUnit!=='none'&&o.dueDate&&o.dueKm)return toast('Para evitar vencimientos duplicados, usa fecha o kilómetros en los avisos repetitivos, no ambos');
 if(o.dueDate&&!/^\d{4}-\d{2}-\d{2}$/.test(o.dueDate))return toast('La fecha no es válida');
 const i=S.m.findIndex(x=>x.id==id);i>=0?S.m[i]=o:S.m.push(o);if(!await save())return;notifyReminderChange();closeM();render();
}
async function completeReminder(id){
 const r=S.m.find(x=>x.id==id);if(!r)return;
 const now=new Date();r.lastCompletedAt=now.toISOString();r.updatedAt=r.lastCompletedAt;
 if(r.repeatUnit==='day'&&r.dueDate){const d=new Date(r.dueDate+'T12:00:00');d.setDate(d.getDate()+r.repeatEvery);r.dueDate=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
 else if(r.repeatUnit==='week'&&r.dueDate){const d=new Date(r.dueDate+'T12:00:00');d.setDate(d.getDate()+(7*r.repeatEvery));r.dueDate=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
 else if(r.repeatUnit==='month'&&r.dueDate){const d=new Date(r.dueDate+'T12:00:00');const day=d.getDate();d.setDate(1);d.setMonth(d.getMonth()+r.repeatEvery);const last=new Date(d.getFullYear(),d.getMonth()+1,0).getDate();d.setDate(Math.min(day,last));r.dueDate=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
 else if(r.repeatUnit==='year'&&r.dueDate){const d=new Date(r.dueDate+'T12:00:00');const month=d.getMonth(),day=d.getDate();d.setFullYear(d.getFullYear()+r.repeatEvery);if(d.getMonth()!==month)d.setDate(0);r.dueDate=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
 else if(r.repeatUnit==='km'&&r.dueKm){r.dueKm=String((+r.dueKm||0)+(+r.repeatEvery||0))}
 else r.enabled=false;
 if(!await save())return;notifyReminderChange();closeM();render();toast(r.enabled?'Realizado. Próximo vencimiento actualizado':'Recordatorio marcado como realizado');
}
async function deleteReminder(id){if(!sure('m'+id))return;S.m=S.m.filter(x=>x.id!=id);if(!await save())return;notifyReminderChange();closeM();render()}
// Contrato de integración futura: Android recibirá recordatorios con id estable y campos normalizados.
// La implementación nativa podrá observar el evento garage:reminders-changed y programar/cancelar AlarmManager.
// Android WebView contract (future APK): expose @JavascriptInterface onRemindersChanged(json).
// Native side must treat this as a full snapshot, upsert by id, and cancel alarms for removed/disabled ids.
window.GarageAndroidBridge={schemaVersion:2,getReminderSnapshot:()=>JSON.stringify({schemaVersion:2,reminders:S.m.map(x=>({...x}))})};
function notifyReminderChange(){const payload=JSON.stringify({schemaVersion:2,reminders:S.m.map(x=>({...x}))});try{window.dispatchEvent(new CustomEvent('garage:reminders-changed',{detail:JSON.parse(payload)}))}catch(e){}try{if(window.AndroidGarage&&typeof window.AndroidGarage.onRemindersChanged==='function')window.AndroidGarage.onRemindersChanged(payload)}catch(e){}}
const APP_SETTINGS_KEY='garage-app-settings-v1';
const DEFAULT_APP_SETTINGS={notifications:true,leadDays:7,kmAlerts:true,theme:'system'};
let appSettings={...DEFAULT_APP_SETTINGS};
try{const saved=JSON.parse(localStorage.getItem(APP_SETTINGS_KEY)||'{}');appSettings={...DEFAULT_APP_SETTINGS,...saved};appSettings.leadDays=Math.max(0,Math.min(90,parseInt(appSettings.leadDays,10)||0));if(!['light','dark','system'].includes(appSettings.theme))appSettings.theme='system'}catch(e){}
function saveAppSettings(){try{localStorage.setItem(APP_SETTINGS_KEY,JSON.stringify(appSettings));return true}catch(e){toast('No se pudieron guardar los ajustes');return false}}
function applyTheme(theme){
 const mode=['light','dark','system'].includes(theme)?theme:'system',root=document.documentElement;
 if(mode==='system')root.removeAttribute('data-theme');else root.setAttribute('data-theme',mode);
 const dark=mode==='dark'||(mode==='system'&&window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches);
 const meta=document.querySelector('meta[name="theme-color"]');if(meta)meta.content=dark?'#10251D':'#F3F8F5';
}
function setTheme(value){appSettings.theme=['light','dark','system'].includes(value)?value:'system';if(!saveAppSettings())return;applyTheme(appSettings.theme);render();toast('Tema actualizado')}
function openSettings(){go('a')}
function notificationStatus(){return !('Notification'in window)?'Este navegador no admite notificaciones':Notification.permission==='granted'?'Permiso concedido':Notification.permission==='denied'?'Permiso bloqueado en el navegador':'Permiso pendiente'}
async function enableNotifications(){
 if(!('Notification'in window))return toast('Este navegador no admite notificaciones');
 try{const permission=await Notification.requestPermission();if(permission==='granted'){appSettings.notifications=true;saveAppSettings();toast('Notificaciones activadas');checkLocalNotifications()}else toast(permission==='denied'?'Permiso bloqueado. Actívalo desde los ajustes del navegador.':'No se ha concedido permiso');render()}catch(e){toast('No se pudo solicitar el permiso de notificaciones')}
}
function toggleNotifications(){appSettings.notifications=!appSettings.notifications;saveAppSettings();if(appSettings.notifications){if('Notification'in window&&Notification.permission==='granted')checkLocalNotifications();else enableNotifications()}else{toast('Notificaciones desactivadas');render()}}
function setLeadDays(value){appSettings.leadDays=Math.max(0,Math.min(90,parseInt(value,10)||0));saveAppSettings();checkLocalNotifications()}
function toggleKmAlerts(){appSettings.kmAlerts=!appSettings.kmAlerts;saveAppSettings();render();checkLocalNotifications()}
function checkLocalNotifications(){
 if(!appSettings.notifications||!('Notification'in window)||Notification.permission!=='granted')return;
 let sent={};try{sent=JSON.parse(localStorage.getItem('garage-notification-log-v1')||'{}')}catch(e){}
 const todayKey=today(),alerts=[];
 S.m.filter(r=>r.enabled).forEach(r=>{if(!r.dueDate)return;const days=ds(r.dueDate);if(days<=appSettings.leadDays&&days>=-30)alerts.push({id:'m:'+r.id+':'+r.dueDate,title:r.title,body:vn(r.v)+' · '+(days<0?'Vencido hace '+(-days)+' días':days===0?'Vence hoy':'Vence en '+days+' días')})});
 S.v.forEach(v=>{
  dateDues(v).forEach(r=>{if(!r.n)return;const days=ds(r.n);if(days<=appSettings.leadDays&&days>=-30)alerts.push({id:'d:'+v.id+':'+r.id+':'+r.n,title:r.t,body:vn(v.id)+' · '+(days<0?'Fecha vencida':'Fecha '+fmt(r.n))})});
  if(appSettings.kmAlerts)S.k.filter(k=>k.v===v.id).forEach(k=>{const info=kinfo(k);if(info.rem<=Math.max(0,+k.e*0.1,1000))alerts.push({id:'k:'+k.id+':'+km(v),title:k.t,body:vn(v.id)+' · '+(info.rem<0?'Superado por '+nf(-info.rem)+' km':'Quedan '+nf(info.rem)+' km')})});
 });
 alerts.forEach(a=>{const key=a.id+'|'+todayKey;if(sent[key])return;try{const options={body:a.body,tag:a.id,icon:'./icons/icon-192.png',badge:'./icons/icon-192.png'};if('serviceWorker'in navigator&&navigator.serviceWorker.controller){navigator.serviceWorker.ready.then(reg=>reg.showNotification('Mi Garaje · '+a.title,options)).catch(()=>{});}else new Notification('Mi Garaje · '+a.title,options);sent[key]=Date.now()}catch(e){}});
 const keys=Object.keys(sent);if(keys.length>300)keys.sort((a,b)=>sent[a]-sent[b]).slice(0,keys.length-250).forEach(k=>delete sent[k]);
 try{localStorage.setItem('garage-notification-log-v1',JSON.stringify(sent))}catch(e){}
}
function rA(){
 const supported='Notification'in window,permission=supported?Notification.permission:'unsupported';
 return '<h2 class="sec">Ajustes</h2>'
 +'<div class="card"><b>Apariencia</b><label for="themeMode">Tema de la aplicación</label><select id="themeMode" data-ch="setTheme"><option value="system"'+(appSettings.theme==='system'?' selected':'')+'>Según el dispositivo</option><option value="light"'+(appSettings.theme==='light'?' selected':'')+'>Claro</option><option value="dark"'+(appSettings.theme==='dark'?' selected':'')+'>Oscuro</option></select><p class="mu">«Según el dispositivo» adapta la aplicación al tema configurado en Android o en el navegador.</p></div>'
 +(()=>{const homeMarkup=rI(),homeCount=(homeMarkup.match(/class="[^"]*\\bblk(?:\\s|")/g)||[]).length,expenseCount=(rS().match(/<h2 class="sec"/g)||[]).length;const options=[];if(homeMarkup.includes('blk-root')&&homeCount>1)options.push('<button class="g" data-order-start="home">Organizar Inicio</button>');if(S.v.length>1)options.push('<button class="g" data-order-start="vehicles">Organizar Vehículos</button>');if(expenseCount>1)options.push('<button class="g" data-order-start="expenses">Organizar Gastos</button>');return '<div class="card"><b>Personalización</b><p class="mu">Organiza los bloques de los apartados que permiten cambiar su orden. El escaparate de vehículos de Inicio permanece fijo.</p>'+(blockOrderMode?'<p class="mu">Hay una organización en curso: '+esc(activeOrderGroup==='home'?'Inicio':activeOrderGroup==='vehicles'?'Vehículos':'Gastos')+'.</p><div class="row"><button class="g" data-order-finish>Guardar y terminar</button><button class="g" data-order-reset>Restaurar diseño original</button></div>':'<div class="row" style="flex-wrap:wrap">'+(options.length?options.join(''):'<span class="mu">No hay suficientes bloques para organizar.</span>')+'</div>')+'</div>'})() +'<div class="card"><div class="row"><div><b>Notificaciones</b><div class="mu">'+esc(notificationStatus())+'</div></div><button '+(appSettings.notifications?'':'class="g"')+' data-a="toggleNotifications">'+(appSettings.notifications?'Desactivar':'Activar')+'</button></div>'
 +'<p class="mu">Avisos locales sobre ITV, seguro, mantenimientos, recordatorios y kilometraje. No se envían datos a servidores.</p>'
 +(supported&&permission!=='granted'?'<button class="w" data-a="enableNotifications">Conceder permiso de notificaciones</button>':'')
 +'<label style="margin-top:12px">Antelación de avisos por fecha (días)<input type="number" min="0" max="90" value="'+appSettings.leadDays+'" data-ch="leadDays"></label>'
 +'<div class="row" style="margin-top:10px"><span><b>Avisos por kilometraje</b><div class="mu">Avisar al acercarse al siguiente mantenimiento</div></span><button class="g" data-a="toggleKmAlerts">'+(appSettings.kmAlerts?'Activados':'Desactivados')+'</button></div></div>'
 +'<div class="card"><b>Datos y privacidad</b><p class="mu">Tus vehículos, repostajes, mantenimientos y ajustes se guardan en este dispositivo. No hay cuenta ni sincronización en la nube.</p><div class="row"><span>Almacenamiento</span><b>Local</b></div><button class="g" data-a="openB">Copia de seguridad e importación</button></div>'
 +'<div class="card"><b>Aplicación</b><div class="row"><span>Versión</span><b>Mi Garaje 4.7.65 · compilación 89</b></div><div class="row"><span>Modo</span><b>PWA · sin servidor</b></div><p class="mu">Las notificaciones se comprueban al abrir la aplicación o volver a ella. El navegador no garantiza avisos programados si la PWA está cerrada; para eso haría falta integración nativa o un servicio de notificaciones.</p></div>';
}
let backupConfirmReady=false,backupImportText='';
function openB(){
 backupConfirmReady=false;backupImportText='';backupEncryptedText='';backupRecoveryText='';
 modal('<h2>Copias de seguridad protegidas</h2><p class="mu">Mi Garaje guarda copias cifradas en el almacenamiento privado de esta aplicación. Cada copia utiliza una clave aleatoria independiente que la app gestiona automáticamente.</p><p class="mu"><b>Importante:</b> el cifrado protege las copias de seguridad, no los datos activos ni los documentos adjuntos. Estos se guardan en el almacenamiento local del navegador sin cifrado de aplicación. Protege el dispositivo con bloqueo de pantalla y evita perfiles compartidos.</p><div class="card"><b>Copias internas cifradas</b><p class="mu">Se conservan las 5 más recientes. No necesitas contraseña.</p><div id="localBackupList" class="mu">Cargando copias…</div><div class="row"><button data-a="createLocalBackup">Crear copia protegida ahora</button><button class="g" data-a="diagnoseLocalBackups">Diagnosticar copias</button></div><div id="localBackupDiagnostic" class="mu" style="margin-top:10px">El diagnóstico es de solo lectura y no modifica copias ni claves.</div></div><div class="card"><b>Exportar para otro dispositivo</b><p class="mu">Se descargarán dos archivos: la copia cifrada y su clave de recuperación. Guarda ambos archivos; sin la clave no se podrá recuperar la copia.</p><button data-a="exportB">Exportar copia cifrada + clave</button></div><div class="card"><b>Diagnóstico de documentos</b><p class="mu">Comprueba qué adjuntos están guardados y a qué vehículo pertenecen. Solo lectura: no modifica ni exporta tus archivos.</p><button class="g" data-a="diagnoseFiles">Comprobar documentos</button><div id="fileDiagnostic" class="mu" style="margin-top:10px">Todavía no se ha realizado ninguna comprobación.</div></div><div class="card"><b>Restaurar una copia externa</b><label>Archivo de copia cifrada (.mgbak)<input id="benc" type="file" accept=".mgbak,application/json"></label><label>Archivo de clave de recuperación (.mgkey)<input id="bkey" type="file" accept=".mgkey,application/json"></label><p class="mu">También puedes importar una copia JSON antigua de Mi Garaje.</p><label>Importar copia JSON antigua<input id="bfile" type="file" accept=".json,application/json"></label></div><div id="backupPreview" class="mu" style="margin-top:10px">Selecciona una copia para revisar su contenido.</div><div class="row" style="margin-top:14px"><button data-a="impB" disabled>Revisar copia</button><button class="g" data-a="closeM">Cerrar</button></div>');
 renderLocalBackups();
}
async function diagnoseFiles(){
 const box=$('#fileDiagnostic');if(!box)return;
 box.textContent='Comprobando adjuntos en modo de solo lectura…';
 try{
  const files=await allFiles(),vehicles=S.v||[],groups=new Map(vehicles.map(v=>[String(v.id),[]])),orphans=[];
  for(const f of files){const key=String(f&&f.v!=null?f.v:'');if(groups.has(key))groups.get(key).push(f);else orphans.push(f)}
  const hasBlob=f=>!!(f&&f.blob&&typeof f.blob.size==='number'&&typeof f.blob.slice==='function');
  const validCount=files.filter(hasBlob).length,missingBlob=files.length-validCount;
  const section=(name,list)=>'<div class="card"><b>'+esc(name)+' · '+list.length+'</b>'+(list.length?list.map(f=>'<div class="row" style="align-items:flex-start;gap:8px;margin-top:8px"><span>'+esc(f&&f.name||'Adjunto sin nombre')+'<small class="mu" style="display:block">'+esc(f&&f.kind||'Documento')+' · '+(hasBlob(f)?fileSize(f.blob.size):'sin archivo Blob')+(f&&f.blob&&f.blob.type?' · '+esc(f.blob.type):'')+'</small></span><b>'+ (hasBlob(f)?'Disponible':'Revisar')+'</b></div>').join(''):'<p class="mu">No hay adjuntos asociados.</p>')+'</div>';
  let html='<p><b>Resultado de lectura:</b> '+files.length+' adjunto(s) registrados; '+validCount+' con archivo legible y '+missingBlob+' sin objeto Blob válido.</p>';
  for(const v of vehicles)html+=section((v.brand||'')+' '+(v.model||'')+' · '+(groups.get(String(v.id))||[]).length+' archivo(s)',groups.get(String(v.id))||[]);
  if(orphans.length)html+=section('Adjuntos sin vehículo coincidente',orphans);
  if(!files.length)html+='<p class="mu">IndexedDB no contiene registros de documentos.</p>';
  box.innerHTML=html;
 }catch(e){box.textContent='No se pudo leer el almacén de documentos. No se ha modificado ningún dato.'}
}
async function blobToData(blob){if(!(blob instanceof Blob)||!Number.isFinite(blob.size)||blob.size<=0||blob.size>BACKUP_LIMITS.attachmentBytes)throw new Error('Un documento almacenado no es legible o supera el límite de 10 MB');const type=String(blob.type||'').toLowerCase();if(!SAFE_ATTACHMENT_MIME.has(type))throw new Error('Un documento almacenado tiene un tipo MIME no permitido');return new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>{const result=String(r.result||'');if(!result.startsWith('data:'+type+';base64,')){reject(new Error('No se pudo verificar el tipo del documento'));return}resolve(result)};r.onerror=()=>reject(r.error||new Error('No se pudo leer un documento'));r.onabort=()=>reject(new Error('Lectura del documento cancelada'));r.readAsDataURL(blob)})}
async function dataToBlob(data){const match=String(data||'').match(/^data:([^;,]+);base64,([a-z0-9+/=]+)$/i);if(!match)throw new Error('Adjunto con formato no válido');const bin=atob(match[2]),bytes=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)bytes[i]=bin.charCodeAt(i);return new Blob([bytes],{type:match[1]})}
async function exportB(){try{const payload=await buildBackupPayload(),id=backupId(),raw=new Uint8Array(32);crypto.getRandomValues(raw);const key=await crypto.subtle.importKey('raw',raw,{name:'AES-GCM'},false,['encrypt']),iv=crypto.getRandomValues(new Uint8Array(12)),aad=new TextEncoder().encode('MIGARAJE-EXPORT|1|'+id),plain=new TextEncoder().encode(JSON.stringify(payload)),cipher=await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:aad},key,plain);const envelope={format:'MIGARAJE-EXPORT',version:1,id,createdAt:new Date().toISOString(),iv:bytesToB64(iv),data:bytesToB64(new Uint8Array(cipher))},recovery={format:'MIGARAJE-KEY',version:1,key:bytesToB64(raw)};downloadJson(envelope,'mi-garaje-'+today()+'.mgbak');downloadJson(recovery,'mi-garaje-'+today()+'.mgkey');raw.fill(0);toast('Copia cifrada y clave de recuperación descargadas. Guarda ambos archivos.')}catch(e){toast('No se pudo exportar la copia cifrada. Comprueba el espacio disponible.')}}

let backupEncryptedText='',backupRecoveryText='';
async function handleProtectedBackupFile(file){
 if(!file)return;
 try{
  const raw=await file.text();
  let parsed;
  try{parsed=JSON.parse(raw)}catch(e){throw new Error('El archivo no contiene un JSON de copia válido.')}
  if(parsed&&parsed.format==='MIGARAJE-EXPORT'){
   if(file.size>BACKUP_LIMITS.envelopeBytes)throw new Error('El archivo de copia supera el tamaño máximo admitido.');
   backupEncryptedText=raw;
  }else if(parsed&&parsed.format==='MIGARAJE-KEY'){
   if(file.size>4096)throw new Error('El archivo de clave supera el tamaño máximo admitido.');
   backupRecoveryText=raw;
  }else{
   throw new Error('Este archivo no es una copia cifrada ni una clave de recuperación.');
  }
  backupImportText='';backupConfirmReady=false;
  const preview=$('#backupPreview'),button=document.querySelector('[data-a="impB"]');
  if(button){button.disabled=true;button.textContent='Revisar copia'}
  if(!backupEncryptedText||!backupRecoveryText){
   if(preview)preview.textContent=parsed.format==='MIGARAJE-EXPORT'?'Copia cifrada reconocida. Ahora selecciona la clave de recuperación.':'Clave de recuperación reconocida. Ahora selecciona la copia cifrada.';
   return;
  }
  if(preview)preview.textContent='Los dos archivos están seleccionados. Comprobando la clave y descifrando la copia…';
  await loadEncryptedBackupPair();
 }catch(error){
  const preview=$('#backupPreview'),button=document.querySelector('[data-a="impB"]');
  if(preview)preview.textContent=error.message||'No se ha podido leer el archivo seleccionado.';
  if(button)button.disabled=true;
 }
}
const BACKUP_DIR='mi-garaje-backups-v1',BACKUP_DB='MiGarajeBackupKeys1';
const backupId=()=>Date.now().toString(36)+'-'+crypto.getRandomValues(new Uint32Array(2)).join('');
const bytesToB64=b=>{let s='';for(const x of b)s+=String.fromCharCode(x);return btoa(s)};
const b64ToBytes=s=>{const x=atob(String(s||'')),b=new Uint8Array(x.length);for(let i=0;i<x.length;i++)b[i]=x.charCodeAt(i);return b};
function downloadJson(o,name){const blob=new Blob([JSON.stringify(o)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1500)}
function backupKeyDB(){return new Promise((resolve,reject)=>{const req=indexedDB.open(BACKUP_DB,1);req.onupgradeneeded=()=>{if(!req.result.objectStoreNames.contains('keys'))req.result.createObjectStore('keys',{keyPath:'id'})};req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error||new Error('No se pudo abrir el almacén de claves'))})}
async function backupKeyPut(id,key){
 const db=await backupKeyDB();
 return new Promise((resolve,reject)=>{
  const tx=db.transaction('keys','readwrite');
  let settled=false;
  const finish=(error)=>{if(settled)return;settled=true;try{db.close()}catch(closeError){}if(error)reject(error);else resolve()};
  tx.oncomplete=()=>finish();
  tx.onerror=()=>finish(tx.error||new Error('No se pudo guardar la clave de la copia'));
  tx.onabort=()=>finish(tx.error||new Error('Se canceló el guardado de la clave de la copia'));
  try{tx.objectStore('keys').put({id,key})}catch(error){try{tx.abort()}catch(abortError){}finish(error)}
 });
}
async function backupKeyGet(id){
 const db=await backupKeyDB();
 return new Promise((resolve,reject)=>{
  const tx=db.transaction('keys','readonly');
  let result=null,settled=false;
  const finish=(error)=>{if(settled)return;settled=true;try{db.close()}catch(closeError){}if(error)reject(error);else resolve(result)};
  const req=tx.objectStore('keys').get(id);
  req.onsuccess=()=>{result=req.result&&req.result.key||null};
  req.onerror=()=>finish(req.error||new Error('No se pudo leer la clave de la copia'));
  tx.oncomplete=()=>finish();
  tx.onerror=()=>finish(tx.error||new Error('No se pudo completar la lectura de la clave'));
  tx.onabort=()=>finish(tx.error||new Error('Se canceló la lectura de la clave'));
 });
}
async function backupKeyListIds(){
 const db=await backupKeyDB();
 return new Promise((resolve,reject)=>{
  let tx,req,result=[],settled=false;
  const finish=error=>{if(settled)return;settled=true;try{db.close()}catch(closeError){}if(error)reject(error);else resolve(result.map(String))};
  try{tx=db.transaction('keys','readonly');req=tx.objectStore('keys').getAllKeys()}catch(error){finish(error);return}
  req.onsuccess=()=>{result=Array.isArray(req.result)?req.result:[]};
  req.onerror=()=>finish(req.error||new Error('No se pudieron leer los identificadores de claves'));
  tx.oncomplete=()=>finish();
  tx.onerror=()=>finish(tx.error||new Error('No se pudo completar el diagnóstico de claves'));
  tx.onabort=()=>finish(tx.error||new Error('Se canceló el diagnóstico de claves'));
 });
}
async function backupKeyDelete(id){
 const db=await backupKeyDB();
 return new Promise((resolve,reject)=>{
  const tx=db.transaction('keys','readwrite');
  let settled=false;
  const finish=(error)=>{if(settled)return;settled=true;try{db.close()}catch(closeError){}if(error)reject(error);else resolve()};
  tx.oncomplete=()=>finish();
  tx.onerror=()=>finish(tx.error||new Error('No se pudo eliminar la clave de la copia'));
  tx.onabort=()=>finish(tx.error||new Error('Se canceló la eliminación de la clave de la copia'));
  try{tx.objectStore('keys').delete(id)}catch(error){try{tx.abort()}catch(abortError){}finish(error)}
 });
}
async function backupDirectory(){if(!navigator.storage||!navigator.storage.getDirectory)throw new Error('Este navegador no permite el almacenamiento privado de copias');return (await navigator.storage.getDirectory()).getDirectoryHandle(BACKUP_DIR,{create:true})}
async function buildBackupPayload(){const files=await allFiles(),attachments=[];if(files.length>BACKUP_LIMITS.attachments)throw new Error('Hay más de 100 documentos; no se puede crear una copia completa con seguridad');let totalBytes=0;for(const f of files){if(!f||typeof f!=='object'||!f.id||!f.v||typeof f.name!=='string')throw new Error('Se ha encontrado un registro de documento incompleto; no se ha creado la copia');if(!(f.blob instanceof Blob))throw new Error('Un documento no contiene un archivo legible; no se ha creado la copia');totalBytes+=f.blob.size;if(totalBytes>BACKUP_LIMITS.totalAttachmentBytes)throw new Error('Los documentos superan el límite total de 40 MB para una copia');attachments.push({id:f.id,v:f.v,r:f.r||'',name:f.name,kind:f.kind,date:f.date,expiryDate:f.expiryDate||'',note:f.note,data:await blobToData(f.blob)})}return {...S,attachments,appVersion:'4.7.65',backupSchema:1}}
async function readLocalBackup(handle){const file=await handle.getFile();if(file.size>BACKUP_LIMITS.envelopeBytes)throw new Error('La copia interna supera el tamaño máximo admitido');const env=JSON.parse(await file.text());if(!env||env.format!=='MIGARAJE-LOCAL'||env.version!==1||typeof env.id!=='string'||!env.id||env.id.length>BACKUP_LIMITS.idChars||typeof env.iv!=='string'||env.iv.length!==16||typeof env.data!=='string'||env.data.length>BACKUP_LIMITS.jsonChars*1.4)throw new Error('Copia interna no válida');const key=await backupKeyGet(env.id);if(!key)throw new Error('No se encuentra la clave de esta copia en este dispositivo');const aad=new TextEncoder().encode('MIGARAJE-LOCAL|1|'+env.id),plain=await crypto.subtle.decrypt({name:'AES-GCM',iv:b64ToBytes(env.iv),additionalData:aad},key,b64ToBytes(env.data));return new TextDecoder().decode(plain)}
async function loadRecoveryPayloadById(id){
 if(typeof id!=='string'||!/^[a-z0-9_-]{1,128}$/i.test(id))throw new Error('El identificador de copia preventiva no es válido');
 const dir=await backupDirectory();
 const handle=await dir.getFileHandle('backup-'+id+'.mgbak');
 const file=await handle.getFile();
 if(file.size>BACKUP_LIMITS.envelopeBytes)throw new Error('La copia preventiva supera el tamaño máximo admitido');
 const envelope=JSON.parse(await file.text());
 if(!envelope||envelope.format!=='MIGARAJE-LOCAL'||envelope.version!==1||envelope.id!==id)throw new Error('La copia encontrada no coincide con el identificador del diario');
 const txt=await readLocalBackup(handle),payload=JSON.parse(txt);
 if(!validBackup(payload,txt.length))throw new Error('La copia preventiva no supera la validación: '+(backupValidationFailure||'contenido no válido'));
 const nextS={v:payload.v.map(v=>({...v,photo:safeImage(v.photo)})),r:payload.r,k:payload.k||[],m:Array.isArray(payload.m)?payload.m.map(normalizeReminder):[]};
 const attachments=[];
 for(const f of payload.attachments||[])attachments.push({id:f.id,v:f.v,r:f.r||'',name:f.name||'archivo',kind:f.kind||'Documento',date:f.date||'',expiryDate:f.expiryDate||'',note:f.note||'',blob:await dataToBlob(f.data)});
 return {payload,nextS,attachments,txt};
}
async function recoveryDigestText(value){
 const bytes=new TextEncoder().encode(String(value));
 const digest=await crypto.subtle.digest('SHA-256',bytes);
 return [...new Uint8Array(digest)].map(byte=>byte.toString(16).padStart(2,'0')).join('');
}
async function recoveryBlobsMatch(expected,actual){
 if(!(expected instanceof Blob)||!(actual instanceof Blob)||expected.size!==actual.size||expected.type!==actual.type)return false;
 const [left,right]=await Promise.all([expected.arrayBuffer(),actual.arrayBuffer()]);
 const [leftHash,rightHash]=await Promise.all([crypto.subtle.digest('SHA-256',left),crypto.subtle.digest('SHA-256',right)]);
 const a=[...new Uint8Array(leftHash)],b=[...new Uint8Array(rightHash)];
 return a.length===b.length&&a.every((byte,index)=>byte===b[index]);
}
function recoverySummary(payload){
 const attachments=payload.attachments||[];
 const bytes=attachments.reduce((n,f)=>n+Math.max(0,Math.floor((f.data.length-(f.data.indexOf(',')+1))*.75)),0);
 return 'Vehículos: '+payload.v.length+' · Movimientos: '+payload.r.length+' · Avisos por km: '+(payload.k||[]).length+' · Recordatorios: '+(payload.m||[]).length+' · Documentos: '+attachments.length+(attachments.length?' · '+fileSize(bytes):'');
}
async function recoveryAction(){
 try{return await withGarageWriteLock(()=>recoveryActionUnderLock())}
 catch(lockError){
  dataRecoveryBlocked=true;
  dataRecoveryReason='No se ha podido obtener el bloqueo seguro para recuperar los datos. No se ha modificado el almacenamiento.';
  recoveryStatus='El navegador no ha permitido iniciar la recuperación segura. La protección permanece activa.';
  try{render()}catch(e){}
  toast('No se pudo iniciar la recuperación segura. Tus datos no se han modificado.');
 }
}
async function recoveryActionUnderLock(){
 if(!dataRecoveryBlocked||recoveryBusy)return;
 if(!recoveryCandidateId){recoveryStatus=recoveryCandidateIds.length?'Hay varias copias candidatas y no se seleccionará ninguna automáticamente.':'No se ha podido identificar una copia preventiva. Conserva el dispositivo y las copias externas.';render();return}
 recoveryBusy=true;recoveryStatus='Comprobando la copia preventiva…';render();
 try{
  if(!recoveryPreviewReady){
   const recovered=await loadRecoveryPayloadById(recoveryCandidateId);
   recoveryStatus='Copia preventiva verificada. '+recoverySummary(recovered.payload)+'. Pulsa de nuevo para confirmar la recuperación.';
   recoveryPreviewReady=true;
   return;
  }
  const id=recoveryCandidateId;
  const recovered=await loadRecoveryPayloadById(id);
  const expectedMainRaw=JSON.stringify(recovered.nextS);
  const targetDigest=await recoveryDigestText(expectedMainRaw);
  const previousDigest=await recoveryDigestText(localStorage.getItem('garage')||'');
  await writeRecoveryJournal(id,'recovery-prepared',{attachmentCount:recovered.attachments.length,targetDigest,previousDigest});
  await setRecoveryLock('Recuperación desde copia preventiva en curso.','recovery-in-progress',{backupId:id});
  localStorage.setItem('garage',expectedMainRaw);
  const mainRaw=localStorage.getItem('garage');
  if(mainRaw!==expectedMainRaw||await recoveryDigestText(mainRaw)!==targetDigest)throw new Error('Los datos principales no coinciden con la copia preventiva');
  await writeRecoveryJournal(id,'recovery-main-written',{attachmentCount:recovered.attachments.length,targetDigest,previousDigest});
  await replaceFilesAtomically(recovered.attachments);
  await writeRecoveryJournal(id,'recovery-attachments-written',{attachmentCount:recovered.attachments.length,targetDigest,previousDigest});
  const storedFiles=await allFiles();
  if(storedFiles.length!==recovered.attachments.length)throw new Error('El número de documentos recuperados no coincide');
  const storedById=new Map(storedFiles.map(file=>[String(file.id),file]));
  for(const expected of recovered.attachments){
   const actual=storedById.get(String(expected.id));
   if(!actual||actual.v!==expected.v||actual.r!==expected.r||actual.name!==expected.name||actual.kind!==expected.kind||actual.date!==expected.date||actual.expiryDate!==expected.expiryDate||actual.note!==expected.note||!await recoveryBlobsMatch(expected.blob,actual.blob))throw new Error('No se ha podido verificar íntegramente el documento '+expected.name);
  }
  if(!await clearRecoveryLockStores())throw new Error('No se pudieron retirar los bloqueos después de verificar los dos almacenes');
  await recoveryJournalDelete();
  S=recovered.nextS;
  persistedStateSnapshot=mainRaw;
  dataRecoveryLoadValid=true;
  dataRecoveryBlocked=false;
  dataRecoveryReason='';
  recoveryCandidateId='';recoveryCandidateIds=[];recoveryPreviewReady=false;recoveryStatus='';
  try{notifyReminderChange();render()}catch(uiError){}
  toast('Recuperación completada. Datos y documentos verificados.');
 }catch(error){
  recoveryPreviewReady=false;
  recoveryStatus='La recuperación no se ha podido completar: '+(error&&error.message?error.message:'error no identificado')+'. La protección permanece activa; puedes volver a intentarlo con la misma copia.';
  await activateDataRecoveryProtection('La recuperación guiada no pudo completar o verificar ambos almacenes. El diario se conserva para repetirla con seguridad.');
  render();
 }finally{
  recoveryBusy=false;
  if(dataRecoveryBlocked)render();
 }
}
async function createLocalBackup(silent=false,returnMetadata=false){
 let id='',verificationComplete=false;
 try{
  if(!crypto.subtle||!crypto.getRandomValues)throw new Error('Cifrado no disponible');
  const dir=await backupDirectory(),payload=await buildBackupPayload();
  id=backupId();
  const key=await crypto.subtle.generateKey({name:'AES-GCM',length:256},false,['encrypt','decrypt']);
  const iv=crypto.getRandomValues(new Uint8Array(12)),aad=new TextEncoder().encode('MIGARAJE-LOCAL|1|'+id),plain=new TextEncoder().encode(JSON.stringify(payload));
  const cipher=await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:aad},key,plain);
  const env={format:'MIGARAJE-LOCAL',version:1,id,createdAt:new Date().toISOString(),iv:bytesToB64(iv),data:bytesToB64(new Uint8Array(cipher))};
  // Crear primero la entrada OPFS: si el navegador rechaza la creación, no queda una clave huérfana en IndexedDB.
  const handle=await dir.getFileHandle('backup-'+id+'.mgbak',{create:true});
  await backupKeyPut(id,key);
  const writer=await handle.createWritable();
  await writer.write(JSON.stringify(env));
  await writer.close();
  // No se considera válida una copia hasta volver a leerla, descifrarla y validar su contenido.
  const verifiedText=await readLocalBackup(handle);
  const verifiedPayload=JSON.parse(verifiedText);
  if(!validBackup(verifiedPayload,verifiedText.length))throw new Error('La copia creada no supera la verificación de integridad: '+(backupValidationFailure||'contenido no válido'));
  verificationComplete=true;
  if(!silent)toast('Copia protegida creada y verificada correctamente');
  await renderLocalBackups();
  return returnMetadata?{id,createdAt:env.createdAt,verified:true}:true;
 }catch(e){
  if(id&&!verificationComplete){
   let newFileRemoved=false;
   try{const dir=await backupDirectory();await dir.removeEntry('backup-'+id+'.mgbak');newFileRemoved=true}catch(cleanupError){}
   // No borrar la clave si no se ha confirmado la retirada del archivo: podría ser la única copia recuperable.
   if(newFileRemoved)try{await backupKeyDelete(id)}catch(cleanupError){}
  }
  if(!silent)toast(e.message||'No se pudo crear y verificar la copia protegida');
  return false;
 }
}
async function diagnoseLocalBackups(){
 const box=document.getElementById('localBackupDiagnostic');if(!box)return;
 box.textContent='Comprobando copias y claves en modo de solo lectura…';
 try{
  const dir=await backupDirectory(),files=[],seenIds=new Set(),keyIds=await backupKeyListIds();
  for await(const [name,handle] of dir.entries()){
   if(handle.kind!=='file'||!name.endsWith('.mgbak'))continue;
   const item={name,status:'No verificable',detail:''};
   const filenameId=name.match(/^backup-([a-z0-9_-]{1,128})\\.mgbak$/i)?.[1]||'';
   if(filenameId)seenIds.add(filenameId);
   try{
    const file=await handle.getFile();
    if(file.size>BACKUP_LIMITS.envelopeBytes)throw new Error('El archivo supera el tamaño máximo admitido');
    const env=JSON.parse(await file.text());
    if(!env||env.format!=='MIGARAJE-LOCAL'||env.version!==1||typeof env.id!=='string'||!env.id||env.id.length>BACKUP_LIMITS.idChars)throw new Error('Sobre de copia no válido');
    item.id=env.id;seenIds.add(env.id);
    if(name!=='backup-'+env.id+'.mgbak')throw new Error('El nombre del archivo no coincide con su identificador interno');
    if(!keyIds.includes(env.id)){item.status='Clave ausente';throw new Error('No existe una clave asociada en este dispositivo')}
    const txt=await readLocalBackup(handle),payload=JSON.parse(txt);
    if(!validBackup(payload,txt.length))throw new Error('Contenido no válido: '+(backupValidationFailure||'estructura desconocida'));
    item.status='Correcta';item.detail='Cifrado, clave y contenido verificados';
   }catch(error){if(item.status==='No verificable'&&item.id&& !keyIds.includes(item.id))item.status='Clave ausente';item.detail=error&&error.message?error.message:'No se pudo verificar la copia'}
   files.push(item);
  }
  const orphanKeys=keyIds.filter(id=>!seenIds.has(id));
  const row=item=>'<div class="row" style="align-items:flex-start;gap:8px;margin-top:8px"><span>'+esc(item.name)+'<small class="mu" style="display:block">'+esc(item.detail)+'</small></span><b>'+esc(item.status)+'</b></div>';
  let html='<p><b>Resultado:</b> '+files.length+' archivo(s) de copia; '+files.filter(x=>x.status==='Correcta').length+' verificada(s); '+files.filter(x=>x.status!=='Correcta').length+' con incidencias.</p>';
  html+=files.length?files.map(row).join(''):'<p class="mu">No se encontraron archivos de copia interna.</p>';
  if(orphanKeys.length)html+='<p><b>Claves sin archivo asociado: '+orphanKeys.length+'</b></p>'+orphanKeys.map(id=>'<div>'+esc(id)+' · clave residual (no se ha eliminado)</div>').join('');
  if(!files.length&&!orphanKeys.length)html+='<p class="mu">No hay copias ni claves internas registradas.</p>';
  html+='<p class="mu">Solo lectura: no se ha borrado, reparado ni sobrescrito ningún archivo o clave.</p>';
  box.innerHTML=html;
 }catch(error){box.textContent='No se pudo completar el diagnóstico. No se ha modificado ninguna copia ni clave.'}
}
async function listLocalBackups(){const dir=await backupDirectory(),out=[];for await(const [name,handle] of dir.entries()){if(!name.endsWith('.mgbak')||handle.kind!=='file')continue;try{const f=await handle.getFile(),env=JSON.parse(await f.text());if(env.format==='MIGARAJE-LOCAL'&&env.version===1&&env.id)out.push({name,id:env.id,createdAt:env.createdAt||'',size:f.size})}catch(e){}}return out.sort((a,b)=>b.createdAt.localeCompare(a.createdAt))}
async function renderLocalBackups(){const el=document.getElementById('localBackupList');if(!el)return;try{const list=await listLocalBackups();if(!list.length){el.textContent='Todavía no hay copias internas.';return}el.innerHTML=list.map(x=>'<div class="row" style="gap:6px;flex-wrap:wrap;margin:8px 0"><span>'+esc(new Date(x.createdAt).toLocaleString('es-ES'))+' · '+fileSize(x.size)+'</span><button class="g" '+a('selectLocalBackup',x.id)+'>Revisar</button><button class="d" '+a('deleteLocalBackup',x.id)+'>Eliminar</button></div>').join('')}catch(e){el.textContent='El almacenamiento privado no está disponible en este navegador.'}}
async function selectLocalBackup(id){try{const dir=await backupDirectory(),handle=await dir.getFileHandle('backup-'+id+'.mgbak'),txt=await readLocalBackup(handle),o=JSON.parse(txt);if(!validBackup(o,txt.length))throw new Error('La copia no supera la validación: '+(backupValidationFailure||'causa no identificada'));backupImportText=txt;backupConfirmReady=false;const p=$('#backupPreview'),b=document.querySelector('[data-a="impB"]');if(p)p.innerHTML=backupPreview(o);if(b){b.disabled=false;b.textContent='Restaurar copia revisada'}toast('Copia descifrada y validada. Revisa el resumen antes de restaurar.')}catch(e){toast(e.message||'No se pudo abrir la copia')}}
async function deleteLocalBackup(id){
 if(!sure('backup'+id))return;
 let fileRemoved=false;
 try{
  const dir=await backupDirectory();
  await dir.removeEntry('backup-'+id+'.mgbak');
  fileRemoved=true;
  try{await backupKeyDelete(id)}
  catch(keyError){
   try{await renderLocalBackups()}catch(renderError){}
   toast('La copia se eliminó, pero no se pudo limpiar su clave residual. Las demás copias no se han modificado.');
   return;
  }
  await renderLocalBackups();
  toast('Copia eliminada');
 }catch(e){
  toast(fileRemoved?'La copia se eliminó, pero no se pudo actualizar el listado.':'No se pudo eliminar la copia');
 }
}
async function loadEncryptedBackupPair(){try{if(!backupEncryptedText||!backupRecoveryText)return;const env=JSON.parse(backupEncryptedText),rec=JSON.parse(backupRecoveryText);if(!env||!rec||env.format!=='MIGARAJE-EXPORT'||env.version!==1||rec.format!=='MIGARAJE-KEY'||rec.version!==1||typeof env.id!=='string'||!env.id||env.id.length>BACKUP_LIMITS.idChars||typeof env.iv!=='string'||env.iv.length!==16||typeof env.data!=='string'||env.data.length>BACKUP_LIMITS.jsonChars*1.4||typeof rec.key!=='string'||rec.key.length!==44)throw new Error('Los archivos seleccionados no son una pareja válida o superan el tamaño admitido');const raw=b64ToBytes(rec.key);if(raw.length!==32)throw new Error('La clave de recuperación no tiene el formato esperado');const key=await crypto.subtle.importKey('raw',raw,{name:'AES-GCM'},false,['decrypt']),aad=new TextEncoder().encode('MIGARAJE-EXPORT|1|'+env.id),plain=await crypto.subtle.decrypt({name:'AES-GCM',iv:b64ToBytes(env.iv),additionalData:aad},key,b64ToBytes(env.data));backupImportText=new TextDecoder().decode(plain);raw.fill(0);const o=JSON.parse(backupImportText);if(!validBackup(o,backupImportText.length))throw new Error('El contenido descifrado no supera la validación: '+(backupValidationFailure||'causa no identificada'));backupConfirmReady=false;const p=$('#backupPreview'),b=document.querySelector('[data-a="impB"]');if(p)p.innerHTML=backupPreview(o);if(b){b.disabled=false;b.textContent='Revisar copia'}toast('Copia externa descifrada y validada')}catch(e){backupImportText='';const p=$('#backupPreview'),b=document.querySelector('[data-a="impB"]');if(p)p.textContent=e.message||'No se pudo descifrar la copia';if(b)b.disabled=true}}

const BACKUP_LIMITS=Object.freeze({jsonChars:60*1024*1024,envelopeBytes:85*1024*1024,vehicles:100,records:10000,kmAlerts:1000,reminders:1000,attachments:100,attachmentBytes:10*1024*1024,totalAttachmentBytes:40*1024*1024,idChars:128,nameChars:255,textChars:5000,photoChars:1000000});
let backupValidationFailure='';
function backupFail(code){backupValidationFailure=code;return false}
function validBackup(o,rawLength=0){backupValidationFailure='';
 if(!o||typeof o!=='object'||Array.isArray(o)||!Number.isFinite(rawLength)||rawLength<0||rawLength>BACKUP_LIMITS.jsonChars)return backupFail('B01 · tamaño o estructura principal');
 const safeId=value=>/^[a-z0-9_-]{1,128}$/i.test(String(value==null?'':value));
  const records=(a,max)=>Array.isArray(a)&&a.length<=max&&a.every(x=>x&&typeof x==='object'&&!Array.isArray(x)&&x.id!=null&&safeId(x.id));
 const unique=a=>new Set(a.map(x=>String(x.id))).size===a.length;
 const text=(v,max=BACKUP_LIMITS.textChars)=>v==null||typeof v==='string'&&v.length<=max;
 const date=v=>!v||typeof v==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(v)&&!Number.isNaN(Date.parse(v+'T00:00:00Z'))&&new Date(v+'T00:00:00Z').toISOString().slice(0,10)===v;
 const validPhoto=value=>{if(value==='')return true;if(typeof value!=='string'||value.length>BACKUP_LIMITS.photoChars)return backupFail('B06a · tamaño o tipo de fotografía');const match=/^data:image\/(png|jpeg|webp|gif);base64,([a-z0-9+/]+={0,2})$/i.exec(value);if(!match)return backupFail('B06b · formato MIME/Base64 de fotografía');const b64=match[2];if(b64.length%4!==0||!/^(?:[a-z0-9+/]{4})*(?:[a-z0-9+/]{2}==|[a-z0-9+/]{3}=)?$/i.test(b64))return backupFail('B06c · codificación Base64 de fotografía');try{const raw=atob(b64),type=match[1].toLowerCase();let ok=false;if(type==='png')ok=raw.length>=8&&raw.charCodeAt(0)===137&&raw.slice(1,4)==='PNG'&&raw.charCodeAt(4)===13&&raw.charCodeAt(5)===10&&raw.charCodeAt(6)===26&&raw.charCodeAt(7)===10;else if(type==='jpeg')ok=raw.length>=3&&raw.charCodeAt(0)===255&&raw.charCodeAt(1)===216&&raw.charCodeAt(2)===255;else if(type==='gif')ok=raw.startsWith('GIF87a')||raw.startsWith('GIF89a');else ok=raw.length>=12&&raw.slice(0,4)==='RIFF'&&raw.slice(8,12)==='WEBP';return ok||backupFail('B06d · firma interna de imagen no reconocida')}catch(e){return backupFail('B06e · no se pudo inspeccionar la imagen')}};
 if(!records(o.v,BACKUP_LIMITS.vehicles)||!records(o.r,BACKUP_LIMITS.records)||!(o.k==null||records(o.k,BACKUP_LIMITS.kmAlerts))||!(o.m==null||records(o.m,BACKUP_LIMITS.reminders))||!(o.attachments==null||Array.isArray(o.attachments)&&o.attachments.length<=BACKUP_LIMITS.attachments))return backupFail('B02 · estructura o cantidad de registros');
 const vehicles=new Set(o.v.map(x=>String(x.id))),recordIds=new Set(o.r.map(x=>String(x.id)));
 if(!unique(o.v)||!unique(o.r)||!unique(o.k||[])||!unique(o.m||[]))return backupFail('B03 · identificadores duplicados');
 for(const v of o.v){if(typeof v.brand!=='string'||!v.brand.trim()||typeof v.model!=='string'||!v.model.trim()||!text(v.brand,160)||!text(v.model,160)||!text(v.type,20)||!text(v.plate,40)||!text(v.vin,80)||!text(v.notes))return backupFail('B04 · campos del vehículo');if(v.purchaseDate!=null&&!date(v.purchaseDate))return backupFail('B05 · fecha de compra');if(v.photo!=null&&!validPhoto(v.photo))return backupFail('B06 · fotografía del vehículo');}
 for(let i=0;i<o.r.length;i++){
  const r=o.r[i],prefix='B07 · movimiento '+(i+1)+': ';
  if(!vehicles.has(String(r.v)))return backupFail(prefix+'vehículo asociado');
  if(!text(r.t,100)||!r.t)return backupFail(prefix+'tipo');
  if(!text(r.x))return backupFail(prefix+'descripción');
  if(!text(r.f,255))return backupFail(prefix+'número de factura');
  if(r.d!=null&&r.d!==''&&!date(r.d))return backupFail(prefix+'fecha del movimiento (valor no válido: '+JSON.stringify(String(r.d).slice(0,40))+')');
  if(!date(r.n))return backupFail(prefix+'próxima fecha');
 }
 for(const k of o.k||[]){const interval=Number(k.e),last=k.l==null||k.l===''?0:Number(k.l);if(!vehicles.has(String(k.v))||!text(k.t,200)||!k.t||!Number.isFinite(interval)||interval<=0||!Number.isFinite(last)||last<0)return backupFail('B08 · aviso por kilometraje');}
 for(const m of o.m||[]){
  const title=m.title||m.t,dueDate=m.dueDate||m.date||'',dueKm=m.dueKm==null?'':String(m.dueKm),repeatEvery=m.repeatEvery==null?1:Number(m.repeatEvery),leadDays=m.leadDays==null?30:Number(m.leadDays),leadKm=m.leadKm==null?1000:Number(m.leadKm);
  // Los valores heredados de tipo/repetición y los vínculos opcionales no deben invalidar una copia recuperable.
  if(!vehicles.has(String(m.v))||!text(title,200)||typeof title!=='string'||!title.trim()||!text(m.notes)||!date(dueDate)||!text(m.type,40)||!text(m.repeatUnit,20)||!text(m.sourceDocId,BACKUP_LIMITS.idChars)||(m.sourceDocId!=null&&m.sourceDocId!==''&&!safeId(m.sourceDocId))||!Number.isInteger(repeatEvery)||repeatEvery<1||!Number.isFinite(leadDays)||leadDays<0||!Number.isFinite(leadKm)||leadKm<0||(m.enabled!=null&&typeof m.enabled!=='boolean')||(dueKm!==''&&(!Number.isFinite(Number(dueKm))||Number(dueKm)<0)))return backupFail('B09 · recordatorio');
 }
 const attachmentIds=new Set();let totalBytes=0;
 for(const f of o.attachments||[]){if(!f||f.id==null||String(f.id).trim().length===0||!safeId(f.id)||attachmentIds.has(String(f.id))||!vehicles.has(String(f.v)))return backupFail('B10 · documento o vehículo asociado');attachmentIds.add(String(f.id));if(!text(f.name,BACKUP_LIMITS.nameChars)||!text(f.kind,100)||!text(f.note)||!date(f.date)||!date(f.expiryDate))return backupFail('B11 · datos o fechas del documento');if(f.r!=null&&f.r!==''&&(String(f.r).length>BACKUP_LIMITS.idChars||!safeId(f.r)))return backupFail('B12 · referencia del documento');if(typeof f.data!=='string'||f.data.length>Math.ceil(BACKUP_LIMITS.attachmentBytes*4/3)+128)return backupFail('B13 · tamaño del adjunto');const match=/^data:([a-z0-9!#$&^_.+-]+\/[a-z0-9!#$&^_.+-]+);base64,([a-z0-9+/]*={0,2})$/i.exec(f.data);if(!match)return backupFail('B14 · formato MIME/Base64 del documento');const ext=String(f.name||'').toLowerCase().match(/\.[^.]+$/)?.[0]||'',expectedMime={'.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp','.gif':'image/gif','.pdf':'application/pdf','.doc':'application/msword','.docx':'application/vnd.openxmlformats-officedocument.wordprocessingml.document','.xls':'application/vnd.ms-excel','.xlsx':'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet','.txt':'text/plain'}[ext];if(!expectedMime||match[1].toLowerCase()!==expectedMime)return backupFail('B14a · MIME no permitido o no coincide con la extensión');const b64=match[2];if(b64.length%4!==0||!/^(?:[a-z0-9+/]{4})*(?:[a-z0-9+/]{2}==|[a-z0-9+/]{3}=)?$/i.test(b64))return backupFail('B15 · codificación Base64 del documento');const bytes=b64.length/4*3-(b64.endsWith('==')?2:b64.endsWith('=')?1:0);if(bytes<=0||bytes>BACKUP_LIMITS.attachmentBytes)return backupFail('B16 · adjunto vacío o supera 10 MiB');totalBytes+=bytes;if(totalBytes>BACKUP_LIMITS.totalAttachmentBytes)return backupFail('B17 · total de adjuntos supera 40 MiB');}
 // sourceDocId es una relación opcional: puede apuntar a un documento que ya no esté adjunto.
 return true;
}
function backupPreview(o){
 const count=(o.attachments||[]).length,bytes=(o.attachments||[]).reduce((n,f)=>n+Math.max(0,Math.floor((f.data.length-(f.data.indexOf(',')+1))*.75)),0);
 return '<b>Contenido de la copia</b><div>Vehículos: '+o.v.length+' · Movimientos: '+o.r.length+' · Avisos por km: '+(o.k||[]).length+' · Recordatorios: '+(o.m||[]).length+' · Documentos: '+count+(count?' · '+fileSize(bytes):'')+'</div><div>Al confirmar, estos datos sustituirán los actuales. Los adjuntos se prepararán antes de modificar la copia existente.</div>';
}
async function replaceFilesAtomically(records){
 const db=await dbFiles();
 return new Promise((resolve,reject)=>{
  let tx,settled=false;
  const fail=error=>{if(settled)return;settled=true;reject(error||new Error('No se pudieron guardar los documentos'))};
  try{tx=db.transaction('files','readwrite')}catch(error){fail(error);return}
  tx.oncomplete=()=>{if(settled)return;settled=true;resolve()};
  tx.onerror=()=>fail(tx.error||new Error('No se pudieron guardar los documentos'));
  tx.onabort=()=>fail(tx.error||new Error('Se canceló la restauración de documentos'));
  try{
   const store=tx.objectStore('files');
   store.clear();
   for(const record of records)store.put(record);
  }catch(error){
   try{tx.abort()}catch(abortError){}
   fail(error);
  }
 });
}
async function restoreBackup(txt,confirmed=false){
 try{return await withGarageWriteLock(()=>restoreBackupUnderLock(txt,confirmed))}
 catch(lockError){
  toast('No se pudo iniciar la restauración segura entre pestañas. No se ha modificado ningún dato.');
 }
}
async function restoreBackupUnderLock(txt,confirmed=false){
 if(dataRecoveryBlocked){toast('Protección de datos activa. No se puede restaurar desde este estado.');return}
 let oldRaw=null,storageChanged=false,recoveryLockSet=false;
 const clearRecoveryLock=async()=>{
  if(!recoveryLockSet)return true;
  const cleared=await clearRecoveryLockStores();
  if(!cleared)return false;
  recoveryLockSet=false;
  try{await recoveryJournalDelete()}catch(journalError){return false}
  return true;
 };
 const protect=reason=>activateDataRecoveryProtection(reason);
 const rollbackMainStorage=()=>{
  try{if(oldRaw===null)localStorage.removeItem('garage');else localStorage.setItem('garage',oldRaw);storageChanged=false;return true}
  catch(e){return false}
 };
 try{
  const o=JSON.parse(txt);
  if(!validBackup(o,txt.length)){toast('La copia no tiene el formato esperado o supera los límites de seguridad');return}
  if(!confirmed){toast('Revisa el resumen y confirma la importación');return}
  const nextS={v:o.v.map(v=>({...v,photo:safeImage(v.photo)})),r:o.r,k:o.k||[],m:Array.isArray(o.m)?o.m.map(normalizeReminder):[]};
  const attachments=[];
  for(const f of (o.attachments||[]))attachments.push({id:f.id,v:f.v,r:f.r||'',name:f.name||'archivo',kind:f.kind||'Documento',date:f.date||'',expiryDate:f.expiryDate||'',note:f.note||'',blob:await dataToBlob(f.data)});
  let protectedCopy=null;
  try{protectedCopy=await createLocalBackup(true,true)}catch(backupError){protectedCopy=null}
  if(!protectedCopy||protectedCopy.verified!==true||typeof protectedCopy.id!=='string'||!protectedCopy.id){toast('No se pudo crear y verificar una copia preventiva. No se ha restaurado nada.');return}
  oldRaw=localStorage.getItem('garage');
  try{
   await writeRecoveryJournal(protectedCopy.id,'prepared',{attachmentCount:attachments.length});
   await setRecoveryLock('Restauración de copia en curso.','restore-in-progress',{backupId:protectedCopy.id});
   recoveryLockSet=true;
  }catch(lockError){
   dataRecoveryBlocked=true;
   dataRecoveryReason='No se pudo activar el bloqueo preventivo en todos los almacenes.';
   try{render()}catch(e){}
   toast('No se pudo activar el bloqueo preventivo en todos los almacenes. No se ha restaurado nada.');
   return;
  }
  try{localStorage.setItem('garage',JSON.stringify(nextS));storageChanged=true;await writeRecoveryJournal(protectedCopy.id,'main-written',{attachmentCount:attachments.length})}
  catch(storageError){
   const rolledBack=storageChanged?rollbackMainStorage():true;
   const lockCleared=rolledBack?await clearRecoveryLock():false;
   if(!rolledBack)await protect('Falló la escritura del diario y no se pudo recuperar el almacenamiento principal. Conserva la copia preventiva y no borres los datos.');
   else if(!lockCleared)await protect('No se pudo retirar el diario o el bloqueo tras cancelar la restauración. La aplicación permanecerá protegida.');
   toast(rolledBack&&lockCleared?'No se pudo preparar el almacenamiento principal. Los datos anteriores se han conservado.':'ATENCIÓN: la restauración se ha interrumpido y la aplicación permanece protegida. Conserva tus copias.');
   return;
  }
  try{await replaceFilesAtomically(attachments)}
  catch(fileError){
   const rolledBack=rollbackMainStorage();
   const lockCleared=rolledBack?await clearRecoveryLock():false;
   if(!rolledBack)await protect('Falló la restauración y también la recuperación del almacenamiento principal. No se puede garantizar que los datos estén completos.');
   else if(!lockCleared)await protect('Los datos principales se recuperaron, pero no se pudo retirar el bloqueo preventivo. La aplicación permanecerá protegida.');
   toast(rolledBack&&lockCleared?'No se pudo restaurar la copia. Los documentos anteriores no se han modificado y los datos principales se han recuperado.':'ATENCIÓN: no se ha podido garantizar la recuperación completa. Protección de datos activada; conserva tus copias de seguridad.');
   return;
  }
  try{await writeRecoveryJournal(protectedCopy.id,'attachments-written',{attachmentCount:attachments.length})}
  catch(journalError){
   await protect('Los documentos se escribieron, pero no se pudo actualizar el diario de recuperación. La aplicación permanecerá bloqueada para verificar ambos almacenes.');
   toast('Los datos se han escrito, pero no se pudo confirmar el diario. Protección de datos activada; no cierres ni borres los datos.');
   return;
  }
  S=nextS;
  if(!await clearRecoveryLock()){
   await protect('La restauración terminó, pero no se pudo retirar el bloqueo preventivo. La aplicación permanecerá protegida para evitar escrituras posteriores.');
   toast('Restauración completada, pero el bloqueo de seguridad no pudo retirarse. Protección de datos activada.');
   return;
  }
  try{notifyReminderChange();closeM();render()}catch(uiError){}
  toast('Copia restaurada correctamente');
 }catch(e){
  if(storageChanged){
   const rolledBack=rollbackMainStorage();
   const lockCleared=rolledBack?await clearRecoveryLock():false;
   if(!rolledBack)await protect('No se pudo completar la restauración ni recuperar el almacenamiento principal. No se puede garantizar que los datos estén completos.');
   else if(!lockCleared)await protect('Los datos principales se recuperaron, pero no se pudo retirar el bloqueo preventivo. La aplicación permanecerá protegida.');
   toast(rolledBack&&lockCleared?'No se pudo importar la copia. Los datos principales anteriores se han recuperado.':'ATENCIÓN: no se ha podido garantizar la recuperación completa. Protección de datos activada; conserva tus copias de seguridad.');
  }else if(recoveryLockSet){
   if(!await clearRecoveryLock())await protect('La restauración no llegó a modificar los datos, pero no se pudo retirar el bloqueo preventivo.');
   toast('No se pudo preparar la copia. No se han modificado los datos.');
  }else toast('No se pudo preparar la copia. No se han modificado los datos.');
 }
}
function impB(){
 const txt=backupImportText;let o;
 if(!txt){toast('Selecciona o revisa primero una copia');return}
 try{o=JSON.parse(txt);if(!validBackup(o,txt.length)){toast('La copia no tiene el formato esperado o supera los límites de seguridad');return}}
 catch(e){toast('No se ha podido leer una copia válida');return}
 if(!backupConfirmReady){backupConfirmReady=true;const preview=$('#backupPreview');if(preview)preview.innerHTML=backupPreview(o);const b=document.querySelector('[data-a="impB"]');if(b){b.disabled=false;b.textContent='Confirmar restauración'}toast('Comprueba el resumen antes de sustituir los datos');return}
 restoreBackup(txt,true);
}
let yr=today().slice(0,4),gv='';
try{gv=localStorage.getItem('mi-garaje-vehicle-filter')||''}catch(e){}
if(gv&&!S.v.some(v=>v.id===gv))gv='';
fv=gv;
const ds=d=>Math.round((new Date(d+'T00:00')-new Date(today()+'T00:00'))/864e5);
const nf=n=>Math.round(n).toLocaleString('es-ES');
function kinfo(k){const v=V(k.v),rem=(+k.l||0)+(+k.e||0)-(v?km(v):0);return {rem,lv:rem<0?0:rem<=1500?1:2}}
function kr(v){
 return S.k.filter(k=>k.v==v.id).map(k=>{const i=kinfo(k);
  return '<div class="'+['red','amb','grn'][i.lv]+'" style="cursor:pointer" '+a('openK',k.id)+'>'+esc(k.t)+': '+(i.rem<0?'pasado '+nf(-i.rem)+' km':'faltan '+nf(i.rem)+' km')+'</div>'}).join('');
}
function cs(v){
 const all=S.r.filter(r=>r.v==v.id&&+r.k>0).sort((x,y)=>+x.k-+y.k);let o='';
 if(all.length>1){const g=+all[all.length-1].k-+all[0].k,t=S.r.filter(r=>r.v==v.id).reduce((s,r)=>s+(+r.c||0),0);if(g>0&&t>0)o+='<div class="mu">'+eur(t/g*100)+' cada 100 km</div>'}
 const f=all.filter(r=>+r.l>0);
 if(f.length>1){const g=+f[f.length-1].k-+f[0].k,l=f.slice(1).reduce((s,r)=>s+(+r.l),0);if(g>0)o+='<div class="mu">Consumo medio: '+(l/g*100).toFixed(1).replace('.',',')+' l/100 km</div>'}
 return o;
}
function items(){
 const o=[];
 S.m.filter(x=>x.enabled).forEach(r=>{const d=r.dueDate?ds(r.dueDate):999999;const v=V(r.v);o.push({t:r.title,v:r.v,lv:d<0?0:d<=60?1:2,o:d,x:r.dueDate?(d<0?'hace '+(-d)+' días':d==0?'hoy':'en '+d+' días'):(r.dueKm?'a '+nf(r.dueKm)+' km':'sin fecha'),kind:'m',id:r.id})});
 S.v.forEach(v=>{
  dateDues(v).forEach(r=>{const d=ds(r.n);o.push({t:r.t,v:v.id,lv:d<0?0:d<=60?1:2,o:d,x:d<0?'hace '+(-d)+' días':d==0?'hoy':'en '+d+' días'})});
  S.k.filter(k=>k.v==v.id).forEach(k=>{const i=kinfo(k);o.push({t:k.t,v:v.id,lv:i.lv,o:i.rem/40,x:i.rem<0?'pasado '+nf(-i.rem)+' km':'faltan '+nf(i.rem)+' km'})});
 });
 return o;
}
const PAINTS=[['Rojo rally','#C8102E'],['Azul cobalto','#1F4FB4'],['Violeta eléctrico','#5B3FA8'],['Verde racing','#0F6B4F'],['Naranja fuego','#D9480F'],['Amarillo Imola','#E0A800'],['Gris Nardo','#6B7280'],['Negro mate','#26262B'],['Blanco perla','#E9E7E2'],['Azul noche','#14264F'],['Granate','#7A1F3D'],['Turquesa','#0E7C86']].map(x=>({n:x[0],h:x[1]}));
function hex2rgb(h){h=String(h||'').replace('#','');if(h.length==3)h=h.split('').map(c=>c+c).join('');const n=parseInt(h,16);return h.length!=6||isNaN(n)?[90,90,110]:[n>>16&255,n>>8&255,n&255]}
function lum(c){const f=x=>{x/=255;return x<=.03928?x/12.92:Math.pow((x+.055)/1.055,2.4)};return .2126*f(c[0])+.7152*f(c[1])+.0722*f(c[2])}
function contrast(a,b){const x=lum(hex2rgb(a)),y=lum(hex2rgb(b));return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)}
function rgb2hsl(c){const r=c[0]/255,g=c[1]/255,b=c[2]/255,mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2,d=mx-mn;let h=0,s=0;if(d){s=l>.5?d/(2-mx-mn):d/(mx+mn);h=mx==r?(g-b)/d+(g<b?6:0):mx==g?(b-r)/d+2:(r-g)/d+4;h*=60}return [h,s,l]}
function hsl2hex(h,s,l){const k=n=>(n+h/30)%12,q=s*Math.min(l,1-l),f=n=>l-q*Math.max(-1,Math.min(k(n)-3,Math.min(9-k(n),1)));return '#'+[f(0),f(8),f(4)].map(x=>Math.round(x*255).toString(16).padStart(2,'0')).join('')}
function paintGradient(hex){const [h,s,l]=rgb2hsl(hex2rgb(hex));let L=Math.min(l,.5)*.8,top=hsl2hex(h,s,L);while(contrast(top,'#ffffff')<4.5&&L>0){L=Math.max(0,L-.02);top=hsl2hex(h,s,L)}return {top,bottom:hsl2hex(h,Math.min(s,.4),.9),ink:'#ffffff'}}
function blockColors(hex){
 const [h,sat]=rgb2hsl(hex2rgb(hex)),g=paintGradient(hex);
 const bg=[g.top,hsl2hex(h,Math.min(sat,.5),.13),hsl2hex(h,Math.min(sat,.35),.93),g.top,hsl2hex(h,Math.min(sat,.2),.95)];
 return {bg,ink:bg.map(c=>contrast(c,'#ffffff')>=4.5?'#ffffff':'#17161D')};
}
function paintOf(v){let i=S.v.findIndex(x=>v&&x.id==v.id);if(i<0)i=S.v.length;const fallback=PAINTS[i%PAINTS.length].h,value=v&&typeof v.paint==='string'?v.paint:'';return /^#[0-9a-f]{6}$/i.test(value)?value:fallback}
function syncBody(){const b=$('#vbody'),t=$('#vt');if(b&&t&&(b.value=='moto'||b.value=='turismo'))b.value=t.value=='moto'?'moto':'turismo'}
function silhouette(body,paint){
 const wh=(x,y,r)=>'<g class="wh"><circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="#15151b"/><circle cx="'+x+'" cy="'+y+'" r="'+r*.5+'" fill="#aab0ba"/><circle cx="'+x+'" cy="'+y+'" r="'+r*.16+'" fill="#15151b"/></g>',gl='fill="#10131a" fill-opacity=".6"';
 let g;
 if(body=='moto')g='<path d="M178 104L250 108 244 122H184Z" fill="#2a2d36"/><path d="M180 108Q130 118 70 106" stroke="#aab0ba" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M98 88L118 70Q138 62 168 66L214 60Q244 52 270 64L300 62 324 48 340 56 346 70 318 102 250 108 176 104Z" fill="'+paint+'"/><path d="M108 82L126 67H176L180 77 116 88Z" fill="#15151b"/><path d="M324 50L312 34 332 46Z" '+gl+'/><path d="M326 52L310 118M178 106L92 118" stroke="#7d838e" stroke-width="6" stroke-linecap="round"/><path d="M322 50L302 44" stroke="#15151b" stroke-width="5" stroke-linecap="round"/>'+wh(92,118,34)+wh(310,118,34);
 else if(body=='scooter')g='<path d="M62 98Q58 62 108 58H170L188 98Z" fill="'+paint+'"/><path d="M150 98H262L268 110H150Z" fill="'+paint+'"/><path d="M262 102L270 62 288 42H304L298 72 308 108 270 112Z" fill="'+paint+'"/><path d="M68 60Q110 50 170 56L174 66Q112 66 72 70Z" fill="#15151b"/><path d="M300 44L322 34M298 72L312 124" stroke="#7d838e" stroke-width="6" stroke-linecap="round"/><path d="M286 46L298 46 294 62 282 62Z" '+gl+'/>'+wh(96,122,24)+wh(312,122,24);
 else if(body=='suv')g='<path d="M26 118L30 92Q34 84 52 80L84 76 98 52Q102 46 114 46L290 46Q304 46 312 56L336 80 362 86Q374 90 376 104L378 120Q378 126 370 126H32Q26 126 26 120Z" fill="'+paint+'"/><path d="M112 76L122 56H196V76Z M206 56H288Q298 58 306 76H206Z" '+gl+'/>'+wh(100,124,29)+wh(304,124,29);
 else g='<path d="M30 114L36 96Q40 88 56 84L100 78Q122 48 160 44H246Q282 46 306 76L352 84Q372 88 374 104L376 118Q376 124 368 124H32Q26 124 28 118Z" fill="'+paint+'"/><path d="M112 76Q130 54 160 52H200V78Z M210 52H246Q268 54 288 76H210Z" '+gl+'/>'+wh(100,122,26)+wh(304,122,26);
g=g.split('fill="'+paint+'"').join('fill="'+paint+'" stroke="#fff" stroke-opacity=".55" stroke-width="2.5" stroke-linejoin="round"');
 return '<svg class="sil" viewBox="0 0 400 160" preserveAspectRatio="xMidYMax meet" aria-hidden="true"><ellipse cx="200" cy="152" rx="172" ry="7" fill="#000" fill-opacity=".22"/>'+g+'</svg>';
}
let selV=0,shLast=null,tx=null,shDir=0;
const nameSize=t=>Math.max(26,Math.min(64,Math.floor(330/(String(t).length*.46))));
const AR={l:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>',r:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'};
function specsFor(v){
 const ND='Sin datos',y=today().slice(0,4),mine=S.r.filter(r=>r.v==v.id);
 const itv=mine.filter(r=>r.t=='ITV'&&r.n).sort((p,q)=>q.n.localeCompare(p.n))[0];
 const nx=items().filter(i=>i.v==v.id).sort((p,q)=>p.lv-q.lv||p.o-q.o)[0];
 const yr=mine.filter(r=>(r.d||'').startsWith(y)),fc=fuelStats(v).consumption,k=km(v);
 return [{l:'Kilómetros',v:k>0?nf(k)+' km':ND},{l:'Próxima ITV',v:itv?fmt(itv.n):ND},{l:'Próximo aviso',v:nx?nx.t+' · '+nx.x:ND},
  {l:'Gasto del año',v:yr.length?eur(yr.reduce((n,r)=>n+(+r.c||0),0)):ND},{l:'Consumo medio',v:fc==null?ND:fc.toFixed(1).replace('.',',')+' L/100 km'},
  v.type=='moto'?{l:'Cilindrada',v:v.cc?v.cc+' cc':ND}:{l:'Potencia',v:v.power?v.power+' CV':ND}];
}
function rShowroom(){
 const n=S.v.length;
 if(!n){const g=paintGradient('#6B7280');return '<section class="shw" style="--t:'+g.top+';--b:'+g.bottom+'"><div class="shname"><span style="font-size:64px">TU GARAJE</span></div><div class="shveh">'+silhouette('turismo','#9aa0ab')+'</div><div class="shcard" style="margin-top:14px"><div class="row"><h2>Aún no tienes vehículos</h2><button class="pill" data-a="openV">Añadir vehículo</button></div></div></section>'}
 selV=Math.min(Math.max(0,selV|0),n-1);
 const v=S.v[selV],pt=paintOf(v),g=paintGradient(pt),from=shLast||g,nm=esc(v.brand+' '+v.model);shLast=g;
 const ph=!!(v.photo&&!v.useSil),art=ph?'<img src="'+safeImage(v.photo)+'" alt="Foto de '+nm+'">':silhouette(v.body||(v.type=='moto'?'moto':'turismo'),pt);
 const dc=shDir>0?' shn':shDir<0?' shp':'';shDir=0;
 return '<section class="shw'+dc+'" style="--t:'+from.top+';--b:'+from.bottom+'" data-t="'+g.top+'" data-b="'+g.bottom+'">'
 +'<div class="shtop"><span>'+(selV+1)+' de '+n+'</span>'+(v.plate?'<span class="plate"><i>E</i><span>'+esc(v.plate)+'</span></span>':'')+'</div>'
 +'<div class="shname"><span style="font-size:'+nameSize(v.brand)+'px">'+esc(String(v.brand).toUpperCase())+'</span><span style="font-size:'+nameSize(v.model)+'px">'+esc(String(v.model).toUpperCase())+'</span></div>'
 +'<div class="shveh'+(ph?' ph':'')+'" role="button" tabindex="0" aria-label="Abrir ficha de '+nm+'" '+a('viewVehicle',v.id)+'>'+art+'</div>'
 +(n>1?'<div class="shnav"><button class="arw" aria-label="Vehículo anterior" data-a="shPrev">'+AR.l+'</button><button class="arw" aria-label="Vehículo siguiente" data-a="shNext">'+AR.r+'</button></div>':'<div style="height:14px"></div>')
 +'<div class="shcard"><div class="row"><h2>Datos clave</h2><button class="pill" '+a('viewVehicle',v.id)+'>Ficha completa</button></div><div class="specs">'+specsFor(v).map(x=>'<div><span class="mu">'+x.l+'</span><b'+(x.v=='Sin datos'?' class="nd"':'')+'>'+esc(x.v)+'</b></div>').join('')+'</div></div></section>';
}
function fitNames(){document.querySelectorAll('.shname span').forEach(e=>{let z=parseFloat(e.style.fontSize)||0;while(z>24&&e.scrollWidth>e.clientWidth){z-=2;e.style.fontSize=z+'px'}})}
function shxLaunch(d){
 document.querySelectorAll('.shx-ghost').forEach(e=>e.remove());
 if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const src=document.querySelector('.shw .shveh');if(!src)return;
 const r=src.getBoundingClientRect(),g=src.cloneNode(true);
 g.className='shx-ghost '+(d>0?'shx-l':'shx-r');
 ['data-a','data-p','role','tabindex','aria-label'].forEach(n=>g.removeAttribute(n));g.setAttribute('aria-hidden','true');
 g.style.left=r.left+'px';g.style.top=r.top+'px';g.style.width=r.width+'px';g.style.height=r.height+'px';
 g.insertAdjacentHTML('beforeend','<i class="shx-ln shx-a"></i><i class="shx-ln shx-b"></i><i class="shx-ln shx-c"></i>');
 document.body.appendChild(g);
 g.addEventListener('animationend',e=>{if(e.target===g)g.remove()});setTimeout(()=>g.remove(),800);
}
function shAnimate(){shBlocks();const e=document.querySelector('.shw[data-t]');if(!e)return;const t=e.dataset.t,b=e.dataset.b;if(e.style.getPropertyValue('--t')==t)return;requestAnimationFrame(()=>requestAnimationFrame(()=>{e.style.setProperty('--t',t);e.style.setProperty('--b',b)}))}
let blkLast=null;
function blkWrap(sh,h,pk){
 const cur={'--k2':pk.bg[1],'--k3':pk.bg[2],'--k4':pk.bg[3],'--k5':pk.bg[4],'--i3':pk.ink[2],'--i4':pk.ink[3],'--i5':pk.ink[4]},from=blkLast||cur;blkLast=cur;
 return '<div class="blk-root" style="'+Object.keys(from).map(k=>k+':'+from[k]).join(';')+'" data-k="'+esc(JSON.stringify(cur))+'">'+sh+h+'</div>';
}
function shBlocks(){const k=document.querySelector('.blk-root[data-k]');if(!k)return;const cur=JSON.parse(k.dataset.k);if(k.style.getPropertyValue('--k2').trim().toLowerCase()==cur['--k2'].toLowerCase())return;requestAnimationFrame(()=>requestAnimationFrame(()=>Object.keys(cur).forEach(n=>k.style.setProperty(n,cur[n]))))}
function rI(){
 const y=today().slice(0,4),m=today().slice(0,7),sp=f=>eur(S.r.filter(r=>f(r.d)).reduce((s,r)=>s+(+r.c||0),0));
 const all=items().filter(i=>!gv||i.v===gv).sort((x,y)=>x.lv-y.lv||x.o-y.o),urgent=all.filter(i=>i.lv===0),soon=all.filter(i=>i.lv===1),it=all.filter(i=>i.lv<2);
 const homeRecords=S.r.filter(r=>!gv||r.v===gv),homeVehicles=gv?S.v.filter(v=>v.id===gv):S.v;
 const tAll=homeRecords.reduce((n,r)=>n+(+r.c||0),0),yAll=homeRecords.filter(r=>(r.d||'').startsWith(y)).reduce((n,r)=>n+(+r.c||0),0),kp2=Math.abs(tAll-yAll)<.005?'<span class="mu">Media al mes</span><b>'+eur(yAll/(new Date().getMonth()+1))+'</b>':'<span class="mu">Gasto acumulado</span><b>'+eur(tAll)+'</b>';
 const totalKm=homeVehicles.reduce((n,v)=>n+km(v),0),monthSpend=eur(homeRecords.filter(r=>(r.d||'').startsWith(m)).reduce((n,r)=>n+(+r.c||0),0)),yearSpend=eur(homeRecords.filter(r=>(r.d||'').startsWith(y)).reduce((n,r)=>n+(+r.c||0),0));
 const sh=rShowroom(),pk=blockColors(S.v.length?paintOf(S.v[selV]):'#6B7280');
 let h=vehicleFilterBar()+'<div class="blk blk-2"><section class="panel"><span class="lb">Gasto este mes</span><span class="big">'+monthSpend+'</span><div class="kp"><div><span class="lb">Este año</span><b>'+yearSpend+'</b></div><div><span class="lb">Vehículos</span><b>'+homeVehicles.length+'</b></div><div><span class="lb">Vencidos</span><b'+(urgent.length?' class="al"':'')+'>'+urgent.length+'</b></div><div><span class="lb">Próximos 60 días</span><b>'+soon.length+'</b></div></div></section>';
 h+='<div class="home-kpis"><div class="card"><span class="mu">Kilómetros de la flota</span><b>'+nf(totalKm)+' km</b></div><div class="card">'+kp2+'</div></div>';
 h+='</div><div class="blk blk-3"><h2 class="sec home-section">Accesos rápidos</h2><div class="home-actions"><button data-a="quickFuel">'+IC.fuel+' Añadir repostaje</button><button data-a="quickRepair">'+IC.edit+' Añadir reparación</button><button data-a="quickReminder">'+IC.cal+' Crear recordatorio</button><button data-a="quickDoc">'+IC.file+' Añadir documento</button></div>';
 h+='</div><div class="blk blk-4"><h2 class="sec home-section">Avisos que requieren atención</h2>';
 if(urgent.length)h+='<div class="list">'+urgent.slice(0,5).map(i=>'<div class="due v0" '+(i.kind==='m'?a('openReminder',i.id):'')+'><div><b>'+esc(i.t)+'</b><span class="mu">'+esc(vn(i.v))+'</span></div><span class="st8">Vencido<br>'+esc(i.x)+'</span></div>').join('')+'</div>';
 else h+='<div class="empty home-empty">No tienes avisos vencidos.</div>';
 h+='<h2 class="sec home-section">Próximos vencimientos</h2>';
 if(soon.length)h+='<div class="list">'+soon.slice(0,6).map(i=>'<div class="due" '+(i.kind==='m'?a('openReminder',i.id):'')+'><div><b>'+esc(i.t)+'</b><span class="mu">'+esc(vn(i.v))+'</span></div><span class="st8">Próximo<br>'+esc(i.x)+'</span></div>').join('')+'</div>';
 else h+='<div class="empty home-empty">No hay vencimientos en los próximos 60 días.</div>';
 h+='<div class="row" style="margin-top:9px"><span class="mu">Consulta todos tus avisos y fechas.</span><button class="g" data-a="go" data-p="[&quot;c&quot;]">Abrir agenda</button></div>';
 const recent=homeRecords.slice().sort((a,b)=>(b.d||'').localeCompare(a.d||'')).slice(0,4);
 h+='</div><div class="blk blk-5"><h2 class="sec home-section">Últimos movimientos</h2>';
 h+=recent.length?'<div class="list">'+recent.map(r=>'<div class="home-mini" '+a('openR',r.id)+' style="cursor:pointer"><div><b>'+esc(r.t)+' · '+esc(vn(r.v))+'</b><span class="mu">'+esc(fmt(r.d))+(r.k?' · '+nf(r.k)+' km':'')+'</span></div><b>'+eur(r.c)+'</b></div>').join('')+'</div>':'<div class="empty home-empty">Todavía no hay movimientos registrados.</div>';
 h+='<div class="row" style="margin-top:14px;flex-wrap:wrap"><button class="g" data-a="openB">Copia de seguridad</button></div></div>';
 return blkWrap(sh,h,pk);
}
function quickFuel(){if(!S.v.length)return toast('Primero añade un vehículo');openR('','',today());$('#rt').value='Repostaje';$('#lw').style.display='block'}
function quickRepair(){if(!S.v.length)return toast('Primero añade un vehículo');openR('','',today())}
function quickReminder(){if(!S.v.length)return toast('Primero añade un vehículo');openReminder('','',today())}
function quickDoc(){if(!S.v.length)return toast('Primero añade un vehículo');if(S.v.length===1)return openD(S.v[0].id,'');modal('<h2>¿A qué vehículo quieres adjuntar el documento?</h2><label>Vehículo</label><select id="qdocv">'+S.v.map(v=>'<option value="'+esc(v.id)+'">'+esc(v.brand+' '+v.model)+'</option>').join('')+'</select><div class="row" style="margin-top:14px"><button data-a="chooseDoc">Continuar</button><button class="g" data-a="closeM">Cancelar</button></div>')}
function chooseDoc(){const id=$('#qdocv')?.value;if(id){closeM();openD(id,'')}}

const TC={'Reparación':'#e5484d','Mantenimiento':'#2f7de1','ITV':'#f5a524','Seguro':'#8e4ec6','Factura':'#12a594','Repostaje':'#30a46c','Otro':'#7d8a99'},PAL=['#2f7de1','#e5484d','#f5a524','#30a46c','#8e4ec6','#12a594','#e5628f','#7d8a99'];
const tc=t=>TC[t]||'#7d8a99';
let selM=null;
const cmp=n=>n>=1000?(n/1000).toFixed(n>=10000?0:1).replace('.',',')+'k':String(Math.round(n));
function bars(a,col){const mx=Math.max(1,...a.map(x=>x.n));return a.map((x,i)=>'<div class="row"><span>'+(col?'<i class="sw" style="background:'+col(x,i)+'"></i>':'')+esc(x.l)+'</span><b>'+eur(x.n)+'</b></div><div class="bt"><div class="bar" style="width:'+Math.round(x.n/mx*100)+'%'+(col?';background:'+col(x,i):'')+'"></div></div>').join('')||'<p class="mu">Sin datos</p>'}
function lgd(ts){return '<div class="lg">'+ts.map(t=>'<span><i class="sw" style="background:'+tc(t)+'"></i>'+esc(t)+'</span>').join('')+'</div>'}
function stk(cols,sel,act,ts){
 const W=360,H=210,pl=36,pr=6,pt=10,pb=24,iw=W-pl-pr,ih=H-pt-pb;
 let mx=Math.max(0,...cols.map(c=>c.tot));
 if(!mx)return '<p class="mu" style="margin:0">Sin datos</p>';
 const mag=Math.pow(10,Math.floor(Math.log10(mx)));mx=[1,2,2.5,5,10].map(x=>x*mag).find(x=>x>=mx-1e-9);
 const step=iw/cols.length,bw=Math.min(40,step*.66);
 let s='<svg class="ch" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Gráfica de gastos por tipo">';
 for(let i=0;i<=4;i++){const y=pt+ih-ih*i/4;s+='<line x1="'+pl+'" x2="'+(W-pr)+'" y1="'+y+'" y2="'+y+'" stroke="var(--bd)" stroke-width="1"/><text x="'+(pl-5)+'" y="'+(y+3.5)+'" text-anchor="end" class="ax">'+cmp(mx*i/4)+'</text>'}
 cols.forEach((c,i)=>{
  const x0=pl+step*i,x=x0+(step-bw)/2;let y=pt+ih;const on=sel!=null&&sel==c.k;
  s+='<g data-a="'+act+'" data-p="'+esc(JSON.stringify([c.k]))+'" style="cursor:pointer" opacity="'+(sel==null||on?1:.5)+'"><rect x="'+x0+'" y="'+pt+'" width="'+step+'" height="'+(ih+pb)+'" fill="transparent"/>';
  ts.forEach(t=>{const v=c.p[t]||0;if(v<=0)return;const h=Math.max(1.5,ih*v/mx);y-=h;s+='<rect x="'+x+'" y="'+y+'" width="'+bw+'" height="'+h+'" fill="'+tc(t)+'" stroke="var(--cd)" stroke-width=".7"/>'});
  s+='<text x="'+(x0+step/2)+'" y="'+(H-8)+'" text-anchor="middle" class="ax'+(on?' on':'')+'">'+esc(c.l)+'</text></g>';
 });
 return s+'</svg>';
}
function donut(a,tot){
 let cum=0,s='<svg class="dn" viewBox="0 0 42 42" role="img" aria-label="Reparto por tipo"><circle cx="21" cy="21" r="15.9155" fill="none" stroke="var(--sf)" stroke-width="6"/>';
 a.forEach(x=>{const p=x.n/tot*100;s+='<circle cx="21" cy="21" r="15.9155" fill="none" stroke="'+x.c+'" stroke-width="6" stroke-dasharray="'+p+' '+(100-p)+'" stroke-dashoffset="'+(25-cum)+'"/>';cum+=p});
 return s+'<text x="21" y="22.5" text-anchor="middle" style="font:700 6px Barlow,sans-serif;fill:var(--tx);stroke:none">'+cmp(tot)+' €</text></svg>';
}
function isFuelRecord(r){return String(r.t||'').trim().toLocaleLowerCase('es-ES')==='repostaje'}
function fuelStats(v){
 const num=x=>{const n=Number(String(x??'').trim().replace(',','.'));return Number.isFinite(n)?n:0};
 const f=S.r.filter(r=>String(r.v)===String(v.id)&&isFuelRecord(r));
 const withLitres=f.filter(r=>num(r.l)>0);
 const litres=withLitres.reduce((n,r)=>n+num(r.l),0);
 const cost=f.reduce((n,r)=>n+num(r.c),0);
 const costWithLitres=withLitres.reduce((n,r)=>n+num(r.c),0);
 const byKm=withLitres.filter(r=>num(r.k)>0).sort((a,b)=>num(a.k)-num(b.k));
 let consumption=null;
 if(byKm.length>1){const distance=num(byKm[byKm.length-1].k)-num(byKm[0].k);const used=byKm.slice(1).reduce((n,r)=>n+num(r.l),0);if(distance>0&&used>0)consumption=used/distance*100;}
 return {count:f.length,litres,cost,price:litres>0?costWithLitres/litres:null,consumption,last:f.slice().sort((a,b)=>(b.d||'').localeCompare(a.d||''))[0]||null};
}
function vehicleFilterBar(){if(!S.v.length)return '';return '<div class="card vehicle-filter"><label for="globalVehicleFilter">Consultar vehículo</label><select id="globalVehicleFilter" data-ch="gvf"><option value="">Todos los vehículos</option>'+S.v.map(v=>'<option value="'+esc(v.id)+'"'+(gv===v.id?' selected':'')+'>'+esc(v.brand+' '+v.model)+'</option>').join('')+'</select><p class="mu" style="margin:6px 0 0">'+(gv?'Mostrando datos de '+esc(vn(gv)):'Mostrando datos de toda la flota')+'</p></div>'}
function gChips(){if(S.v.length<2)return '';
 const c=(id,t)=>'<button class="v4-chip'+(gv===id?' on':'')+'" '+a('gvf',id)+'>'+esc(t)+'</button>';
 return '<div class="v4-chips">'+c('','Todos')+S.v.map(v=>c(v.id,v.brand+' '+v.model)).join('')+'</div>'}
function rS(){
 if(gv&&!S.v.some(v=>v.id===gv))gv='';
 const vs=gv?S.v.filter(v=>v.id===gv):S.v,keep=r=>!gv||r.v===gv;
 const ys=[...new Set(S.r.map(r=>r.d.slice(0,4)).concat(yr))].sort().reverse();
 const l=S.r.filter(r=>r.d.slice(0,4)==yr&&keep(r)),sum=x=>x.reduce((s,r)=>s+(+r.c||0),0);
 const grp=f=>{const o={};l.forEach(r=>{const k=f(r);o[k]=(o[k]||0)+(+r.c||0)});return Object.keys(o).map(k=>({l:k,n:o[k]})).sort((x,y)=>y.n-x.n)};
 const TT=[...new Set(T.concat(S.r.map(r=>r.t)))];
 const ag=x=>{const o={};x.forEach(r=>{o[r.t]=(o[r.t]||0)+(+r.c||0)});return o};
 const col=(k,lb,rows)=>{const p=ag(rows);return {k,l:lb,p,tot:Object.values(p).reduce((s,n)=>s+n,0)}};
 const MN='Enero Febrero Marzo Abril Mayo Junio Julio Agosto Septiembre Octubre Noviembre Diciembre'.split(' ');
 const mc=MN.map((n,i)=>col(i,n.slice(0,3),l.filter(r=>+r.d.slice(5,7)==i+1)));
 const ac=[...ys].reverse().map(y=>col(y,y,S.r.filter(r=>r.d.slice(0,4)==y&&keep(r))));
 const used=TT.filter(t=>S.r.some(r=>keep(r)&&r.t==t&&+r.c>0));
 let sm=selM;
 if(sm==null){sm=today().slice(0,4)==yr?new Date().getMonth():mc.reduce((q,c,i)=>c.tot>0?i:q,-1);if(sm<0)sm=null}
 const dm=sm!=null?mc[sm]:null,dts=dm?TT.filter(t=>dm.p[t]>0):[];
 const detail=dm?'<div class="card"><div class="row"><b>'+MN[sm]+' '+yr+'</b><b>'+eur(dm.tot)+'</b></div>'+(dm.tot?'<div class="sb">'+dts.map(t=>'<i style="width:'+(dm.p[t]/dm.tot*100)+'%;background:'+tc(t)+'"></i>').join('')+'</div>'+dts.map(t=>'<div class="row" style="margin-top:6px"><span><i class="sw" style="background:'+tc(t)+'"></i>'+esc(t)+'</span><b>'+eur(dm.p[t])+'</b></div>').join(''):'<p class="mu" style="margin:6px 0 0">Sin gastos este mes</p>')+'</div>':'';
 const tp=grp(r=>r.t).map(x=>({...x,c:tc(x.l)})),tt=sum(l);
 const lt=l.filter(r=>+r.l>0).reduce((s,r)=>s+(+r.l),0),H=t=>'<h2 class="sec">'+esc(t)+'</h2>';
 return vehicleFilterBar()+'<select data-ch="yr" style="margin-bottom:12px">'+ys.map(y=>'<option'+(y==yr?' selected':'')+'>'+esc(y)+'</option>').join('')+'</select>'
   +(gv?'':H('Gasto por vehículo · '+yr)+'<div class="card">'+bars(S.v.map(v=>({l:v.brand+' '+v.model,n:S.r.filter(r=>r.v==v.id&&r.d.slice(0,4)==yr).reduce((a,r)=>a+(+r.c||0),0)})).sort((a,b)=>b.n-a.n),(x,i)=>PAL[i%PAL.length])+'</div>')
  +'<div class="st"><div class="card"><b>'+eur(tt)+'</b><span class="mu">Total '+yr+'</span></div><div class="card"><b>'+eur(tt/12)+'</b><span class="mu">Media al mes</span></div></div>'
 +(lt?'<p class="mu">'+nf(lt)+' litros repostados</p>':'')
 +H('Repostajes y gastos por vehículo · histórico')+(vs.length?vs.map(v=>{const f=fuelStats(v),otherTotal=S.r.filter(r=>String(r.v)===String(v.id)&&!isFuelRecord(r)).reduce((n,r)=>n+(+r.c||0),0),total=f.cost+otherTotal;return '<div class="card"><div class="row"><b>'+esc(v.brand+' '+v.model)+'</b><span class="mu">'+f.count+' repostajes</span></div><div class="figs"><div><span class="mu">Litros repostados</span><b>'+nf(f.litres)+' L</b></div><div><span class="mu">Gasto en repostajes</span><b>'+eur(f.cost)+'</b></div></div><div class="figs"><div><span class="mu">Otros gastos</span><b>'+eur(otherTotal)+'</b></div><div><span class="mu">Total de gastos</span><b>'+eur(total)+'</b></div></div></div>'}).join(''):'<div class="empty"><p>Añade un vehículo para ver el consumo individual.</p></div>')

 +'<div class="fuel-summary"><h2 class="sec" style="margin-top:8px">Gastos y combustible · histórico</h2>'+(vs.length?vs.map(v=>{const f=fuelStats(v),all=S.r.filter(r=>r.v==v.id&&+r.k>0).sort((a,b)=>(+a.k)-(+b.k)),distance=all.length>1?(+all[all.length-1].k)-(+all[0].k):0,other=S.r.filter(r=>r.v==v.id&&r.t!=='Repostaje'),otherTotal=other.reduce((n,r)=>n+(+r.c||0),0),total=f.cost+otherTotal;if(!total&&!f.count&&!distance)return '<div class="card v4-slim"><div class="row"><b>'+esc(v.brand+' '+v.model)+'</b><span class="mu">Sin gastos registrados</span></div></div>';return '<div class="card"><b>'+esc(v.brand+' '+v.model)+'</b><div class="figs"><div><span class="mu">Total de gastos</span><b>'+eur(total)+'</b></div><div><span class="mu">Otros gastos</span><b>'+eur(otherTotal)+'</b></div></div><div class="figs"><div><span class="mu">Combustible</span><b>'+eur(f.cost)+'</b></div><div><span class="mu">Coste combustible / 100 km</span><b>'+(distance>0&&f.cost>0?eur(f.cost/distance*100):'—')+'</b></div></div><div class="figs"><div><span class="mu">Consumo medio</span><b>'+(f.consumption===null?'—':f.consumption.toFixed(1).replace('.',',')+' L/100 km')+'</b></div><div><span class="mu">Precio medio combustible</span><b>'+(f.price===null?'—':eur(f.price)+'/L')+'</b></div></div><p class="mu" style="margin:4px 0 0">'+(distance>0?'Calculado sobre '+nf(distance)+' km.': 'Para calcular costes por km, registra al menos dos lecturas de kilometraje diferentes.')+(f.count?' '+f.count+' repostajes registrados.':' Aún no hay repostajes registrados.')+'</p></div>'}).join(''):'<div class="empty"><p>Añade un vehículo para ver sus datos de consumo y coste.</p></div>')


 +H('Gasto mensual '+yr)+'<div class="card">'+(used.length?lgd(used):'')+stk(mc,sm,'mon',TT)+'<p class="cap">Toca un mes para ver el detalle</p></div>'+detail
 +H('Gasto anual')+'<div class="card">'+stk(ac,yr,'yr',TT)+'<p class="cap">Toca un año para cambiar de año</p></div>'
 +H('Por tipo '+yr)+'<div class="card">'+(tt>0?'<div class="dw">'+donut(tp,tt)+'<div class="dl">'+tp.map(x=>'<div class="row"><span><i class="sw" style="background:'+x.c+'"></i>'+esc(x.l)+'<small>'+Math.round(x.n/tt*100)+'%</small></span><b>'+eur(x.n)+'</b></div>').join('')+'</div></div>':'<p class="mu" style="margin:0">Sin datos</p>')+'</div>'

;
}
function openK(id,vid){
 if(!S.v.length)return toast('Primero añade un vehículo');
 const k=S.k.find(x=>x.id==id)||{v:vid||S.v[0].id,t:'',e:'',l:''};
 modal('<h2>'+(id?'Editar':'Nuevo')+' aviso por km</h2>'
 +'<label>Vehículo</label><select id="kv">'+S.v.map(v=>'<option value="'+esc(v.id)+'"'+(k.v==v.id?' selected':'')+'>'+esc(v.brand+' '+v.model)+'</option>').join('')+'</select>'
 +'<label>Qué (ej. Cambio de aceite)</label><input id="kt" value="'+esc(k.t)+'">'
 +'<label>Cada cuántos km</label><input id="ke" type="number" inputmode="numeric" value="'+esc(k.e)+'">'
 +'<label>Hecho por última vez a los km (vacío = km actuales)</label><input id="kl" type="number" inputmode="numeric" value="'+esc(k.l)+'">'
 +'<div class="row" style="margin-top:16px;flex-wrap:wrap"><button '+a('saveK',id||'')+'>Guardar</button>'+(id?'<button class="g" '+a('kdone',id)+'>Hecho ahora</button><button class="d" '+a('delK',id)+'>Borrar</button>':'')+'<button class="g" data-a="closeM">Cancelar</button></div>');
}
async function saveK(id){
 const o={id:id||uid(),v:$('#kv').value,t:$('#kt').value.trim(),e:$('#ke').value,l:$('#kl').value};
 if(!o.t||!(+o.e>0))return toast('Pon el nombre y cada cuántos km');
 if(o.l==='')o.l=String(km(V(o.v)));
 const i=S.k.findIndex(x=>x.id==id);i>=0?S.k[i]=o:S.k.push(o);if(!await save())return;closeM();render();
}
async function kdone(id){const k=S.k.find(x=>x.id==id);if(k){k.l=String(km(V(k.v)));if(!await save())return}closeM();render()}
async function delK(id){if(!sure('k'+id))return;S.k=S.k.filter(k=>k.id!=id);if(!await save())return;closeM();render()}
function printVehicle(id){
 const v=V(id);if(!v)return toast('No se encuentra el vehículo');
 const records=S.r.filter(r=>r.v==id&&r.t!=='Repostaje').sort((a,b)=>(b.d||'').localeCompare(a.d||''));
 const escH=x=>String(x==null?'':x).replace(/[&<>\"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;',"'":'&#39;'}[c]));
 const fields=[['Tipo',v.type==='moto'?'Moto':'Coche'],['Matrícula',v.plate],['Año',v.year],['Cilindrada',v.cc? v.cc+' cc':''],['Combustible',v.fuel],['Potencia',v.power?v.power+' CV':''],['Motor / versión',v.engine],['Color',v.color],['VIN',v.vin],['Fecha de compra',v.purchaseDate],['Precio de compra',v.purchasePrice?eur(v.purchasePrice):''],['Kilometraje',nf(km(v))+' km']];
 const rows=fields.filter(x=>x[1]).map(x=>'<tr><th>'+escH(x[0])+'</th><td>'+escH(x[1])+'</td></tr>').join('');
 const recs=records.slice(0,20).map(r=>'<tr><td>'+escH(r.d||'')+'</td><td>'+escH(r.t||'')+'</td><td>'+escH(r.x||r.desc||'')+'</td><td>'+escH(r.k?nf(r.k)+' km':'')+'</td><td>'+escH(r.c?eur(r.c):'')+'</td></tr>').join('');
 const img=v.photo?'<img class="photo" src="'+safeImage(v.photo)+'">':'';
 const html='<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Ficha '+escH(v.brand+' '+v.model)+'</title><style>body{font:15px Arial,sans-serif;color:#222;margin:28px;line-height:1.45}h1{margin-bottom:4px}h2{margin-top:26px;border-bottom:1px solid #bbb;padding-bottom:6px}.muted{color:#666}.photo{max-width:100%;max-height:230px;object-fit:contain;margin:12px 0}table{width:100%;border-collapse:collapse;margin-top:12px}th,td{text-align:left;padding:8px;border-bottom:1px solid #ddd}th{width:34%;background:#f5f5f5}.actions{position:sticky;top:0;background:#fff;padding:10px 0;border-bottom:1px solid #ddd}button{padding:11px 16px;border:0;border-radius:8px;background:#1769aa;color:#fff;font-size:15px}@media print{body{margin:0}.actions{display:none}tr{break-inside:avoid}}</style></head><body><div class="actions"><button onclick="window.print()">Imprimir / Guardar como PDF</button> <span class="muted">En el menú de impresión, elige «Guardar como PDF».</span></div><h1>'+escH(v.brand+' '+v.model)+'</h1><div class="muted">Ficha de vehículo · Mi Garaje</div>'+img+'<h2>Datos del vehículo</h2><table>'+rows+'</table>'+(v.notes?'<h2>Notas</h2><p>'+escH(v.notes)+'</p>':'')+'<h2>Historial reciente</h2>'+(recs?'<table><thead><tr><th>Fecha</th><th>Tipo</th><th>Detalle</th><th>Km</th><th>Coste</th></tr></thead><tbody>'+recs+'</tbody></table>':'<p class="muted">Sin registros.</p>')+'<p class="muted">Generado el '+new Date().toLocaleDateString('es-ES')+'</p></body></html>';
 try{
  const blob=new Blob([html],{type:'text/html;charset=utf-8'}),url=URL.createObjectURL(blob),link=document.createElement('a');
  link.href=url;link.download=('Ficha_'+(v.brand+'_'+v.model).replace(/[^a-z0-9_-]+/gi,'_')+'.html');link.style.display='none';document.body.appendChild(link);link.click();link.remove();
  setTimeout(()=>URL.revokeObjectURL(url),60000);
  toast('Ficha preparada. Ábrela y pulsa «Imprimir / Guardar como PDF».');
 }catch(err){
  toast('No se pudo preparar la ficha para descargar. No se han modificado tus datos.');
 }
}
const ACT={recoveryAction,backInApp,setTheme,openSettings,enableNotifications,toggleNotifications,toggleKmAlerts,leadDays:setLeadDays,createLocalBackup,selectLocalBackup,deleteLocalBackup,diagnoseFiles,gvf:id=>{gv=id;fv=id;selM=null;try{localStorage.setItem('mi-garaje-vehicle-filter',id)}catch(e){}render()},vhist:id=>{closeM();gv=id;fv=id;try{localStorage.setItem('mi-garaje-vehicle-filter',id)}catch(e){}go('h')},shNext:()=>{shxLaunch(1);selV=(selV+1)%S.v.length;shDir=1;render()},shPrev:()=>{shxLaunch(-1);selV=(selV-1+S.v.length)%S.v.length;shDir=-1;render()},pickPaint:h=>{const i=$('#vpaint');if(i)i.value=h},exportB,viewVehicle,printVehicle,openImport,commitImport,removeVehiclePhoto,openD,saveD,delD,quickFuel,quickRepair,quickReminder,quickDoc,chooseDoc,openK,saveK,kdone,delK,openReminder,saveReminder,completeReminder,deleteReminder,q:v=>{fq=v;$("#hl").innerHTML=hL()},ftype:v=>{ft=v;render()},yr:v=>{yr=v;selM=null;render()},mon:v=>{selM=+v;render()},rtype:()=>{$("#lw").style.display=$("#rt").value=="Repostaje"?"block":"none"},go,openB,openV,openR,saveV,delV,saveR,delR,impB,closeM,fillBrands,fillModels,
 filt:v=>{gv=v;fv=v;try{localStorage.setItem('mi-garaje-vehicle-filter',v)}catch(e){}render()},hist:id=>{gv=id;fv=id;try{localStorage.setItem('mi-garaje-vehicle-filter',id)}catch(e){}go('h')},
 prev:()=>{cm=new Date(cm.getFullYear(),cm.getMonth()-1,1);render()},
 next:()=>{cm=new Date(cm.getFullYear(),cm.getMonth()+1,1);render()},
 pick:s=>{sel=s;render()}};
document.addEventListener('change',async e=>{if(dataRecoveryBlocked){toast('Protección de datos activa: las operaciones están bloqueadas.');return}if(e.target&&e.target.id==='ifile'&&e.target.files&&e.target.files[0])readImportFile(e.target.files[0]);if(e.target&&e.target.id==='vphotoFile'&&e.target.files&&e.target.files[0])loadVehiclePhoto(e.target.files[0]);if(e.target&&e.target.id==='bfile'&&e.target.files&&e.target.files[0]){try{if(e.target.files[0].size>BACKUP_LIMITS.jsonChars){backupImportText='';throw new Error('La copia supera el tamaño máximo admitido')}backupImportText=await e.target.files[0].text();backupConfirmReady=false;const o=JSON.parse(backupImportText);if(!validBackup(o,backupImportText.length))throw new Error('Formato JSON no válido o supera los límites de seguridad');const p=$('#backupPreview'),b=document.querySelector('[data-a="impB"]');if(p)p.innerHTML=backupPreview(o);if(b){b.disabled=false;b.textContent='Revisar copia'}toast('Copia JSON antigua cargada')}catch(err){backupImportText='';if($('#backupPreview'))$('#backupPreview').textContent='El archivo seleccionado no es una copia válida.';const b=document.querySelector('[data-a="impB"]');if(b)b.disabled=true;toast('La copia no tiene el formato esperado')}}if(e.target&&(e.target.id==='benc'||e.target.id==='bkey')&&e.target.files&&e.target.files[0]){const selected=e.target.files[0];e.target.value='';await handleProtectedBackupFile(selected)}});

document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#md').firstElementChild){closeM();return}if(e.key==='Tab'&&$('#md [role=dialog]')){const d=$('#md [role=dialog]'),items=[...d.querySelectorAll('button,a,input,select,textarea,[tabindex]:not([tabindex="-1"])')].filter(x=>!x.disabled);if(items.length){const first=items[0],last=items[items.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}}});
document.addEventListener('click',e=>{
 if(dataRecoveryBlocked){const safeAction=e.target.closest('[data-a="go"],[data-a="backInApp"],[data-a="recoveryAction"]');if(!safeAction){e.preventDefault();toast('Protección de datos activa: no se permiten modificaciones.');return}}
 const start=e.target.closest('[data-order-start]');if(start){const target=start.dataset.orderStart,targetView=target==='home'?'i':target==='vehicles'?'v':'s';activeOrderGroup=target;blockOrderMode=true;go(targetView);if(view===targetView)render();return}
 const finish=e.target.closest('[data-order-finish]');if(finish){finishBlockOrganization();return}
 const reset=e.target.closest('[data-order-reset]');if(reset){restoreOriginalBlockOrder();return}
 const up=e.target.closest('[data-order-up]'),down=e.target.closest('[data-order-down]');if(up||down){moveOrderItem(e.target.closest('.order-item'),up?-1:1);return}
 if(e.target.classList&&e.target.classList.contains('md')){closeM();return}
 const el=e.target.closest('[data-a]');if(!el)return;
 let p=[];try{p=JSON.parse(el.dataset.p||'[]')}catch(x){}
 const f=ACT[el.dataset.a];if(f)f(...p);
});
['change','input'].forEach(t=>document.addEventListener(t,e=>{
 if(dataRecoveryBlocked){e.preventDefault();return}
 const n=e.target.dataset&&e.target.dataset[t=='change'?'ch':'in'];
 if(n&&ACT[n])ACT[n](e.target.value);
}));
document.addEventListener('touchstart',e=>{tx=e.target.closest&&e.target.closest('.shw')?e.touches[0].clientX:null},{passive:true});
document.addEventListener('touchend',e=>{if(tx==null)return;const dx=e.changedTouches[0].clientX-tx;tx=null;if(Math.abs(dx)>50&&S.v.length>1)ACT[dx<0?'shNext':'shPrev']()});
document.addEventListener('load',e=>{const i=e.target;if(!i||i.tagName!='IMG'||!i.closest||!i.closest('.shveh.ph'))return;try{const c=document.createElement('canvas'),n=c.width=c.height=32,x=c.getContext('2d');x.drawImage(i,0,0,n,n);if([[0,0],[n-1,0],[0,n-1],[n-1,n-1],[n>>1,0],[0,n>>1]].every(q=>x.getImageData(q[0],q[1],1,1).data[3]>=250))i.classList.add('solid')}catch(err){}},true);
function animateOrderMove(container,move){
 const items=[...container.querySelectorAll(':scope > .order-item')],before=new Map(items.map(item=>[item,item.getBoundingClientRect().top]));
 move();
 items.forEach(item=>{
  const delta=before.get(item)-item.getBoundingClientRect().top;
  if(!delta)return;
  item.style.transition='none';item.style.transform='translateY('+delta+'px)';
 });
 container.offsetHeight;
 items.forEach(item=>{
  if(!item.style.transform)return;
  item.style.transition='transform 190ms cubic-bezier(.2,.75,.25,1)';
  item.style.transform='';
  item.addEventListener('transitionend',function done(ev){if(ev.propertyName==='transform'){item.style.transition='';item.removeEventListener('transitionend',done)}});
 });
}
function updateOrderDrag(drag){
 const x=drag.latestX-drag.offsetX,y=drag.latestY-drag.offsetY;
 drag.item.style.transform='translate3d('+x+'px,'+y+'px,0)';
 const stack=document.elementsFromPoint?document.elementsFromPoint(drag.latestX,drag.latestY):[document.elementFromPoint(drag.latestX,drag.latestY)];
 const target=stack.map(el=>el&&el.closest?el.closest('.order-item'):null).find(node=>node&&node!==drag.item&&node!==drag.placeholder&&node.parentElement===drag.container&&!node.classList.contains('order-fixed'));
 if(!target)return;
 const r=target.getBoundingClientRect(),before=drag.latestY<r.top+r.height/2?target:target.nextElementSibling;
 if(before===drag.placeholder||before===drag.placeholder.nextElementSibling)return;
 drag.container.insertBefore(drag.placeholder,before);
}
document.addEventListener('pointerdown',e=>{
 if(dataRecoveryBlocked)return;
 const grip=e.target.closest('.order-grip');if(!grip||!blockOrderMode||e.button!==0&&e.pointerType==='mouse')return;
 const item=grip.closest('.order-item');if(!item||item.classList.contains('order-fixed'))return;
 const rect=item.getBoundingClientRect(),container=item.parentElement,placeholder=document.createElement('div'),computed=getComputedStyle(item),customProps=[];
 placeholder.className='order-placeholder';placeholder.style.height=rect.height+'px';placeholder.style.margin=computed.margin;
 for(let i=0;i<computed.length;i++){const name=computed[i];if(name.startsWith('--')){item.style.setProperty(name,computed.getPropertyValue(name));customProps.push(name)}}
 const group=view==='i'?'home':view==='v'?'vehicles':'expenses';
 orderPointer={item,container,placeholder,group,pointerId:e.pointerId,offsetX:e.clientX-rect.left,offsetY:e.clientY-rect.top,latestX:e.clientX,latestY:e.clientY,raf:0,customProps};
 container.insertBefore(placeholder,item);document.body.appendChild(item);
 Object.assign(item.style,{position:'fixed',left:'0px',top:'0px',width:rect.width+'px',height:'auto',margin:'0',zIndex:'100000',pointerEvents:'none',transform:'translate3d('+Math.round(e.clientX-orderPointer.offsetX)+'px,'+Math.round(e.clientY-orderPointer.offsetY)+'px,0)',transition:'none',boxSizing:'border-box'});
 item.classList.add('order-dragging');
 try{grip.setPointerCapture(e.pointerId)}catch(err){}
 e.preventDefault();
});
document.addEventListener('pointermove',e=>{
 const drag=orderPointer;if(!drag||e.pointerId!==drag.pointerId)return;
 drag.latestX=e.clientX;drag.latestY=e.clientY;
 if(!drag.raf)drag.raf=requestAnimationFrame(()=>{drag.raf=0;if(orderPointer===drag)updateOrderDrag(drag)});
});
function finishOrderDrag(e){
 const drag=orderPointer;if(!drag||e&&e.pointerId!==drag.pointerId)return;
 if(drag.raf){cancelAnimationFrame(drag.raf);drag.raf=0;updateOrderDrag(drag)}
 const {item,container,placeholder,group,customProps}=drag;
 container.insertBefore(item,placeholder);placeholder.remove();
 item.classList.remove('order-dragging');
 ['position','left','top','width','height','margin','zIndex','pointerEvents','transform','transition','boxSizing'].forEach(k=>item.style[k]='');
 customProps.forEach(name=>item.style.removeProperty(name));
 orderPointer=null;if(!dataRecoveryBlocked)saveBlockOrder(group,container);refreshOrderControls(container);
}
document.addEventListener('pointerup',finishOrderDrag);
document.addEventListener('pointercancel',finishOrderDrag);
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fitNames);
(async function initializeAppWithRecoveryGate(){
 try{await verifyRecoveryLockAtStartup()}
 catch(recoveryCheckError){
  dataRecoveryBlocked=true;
  dataRecoveryReason='No se pudo verificar el registro independiente de recuperación. La aplicación permanecerá protegida.';
 }
 if(history.replaceState){const initialState=history.state&&typeof history.state==='object'?history.state:{};history.replaceState({...initialState,garageView:view,garageApp:true},'',location.href)}
 window.addEventListener('popstate',e=>{handlingPop=true;const modalWasOpen=!!$('#md').firstElementChild;if(modalWasOpen)clearModal();const next=e.state&&e.state.garageView;if(validViews.includes(next)){if(next!==view&&appViewStack.length)appViewStack.pop();view=next}else{view=appViewStack.pop()||'i'}render();handlingPop=false});
 applyTheme(appSettings.theme);
 render();
 if(window.matchMedia){const themeMedia=window.matchMedia('(prefers-color-scheme: dark)');if(themeMedia.addEventListener)themeMedia.addEventListener('change',()=>{if(appSettings.theme==='system')applyTheme('system')});}
 checkLocalNotifications();
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')checkLocalNotifications()});
 window.addEventListener('focus',checkLocalNotifications);
})();
// PWA: comprobación activa de actualizaciones con aplicación bajo confirmación del usuario.
(function setupPwaUpdates(){
 if(!('serviceWorker' in navigator) || !(location.protocol==='https:' || location.hostname==='localhost' || location.hostname==='127.0.0.1'))return;
 let registration=null,updateNotice=null,reloadOnControllerChange=!!navigator.serviceWorker.controller,userRequestedUpdate=false,reloading=false;
 function showUpdateNotice(){
  if(updateNotice||!document.body)return;
  updateNotice=document.createElement('div');
  updateNotice.setAttribute('role','status');
  updateNotice.style.cssText='position:fixed;z-index:20000;left:12px;right:12px;bottom:calc(86px + env(safe-area-inset-bottom));max-width:520px;margin:0 auto;padding:14px;background:var(--cd,#fff);color:var(--tx,#17211b);border:1px solid var(--bd,#cbd5ce);border-radius:16px;box-shadow:0 8px 30px rgba(0,0,0,.22);display:flex;align-items:center;gap:12px;flex-wrap:wrap';
  const message=document.createElement('span');message.textContent='Hay una nueva versión de Mi Garaje disponible.';message.style.cssText='flex:1 1 190px;font-size:14px;font-weight:600';
  const button=document.createElement('button');button.type='button';button.className='g';button.textContent='Actualizar ahora';button.style.cssText='color:#fff;background:#18794e;min-height:42px;padding:8px 14px;border:0;border-radius:10px;font-weight:700';
  button.addEventListener('click',()=>{
   button.disabled=true;button.textContent='Actualizando…';
   if(registration&&registration.waiting){userRequestedUpdate=true;registration.waiting.postMessage({type:'SKIP_WAITING'});}
   else{button.disabled=false;button.textContent='Reintentar';checkForUpdate()}
  });
  updateNotice.append(message,button);document.body.appendChild(updateNotice);
 }
 function inspectRegistration(reg){
  registration=reg;
  if(reg.waiting&&navigator.serviceWorker.controller)showUpdateNotice();
  reg.addEventListener('updatefound',()=>{
   const installing=reg.installing;if(!installing)return;
   installing.addEventListener('statechange',()=>{
    if(installing.state==='installed'&&navigator.serviceWorker.controller)showUpdateNotice();
   });
  });
 }
 async function checkForUpdate(){
  if(!registration||!navigator.onLine)return;
  try{await registration.update()}catch(e){}
 }
 navigator.serviceWorker.addEventListener('controllerchange',()=>{
  if(!reloadOnControllerChange||!userRequestedUpdate||reloading)return;
  reloading=true;
  window.location.reload();
 });
 async function start(){
  try{
   registration=await navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'});
   inspectRegistration(registration);
   checkForUpdate();
  }catch(e){/* La app continúa operativa aunque el registro no esté disponible. */}
 }
 if(document.readyState==='complete')start();else window.addEventListener('load',start,{once:true});
 window.addEventListener('focus',checkForUpdate);
 window.addEventListener('online',checkForUpdate);
 window.addEventListener('pageshow',checkForUpdate);
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')checkForUpdate()});
 window.setInterval(checkForUpdate,5*60*1000);
})();
