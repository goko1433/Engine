/* ==========================================================================
   ENGINE EVOLUTION - PROFESSIONAL ENGINE DEVELOPMENT & DRIVING SIMULATOR
   Modüler Mimari:
   1. EngineDatabase (56+ Gerçek Otomobil Motoru + Genişletilebilir Yapı)
   2. UpgradeCatalog (25 Kategori x 10 Seviye = 250 Parça + Stage 1/2/3)
   3. PhysicsEngine (Aerodinamik, Vites Oranları, Tork Eğrisi, Hararet & Hasar)
   4. SoundSynthesizer (Web Audio API Çok Katmanlı Gerçek Zamanlı Motor Sesi)
   5. Engine3DRenderer (İnteraktif 3D İzometrik/Perspektif Canvas Motor Modeli)
   6. DynoLab (Maha Dyno Eğrileri & Telemetri Ölçümleri)
   7. GameController & Persistence (LocalStorage, Çevrimdışı Kazanç, Görevler, Admin 1905)
   ========================================================================== */

(() => {
  "use strict";

  const STORAGE_KEY = "engine_evolution_save_v1";
  const ADMIN_PASS = "1905";

  /* ------------------------------------------------------------------------
     1. GERÇEK OTOMOBİL MOTORLARI VERİTABANI (56 GERÇEK MOTOR)
     ------------------------------------------------------------------------ */
  const ENGINES_DB = [
    // AUDI
    { id: "audi_15_tfsi", brand: "Audi", name: "A3 1.5 TFSI", year: 2020, code: "EA211 evo", cyl: 4, layout: "I4", fuel: "petrol", asp: "Turbo", baseHp: 150, baseTq: 250, redline: 6500, idle: 800, peakHpRpm: 5500, peakTqRpm: 2500, boost: 0.85, weight: 1320, cd: 0.29, area: 2.18, limitHp: 265, thermal: 1.0, price: 0, secret: false },
    { id: "audi_20_tfsi", brand: "Audi", name: "A4 2.0 TFSI", year: 2021, code: "EA888 Gen3", cyl: 4, layout: "I4", fuel: "petrol", asp: "Turbo", baseHp: 190, baseTq: 320, redline: 6800, idle: 820, peakHpRpm: 5800, peakTqRpm: 2800, boost: 1.05, weight: 1460, cd: 0.28, area: 2.22, limitHp: 390, thermal: 1.05, price: 22000, secret: false },
    { id: "audi_s3_20", brand: "Audi", name: "S3 2.0 TFSI Quattro", year: 2022, code: "EA888 Gen4", cyl: 4, layout: "I4", fuel: "petrol", asp: "Turbo", baseHp: 310, baseTq: 400, redline: 7000, idle: 850, peakHpRpm: 6200, peakTqRpm: 3200, boost: 1.35, weight: 1500, cd: 0.30, area: 2.20, limitHp: 520, thermal: 1.15, price: 58000, secret: false },
    { id: "audi_rs3_25", brand: "Audi", name: "RS3 2.5 TFSI", year: 2023, code: "DAZA / DNWA", cyl: 5, layout: "I5", fuel: "petrol", asp: "Turbo", baseHp: 400, baseTq: 500, redline: 7200, idle: 900, peakHpRpm: 6500, peakTqRpm: 3500, boost: 1.45, weight: 1570, cd: 0.31, area: 2.22, limitHp: 780, thermal: 1.25, price: 115000, secret: false },
    { id: "audi_rs6_40", brand: "Audi", name: "RS6 Avant 4.0 V8 TFSI", year: 2023, code: "EA825", cyl: 8, layout: "V8", fuel: "petrol", asp: "TwinTurbo", baseHp: 600, baseTq: 800, redline: 7000, idle: 780, peakHpRpm: 6200, peakTqRpm: 3000, boost: 1.40, weight: 2075, cd: 0.32, area: 2.45, limitHp: 1050, thermal: 1.35, price: 290000, secret: false },
    { id: "audi_r8_v10", brand: "Audi", name: "R8 V10 Performance", year: 2022, code: "5.2 FSI V10", cyl: 10, layout: "V10", fuel: "petrol", asp: "NA", baseHp: 620, baseTq: 580, redline: 8700, idle: 950, peakHpRpm: 8000, peakTqRpm: 6500, boost: 0.0, weight: 1595, cd: 0.31, area: 2.02, limitHp: 1100, thermal: 1.30, price: 360000, secret: false },

    // BMW
    { id: "bmw_b48", brand: "BMW", name: "320i 2.0 TwinPower", year: 2021, code: "B48B20", cyl: 4, layout: "I4", fuel: "petrol", asp: "Turbo", baseHp: 184, baseTq: 300, redline: 6800, idle: 800, peakHpRpm: 5600, peakTqRpm: 2600, boost: 0.95, weight: 1470, cd: 0.27, area: 2.20, limitHp: 360, thermal: 1.05, price: 24000, secret: false },
    { id: "bmw_b58", brand: "BMW", name: "M340i 3.0 Inline-6", year: 2022, code: "B58B30", cyl: 6, layout: "I6", fuel: "petrol", asp: "Turbo", baseHp: 374, baseTq: 500, redline: 7200, idle: 820, peakHpRpm: 6100, peakTqRpm: 3100, boost: 1.25, weight: 1670, cd: 0.28, area: 2.24, limitHp: 750, thermal: 1.18, price: 98000, secret: false },
    { id: "bmw_s58", brand: "BMW", name: "M3 Competition 3.0", year: 2023, code: "S58B30T0", cyl: 6, layout: "I6", fuel: "petrol", asp: "TwinTurbo", baseHp: 510, baseTq: 650, redline: 7400, idle: 880, peakHpRpm: 6400, peakTqRpm: 3400, boost: 1.55, weight: 1730, cd: 0.31, area: 2.28, limitHp: 960, thermal: 1.28, price: 210000, secret: false },
    { id: "bmw_s63", brand: "BMW", name: "M5 CS 4.4 V8", year: 2022, code: "S63B44T4", cyl: 8, layout: "V8", fuel: "petrol", asp: "TwinTurbo", baseHp: 635, baseTq: 750, redline: 7200, idle: 800, peakHpRpm: 6200, peakTqRpm: 3100, boost: 1.50, weight: 1825, cd: 0.30, area: 2.34, limitHp: 1080, thermal: 1.38, price: 320000, secret: false },

    // MERCEDES-AMG
    { id: "mb_m139", brand: "Mercedes", name: "AMG A45 S 2.0", year: 2022, code: "M139", cyl: 4, layout: "I4", fuel: "petrol", asp: "Turbo", baseHp: 421, baseTq: 500, redline: 7200, idle: 900, peakHpRpm: 6750, peakTqRpm: 5000, boost: 2.10, weight: 1550, cd: 0.31, area: 2.21, limitHp: 620, thermal: 1.32, price: 130000, secret: false },
    { id: "mb_m177", brand: "Mercedes", name: "AMG C63 S 4.0 V8", year: 2021, code: "M177 DE40", cyl: 8, layout: "V8", fuel: "petrol", asp: "TwinTurbo", baseHp: 510, baseTq: 700, redline: 7000, idle: 780, peakHpRpm: 6000, peakTqRpm: 2900, boost: 1.35, weight: 1755, cd: 0.29, area: 2.26, limitHp: 950, thermal: 1.30, price: 215000, secret: false },
    { id: "mb_m178", brand: "Mercedes", name: "AMG GT Black Series", year: 2021, code: "M178 LS2", cyl: 8, layout: "V8", fuel: "petrol", asp: "TwinTurbo", baseHp: 730, baseTq: 800, redline: 7500, idle: 920, peakHpRpm: 6800, peakTqRpm: 3800, boost: 1.70, weight: 1540, cd: 0.32, area: 2.08, limitHp: 1150, thermal: 1.40, price: 440000, secret: false },

    // VOLKSWAGEN
    { id: "vw_15_etsi", brand: "Volkswagen", name: "Golf 8 1.5 eTSI", year: 2023, code: "EA211 evo2", cyl: 4, layout: "I4", fuel: "petrol", asp: "Turbo", baseHp: 150, baseTq: 250, redline: 6500, idle: 800, peakHpRpm: 5500, peakTqRpm: 2400, boost: 0.85, weight: 1340, cd: 0.28, area: 2.19, limitHp: 260, thermal: 1.0, price: 12000, secret: false },
    { id: "vw_gti", brand: "Volkswagen", name: "Golf 8 GTI 2.0 TSI", year: 2022, code: "EA888 evo4", cyl: 4, layout: "I4", fuel: "petrol", asp: "Turbo", baseHp: 245, baseTq: 370, redline: 6800, idle: 840, peakHpRpm: 5900, peakTqRpm: 2900, boost: 1.20, weight: 1440, cd: 0.29, area: 2.20, limitHp: 460, thermal: 1.10, price: 42000, secret: false },
    { id: "vw_golfr", brand: "Volkswagen", name: "Golf 8 R 2.0 TSI", year: 2023, code: "EA888 LK3", cyl: 4, layout: "I4", fuel: "petrol", asp: "Turbo", baseHp: 320, baseTq: 420, redline: 7000, idle: 860, peakHpRpm: 6200, peakTqRpm: 3200, boost: 1.40, weight: 1510, cd: 0.30, area: 2.21, limitHp: 530, thermal: 1.15, price: 64000, secret: false },

    // FORD
    { id: "ford_16_tdci", brand: "Ford", name: "Focus 1.6 TDCi Dizel", year: 2016, code: "DV6FC", cyl: 4, layout: "I4", fuel: "diesel", asp: "Turbo", baseHp: 95, baseTq: 230, redline: 4800, idle: 750, peakHpRpm: 3800, peakTqRpm: 1900, boost: 1.10, weight: 1290, cd: 0.29, area: 2.21, limitHp: 195, thermal: 0.85, price: 8500, secret: false },
    { id: "ford_23_eco", brand: "Ford", name: "Focus RS 2.3 EcoBoost", year: 2018, code: "2.3L EcoBoost", cyl: 4, layout: "I4", fuel: "petrol", asp: "Turbo", baseHp: 350, baseTq: 470, redline: 6800, idle: 860, peakHpRpm: 6000, peakTqRpm: 3200, boost: 1.55, weight: 1545, cd: 0.32, area: 2.24, limitHp: 540, thermal: 1.25, price: 76000, secret: false },
    { id: "ford_coyote", brand: "Ford", name: "Mustang GT 5.0 V8", year: 2022, code: "Coyote Gen3", cyl: 8, layout: "V8", fuel: "petrol", asp: "NA", baseHp: 450, baseTq: 529, redline: 7500, idle: 760, peakHpRpm: 7000, peakTqRpm: 4600, boost: 0.0, weight: 1720, cd: 0.33, area: 2.30, limitHp: 920, thermal: 1.22, price: 138000, secret: false },
    { id: "ford_gt500", brand: "Ford", name: "Shelby GT500 5.2 V8", year: 2022, code: "Predator SC", cyl: 8, layout: "V8", fuel: "petrol", asp: "TwinTurbo", baseHp: 760, baseTq: 847, redline: 7500, idle: 820, peakHpRpm: 7300, peakTqRpm: 4500, boost: 0.85, weight: 1890, cd: 0.35, area: 2.35, limitHp: 1250, thermal: 1.42, price: 460000, secret: false },

    // RENAULT
    { id: "ren_15_dci", brand: "Renault", name: "Megane 1.5 Blue dCi", year: 2020, code: "K9K", cyl: 4, layout: "I4", fuel: "diesel", asp: "Turbo", baseHp: 115, baseTq: 260, redline: 4800, idle: 760, peakHpRpm: 3900, peakTqRpm: 1950, boost: 1.20, weight: 1310, cd: 0.29, area: 2.20, limitHp: 215, thermal: 0.86, price: 9500, secret: false },
    { id: "ren_rs300", brand: "Renault", name: "Megane RS Trophy 1.8", year: 2021, code: "M5Pt", cyl: 4, layout: "I4", fuel: "petrol", asp: "Turbo", baseHp: 300, baseTq: 420, redline: 6800, idle: 860, peakHpRpm: 6000, peakTqRpm: 3200, boost: 1.50, weight: 1420, cd: 0.31, area: 2.21, limitHp: 450, thermal: 1.18, price: 54000, secret: false },

    // PEUGEOT & CITROEN
    { id: "peu_15_hdi", brand: "Peugeot", name: "308 1.5 BlueHDi", year: 2021, code: "DV5RC", cyl: 4, layout: "I4", fuel: "diesel", asp: "Turbo", baseHp: 130, baseTq: 300, redline: 4900, idle: 760, peakHpRpm: 3950, peakTqRpm: 2000, boost: 1.25, weight: 1330, cd: 0.28, area: 2.19, limitHp: 225, thermal: 0.88, price: 11000, secret: false },
    { id: "peu_308_gti", brand: "Peugeot", name: "308 GTi 1.6 THP", year: 2019, code: "EP6FDTR", cyl: 4, layout: "I4", fuel: "petrol", asp: "Turbo", baseHp: 270, baseTq: 330, redline: 6800, idle: 850, peakHpRpm: 6000, peakTqRpm: 2800, boost: 1.50, weight: 1280, cd: 0.30, area: 2.18, limitHp: 410, thermal: 1.16, price: 44000, secret: false },
    { id: "cit_12_pt", brand: "Citroen", name: "C4 1.2 PureTech", year: 2022, code: "EB2ADTS", cyl: 3, layout: "I3", fuel: "petrol", asp: "Turbo", baseHp: 130, baseTq: 230, redline: 6400, idle: 820, peakHpRpm: 5500, peakTqRpm: 2200, boost: 1.10, weight: 1260, cd: 0.29, area: 2.22, limitHp: 210, thermal: 0.98, price: 10500, secret: false },
    { id: "cit_ds3r", brand: "Citroen", name: "DS3 Racing 1.6 THP", year: 2015, code: "EP6CDTS", cyl: 4, layout: "I4", fuel: "petrol", asp: "Turbo", baseHp: 207, baseTq: 275, redline: 6600, idle: 840, peakHpRpm: 5800, peakTqRpm: 2600, boost: 1.25, weight: 1165, cd: 0.31, area: 2.12, limitHp: 340, thermal: 1.08, price: 26000, secret: false },

    // HONDA
    { id: "honda_f20c", brand: "Honda", name: "S2000 2.0 VTEC", year: 2005, code: "F20C", cyl: 4, layout: "I4", fuel: "petrol", asp: "NA", baseHp: 240, baseTq: 208, redline: 9000, idle: 900, peakHpRpm: 8300, peakTqRpm: 7500, boost: 0.0, weight: 1260, cd: 0.33, area: 1.98, limitHp: 560, thermal: 1.08, price: 46000, secret: false },
    { id: "honda_k20c1", brand: "Honda", name: "Civic Type R FL5 2.0", year: 2023, code: "K20C1", cyl: 4, layout: "I4", fuel: "petrol", asp: "Turbo", baseHp: 329, baseTq: 420, redline: 7200, idle: 860, peakHpRpm: 6500, peakTqRpm: 3500, boost: 1.45, weight: 1430, cd: 0.31, area: 2.20, limitHp: 620, thermal: 1.15, price: 72000, secret: false },
    { id: "honda_nsx", brand: "Honda", name: "NSX 3.5 V6 Twin-Turbo", year: 2021, code: "JNC1", cyl: 6, layout: "V6", fuel: "petrol", asp: "TwinTurbo", baseHp: 581, baseTq: 645, redline: 7500, idle: 850, peakHpRpm: 6900, peakTqRpm: 3800, boost: 1.15, weight: 1725, cd: 0.30, area: 2.04, limitHp: 940, thermal: 1.28, price: 280000, secret: false },

    // TOYOTA
    { id: "toy_g16e", brand: "Toyota", name: "GR Yaris 1.6 Turbo", year: 2023, code: "G16E-GTS", cyl: 3, layout: "I3", fuel: "petrol", asp: "Turbo", baseHp: 261, baseTq: 360, redline: 7200, idle: 880, peakHpRpm: 6500, peakTqRpm: 3600, boost: 1.50, weight: 1280, cd: 0.32, area: 2.10, limitHp: 510, thermal: 1.16, price: 52000, secret: false },
    { id: "toy_2jz", brand: "Toyota", name: "Supra MK4 3.0 Twin-Turbo", year: 1998, code: "2JZ-GTE", cyl: 6, layout: "I6", fuel: "petrol", asp: "TwinTurbo", baseHp: 280, baseTq: 431, redline: 7200, idle: 820, peakHpRpm: 5800, peakTqRpm: 3600, boost: 0.90, weight: 1560, cd: 0.31, area: 2.06, limitHp: 950, thermal: 1.12, price: 88000, secret: false },
    { id: "toy_supra_b58", brand: "Toyota", name: "GR Supra 3.0 Turbo", year: 2022, code: "B58H", cyl: 6, layout: "I6", fuel: "petrol", asp: "Turbo", baseHp: 340, baseTq: 500, redline: 7200, idle: 820, peakHpRpm: 6000, peakTqRpm: 3000, boost: 1.20, weight: 1520, cd: 0.29, area: 2.05, limitHp: 740, thermal: 1.18, price: 94000, secret: false },

    // NISSAN
    { id: "nis_rb26", brand: "Nissan", name: "Skyline GT-R R34 2.6", year: 2001, code: "RB26DETT", cyl: 6, layout: "I6", fuel: "petrol", asp: "TwinTurbo", baseHp: 280, baseTq: 392, redline: 8000, idle: 880, peakHpRpm: 6800, peakTqRpm: 4400, boost: 0.95, weight: 1560, cd: 0.34, area: 2.14, limitHp: 850, thermal: 1.20, price: 92000, secret: false },
    { id: "nis_vr38", brand: "Nissan", name: "GT-R R35 Nismo 3.8 V6", year: 2023, code: "VR38DETT", cyl: 6, layout: "V6", fuel: "petrol", asp: "TwinTurbo", baseHp: 600, baseTq: 652, redline: 7200, idle: 850, peakHpRpm: 6800, peakTqRpm: 4200, boost: 1.55, weight: 1720, cd: 0.27, area: 2.16, limitHp: 1200, thermal: 1.32, price: 310000, secret: false },

    // PORSCHE
    { id: "por_gt4", brand: "Porsche", name: "718 Cayman GT4 4.0", year: 2022, code: "MA2.75 Flat-6", cyl: 6, layout: "Flat6", fuel: "petrol", asp: "NA", baseHp: 420, baseTq: 420, redline: 8000, idle: 850, peakHpRpm: 7600, peakTqRpm: 5500, boost: 0.0, weight: 1420, cd: 0.31, area: 2.00, limitHp: 680, thermal: 1.15, price: 145000, secret: false },
    { id: "por_911_tts", brand: "Porsche", name: "911 Turbo S 3.8 Flat-6", year: 2023, code: "9A2 Evo", cyl: 6, layout: "Flat6", fuel: "petrol", asp: "TwinTurbo", baseHp: 650, baseTq: 800, redline: 7400, idle: 850, peakHpRpm: 6750, peakTqRpm: 3500, boost: 1.55, weight: 1640, cd: 0.31, area: 2.06, limitHp: 1120, thermal: 1.30, price: 380000, secret: false },
    { id: "por_gt3rs", brand: "Porsche", name: "911 GT3 RS 4.0 Flat-6", year: 2023, code: "M97/80", cyl: 6, layout: "Flat6", fuel: "petrol", asp: "NA", baseHp: 525, baseTq: 465, redline: 9000, idle: 920, peakHpRpm: 8500, peakTqRpm: 6300, boost: 0.0, weight: 1450, cd: 0.35, area: 2.08, limitHp: 750, thermal: 1.24, price: 295000, secret: false },

    // FERRARI, LAMBORGHINI, MCLAREN
    { id: "fer_488", brand: "Ferrari", name: "488 Pista 3.9 V8", year: 2020, code: "F154CD", cyl: 8, layout: "V8", fuel: "petrol", asp: "TwinTurbo", baseHp: 720, baseTq: 770, redline: 8000, idle: 900, peakHpRpm: 8000, peakTqRpm: 3500, boost: 1.45, weight: 1385, cd: 0.32, area: 1.98, limitHp: 1100, thermal: 1.35, price: 470000, secret: false },
    { id: "fer_812", brand: "Ferrari", name: "812 Superfast 6.5 V12", year: 2022, code: "F140GA", cyl: 12, layout: "V12", fuel: "petrol", asp: "NA", baseHp: 800, baseTq: 718, redline: 8900, idle: 950, peakHpRpm: 8500, peakTqRpm: 7000, boost: 0.0, weight: 1630, cd: 0.32, area: 2.05, limitHp: 1180, thermal: 1.38, price: 560000, secret: false },
    { id: "lam_sto", brand: "Lamborghini", name: "Huracán STO 5.2 V10", year: 2022, code: "CEH V10", cyl: 10, layout: "V10", fuel: "petrol", asp: "NA", baseHp: 640, baseTq: 565, redline: 8700, idle: 950, peakHpRpm: 8000, peakTqRpm: 6500, boost: 0.0, weight: 1439, cd: 0.34, area: 2.01, limitHp: 1150, thermal: 1.32, price: 390000, secret: false },
    { id: "lam_svj", brand: "Lamborghini", name: "Aventador SVJ 6.5 V12", year: 2021, code: "L539 V12", cyl: 12, layout: "V12", fuel: "petrol", asp: "NA", baseHp: 770, baseTq: 720, redline: 8700, idle: 950, peakHpRpm: 8500, peakTqRpm: 6750, boost: 0.0, weight: 1575, cd: 0.34, area: 2.06, limitHp: 1200, thermal: 1.38, price: 540000, secret: false },
    { id: "mcl_720s", brand: "McLaren", name: "720S 4.0 V8 Twin-Turbo", year: 2022, code: "M840T", cyl: 8, layout: "V8", fuel: "petrol", asp: "TwinTurbo", baseHp: 720, baseTq: 770, redline: 8200, idle: 900, peakHpRpm: 7500, peakTqRpm: 5500, boost: 1.40, weight: 1419, cd: 0.30, area: 1.97, limitHp: 1120, thermal: 1.34, price: 455000, secret: false },

    // VOLVO, OPEL, FIAT
    { id: "vol_t6", brand: "Volvo", name: "S60 T6 2.0 Twincharged", year: 2021, code: "B4204T29", cyl: 4, layout: "I4", fuel: "petrol", asp: "Twincharged", baseHp: 310, baseTq: 400, redline: 6600, idle: 800, peakHpRpm: 5700, peakTqRpm: 2800, boost: 1.30, weight: 1680, cd: 0.28, area: 2.24, limitHp: 460, thermal: 1.15, price: 56000, secret: false },
    { id: "opel_cdti", brand: "Opel", name: "Astra 1.6 CDTI Dizel", year: 2019, code: "B16DTH", cyl: 4, layout: "I4", fuel: "diesel", asp: "Turbo", baseHp: 136, baseTq: 320, redline: 4800, idle: 760, peakHpRpm: 3800, peakTqRpm: 2000, boost: 1.25, weight: 1350, cd: 0.28, area: 2.19, limitHp: 230, thermal: 0.88, price: 11500, secret: false },
    { id: "opel_opc", brand: "Opel", name: "Insignia OPC 2.8 V6 Turbo", year: 2017, code: "A28NER", cyl: 6, layout: "V6", fuel: "petrol", asp: "Turbo", baseHp: 325, baseTq: 435, redline: 6500, idle: 820, peakHpRpm: 5500, peakTqRpm: 3000, boost: 1.05, weight: 1810, cd: 0.29, area: 2.28, limitHp: 490, thermal: 1.22, price: 48000, secret: false },
    { id: "fiat_abarth", brand: "Fiat", name: "500 Abarth 695 1.4 T-Jet", year: 2022, code: "312A3000", cyl: 4, layout: "I4", fuel: "petrol", asp: "Turbo", baseHp: 180, baseTq: 250, redline: 6500, idle: 850, peakHpRpm: 5500, peakTqRpm: 3000, boost: 1.35, weight: 1065, cd: 0.34, area: 2.02, limitHp: 320, thermal: 1.14, price: 23000, secret: false },

    // HYUNDAI & KIA
    { id: "hyu_i30n", brand: "Hyundai", name: "i30 N Performance 2.0", year: 2022, code: "Theta II T-GDi", cyl: 4, layout: "I4", fuel: "petrol", asp: "Turbo", baseHp: 280, baseTq: 392, redline: 6800, idle: 850, peakHpRpm: 5800, peakTqRpm: 3000, boost: 1.35, weight: 1455, cd: 0.31, area: 2.22, limitHp: 450, thermal: 1.15, price: 47000, secret: false },
    { id: "kia_stinger", brand: "Kia", name: "Stinger GT 3.3 V6 Twin-Turbo", year: 2022, code: "Lambda II 3.3T", cyl: 6, layout: "V6", fuel: "petrol", asp: "TwinTurbo", baseHp: 370, baseTq: 510, redline: 6800, idle: 800, peakHpRpm: 6000, peakTqRpm: 3200, boost: 1.15, weight: 1830, cd: 0.30, area: 2.28, limitHp: 640, thermal: 1.22, price: 84000, secret: false },

    // CHEVROLET, DODGE, SUBARU, MITSUBISHI
    { id: "chev_zl1", brand: "Chevrolet", name: "Camaro ZL1 6.2 V8", year: 2022, code: "LT4 V8", cyl: 8, layout: "V8", fuel: "petrol", asp: "TwinTurbo", baseHp: 650, baseTq: 881, redline: 6600, idle: 750, peakHpRpm: 6400, peakTqRpm: 3600, boost: 0.70, weight: 1760, cd: 0.34, area: 2.26, limitHp: 1100, thermal: 1.35, price: 275000, secret: false },
    { id: "chev_z06", brand: "Chevrolet", name: "Corvette Z06 5.5 V8 FPC", year: 2023, code: "LT6 V8", cyl: 8, layout: "V8", fuel: "petrol", asp: "NA", baseHp: 670, baseTq: 623, redline: 8600, idle: 900, peakHpRpm: 8400, peakTqRpm: 6300, boost: 0.0, weight: 1560, cd: 0.32, area: 2.04, limitHp: 960, thermal: 1.30, price: 335000, secret: false },
    { id: "dodge_hellcat", brand: "Dodge", name: "Challenger SRT Hellcat 6.2", year: 2022, code: "HEMI V8 SC", cyl: 8, layout: "V8", fuel: "petrol", asp: "TwinTurbo", baseHp: 717, baseTq: 889, redline: 6500, idle: 760, peakHpRpm: 6000, peakTqRpm: 4000, boost: 0.80, weight: 1990, cd: 0.36, area: 2.42, limitHp: 1200, thermal: 1.42, price: 315000, secret: false },
    { id: "dodge_viper", brand: "Dodge", name: "Viper ACR 8.4 V10", year: 2017, code: "8.4L V10", cyl: 10, layout: "V10", fuel: "petrol", asp: "NA", baseHp: 645, baseTq: 813, redline: 6500, idle: 780, peakHpRpm: 6200, peakTqRpm: 5000, boost: 0.0, weight: 1530, cd: 0.36, area: 2.08, limitHp: 1150, thermal: 1.36, price: 345000, secret: false },
    { id: "sub_ej257", brand: "Subaru", name: "WRX STI 2.5 Boxer Turbo", year: 2021, code: "EJ257", cyl: 4, layout: "Boxer4", fuel: "petrol", asp: "Turbo", baseHp: 310, baseTq: 407, redline: 7000, idle: 850, peakHpRpm: 6000, peakTqRpm: 3600, boost: 1.15, weight: 1540, cd: 0.33, area: 2.22, limitHp: 520, thermal: 1.24, price: 59000, secret: false },
    { id: "mit_4g63", brand: "Mitsubishi", name: "Lancer Evo IX 2.0 MIVEC", year: 2006, code: "4G63T", cyl: 4, layout: "I4", fuel: "petrol", asp: "Turbo", baseHp: 280, baseTq: 392, redline: 7500, idle: 880, peakHpRpm: 6500, peakTqRpm: 3500, boost: 1.35, weight: 1410, cd: 0.33, area: 2.18, limitHp: 780, thermal: 1.20, price: 66000, secret: false },

    // GİZLİ / EFSANEVİ HİPER MOTORLAR (PRESTİJ İLE AÇILIR)
    { id: "secret_w16", brand: "Bugatti", name: "Chiron 8.0 W16 Quad-Turbo", year: 2023, code: "W16.4", cyl: 16, layout: "W16", fuel: "petrol", asp: "QuadTurbo", baseHp: 1500, baseTq: 1600, redline: 7000, idle: 850, peakHpRpm: 6700, peakTqRpm: 3500, boost: 1.85, weight: 1995, cd: 0.35, area: 2.08, limitHp: 2400, thermal: 1.55, price: 1500000, secret: true },
    { id: "secret_jesko", brand: "Koenigsegg", name: "Jesko 5.0 V8 Twin-Turbo", year: 2023, code: "5.0L FPC V8", cyl: 8, layout: "V8", fuel: "petrol", asp: "TwinTurbo", baseHp: 1600, baseTq: 1500, redline: 8500, idle: 920, peakHpRpm: 7800, peakTqRpm: 5100, boost: 2.20, weight: 1420, cd: 0.28, area: 1.92, limitHp: 2500, thermal: 1.50, price: 1850000, secret: true }
  ];

  /* ------------------------------------------------------------------------
     2. MOTOR GELİŞTİRME KATALOĞU (25 KATEGORİ x 10 SEVİYE = 250 SEVİYE)
     ------------------------------------------------------------------------ */
  const UPGRADE_CATEGORIES = [
    { id: "piston", name: "Forged Piston Seti", group: "internals", baseCost: 1400, hpPct: 0.022, tqPct: 0.020, limitBonus: 45, tempDelta: 0.01, durBonus: 0.04, visual: "internals" },
    { id: "conrod", name: "H-Beam Biyel Kolu", group: "internals", baseCost: 1300, hpPct: 0.018, tqPct: 0.022, limitBonus: 50, tempDelta: 0.00, durBonus: 0.05, visual: "internals" },
    { id: "crankshaft", name: "Billet Çelik Krank", group: "internals", baseCost: 1800, hpPct: 0.025, tqPct: 0.025, limitBonus: 55, tempDelta: -0.01, durBonus: 0.05, visual: "internals" },
    { id: "cyl_head", name: "CNC Portlu Silindir Kapağı", group: "internals", baseCost: 1600, hpPct: 0.032, tqPct: 0.024, limitBonus: 20, tempDelta: 0.01, durBonus: 0.01, visual: "head" },
    { id: "valves", name: "Titanyum Supap & Yay", group: "internals", baseCost: 1100, hpPct: 0.020, tqPct: 0.015, limitBonus: 25, tempDelta: 0.00, durBonus: 0.03, visual: "head" },
    { id: "camshaft", name: "Yüksek Dereceli Eksantrik", group: "internals", baseCost: 1500, hpPct: 0.035, tqPct: 0.022, limitBonus: 15, tempDelta: 0.02, durBonus: 0.00, visual: "head" },

    { id: "turbo", name: "Büyük Ball-Bearing Turbo", group: "induction", baseCost: 2200, hpPct: 0.055, tqPct: 0.050, boostAdd: 0.14, limitBonus: 10, tempDelta: 0.04, durBonus: -0.02, visual: "turbo" },
    { id: "twin_turbo", name: "Twin-Turbo Dönüşüm Kiti", group: "induction", baseCost: 3400, hpPct: 0.068, tqPct: 0.062, boostAdd: 0.18, limitBonus: 15, tempDelta: 0.05, durBonus: -0.02, visual: "twinturbo" },
    { id: "hybrid_turbo", name: "Billet Hybrid Turbo", group: "induction", baseCost: 2800, hpPct: 0.060, tqPct: 0.055, boostAdd: 0.16, limitBonus: 12, tempDelta: 0.03, durBonus: -0.01, visual: "turbo" },
    { id: "intercooler", name: "Front-Mount Intercooler", group: "induction", baseCost: 1250, hpPct: 0.026, tqPct: 0.030, limitBonus: 18, tempDelta: -0.06, durBonus: 0.02, visual: "intercooler" },
    { id: "air_filter", name: "Karbon Soğuk Hava Filtresi", group: "induction", baseCost: 650, hpPct: 0.015, tqPct: 0.014, limitBonus: 5, tempDelta: -0.02, durBonus: 0.01, visual: "intake" },
    { id: "intake_man", name: "Billet Emme Manifoldu", group: "induction", baseCost: 1450, hpPct: 0.028, tqPct: 0.026, limitBonus: 12, tempDelta: -0.01, durBonus: 0.01, visual: "intake" },

    { id: "injectors", name: "Yüksek Debili Enjektör (1300cc)", group: "fuel_exhaust", baseCost: 1150, hpPct: 0.024, tqPct: 0.022, limitBonus: 20, tempDelta: -0.01, durBonus: 0.02, visual: "fuel" },
    { id: "fuel_pump", name: "Çiftli Yüksek Basınç Pompası", group: "fuel_exhaust", baseCost: 950, hpPct: 0.018, tqPct: 0.018, limitBonus: 15, tempDelta: 0.00, durBonus: 0.02, visual: "fuel" },
    { id: "fuel_rail", name: "CNC Alüminyum Yakıt Rayı", group: "fuel_exhaust", baseCost: 750, hpPct: 0.012, tqPct: 0.014, limitBonus: 10, tempDelta: 0.00, durBonus: 0.02, visual: "fuel" },
    { id: "downpipe", name: "3.5\" Paslanmaz Downpipe", group: "fuel_exhaust", baseCost: 900, hpPct: 0.026, tqPct: 0.028, boostAdd: 0.05, limitBonus: 8, tempDelta: -0.03, durBonus: 0.01, visual: "exhaust" },
    { id: "exhaust", name: "Titanyum Valfli Egzoz Sistemi", group: "fuel_exhaust", baseCost: 1700, hpPct: 0.030, tqPct: 0.025, limitBonus: 10, tempDelta: -0.03, durBonus: 0.01, visual: "exhaust" },

    { id: "radiator", name: "Yarış Tipi Alüminyum Radyatör", group: "cooling_ecu", baseCost: 1050, hpPct: 0.008, tqPct: 0.008, limitBonus: 22, tempDelta: -0.09, durBonus: 0.04, visual: "cooling" },
    { id: "oil_cooler", name: "Termostatlı Yağ Soğutucu", group: "cooling_ecu", baseCost: 950, hpPct: 0.006, tqPct: 0.006, limitBonus: 20, tempDelta: -0.08, durBonus: 0.04, visual: "cooling" },
    { id: "ecu", name: "Standalone Yarış ECU Beyni", group: "cooling_ecu", baseCost: 2100, hpPct: 0.042, tqPct: 0.040, boostAdd: 0.08, limitBonus: 25, tempDelta: 0.01, durBonus: 0.02, visual: "ecu" },
    { id: "tcu", name: "TCU Şanzıman Yazılımı", group: "cooling_ecu", baseCost: 1200, hpPct: 0.010, tqPct: 0.015, shiftBonus: 0.06, limitBonus: 10, tempDelta: 0.00, durBonus: 0.02, visual: "ecu" },

    { id: "gearbox", name: "Güçlendirilmiş Sıralı Şanzıman", group: "drivetrain", baseCost: 2400, hpPct: 0.012, tqPct: 0.018, topSpeedMult: 0.028, limitBonus: 30, tempDelta: 0.00, durBonus: 0.04, visual: "drivetrain" },
    { id: "clutch", name: "Çift Plakalı Karbon Debriyaj", group: "drivetrain", baseCost: 1350, hpPct: 0.010, tqPct: 0.020, gripBonus: 0.04, limitBonus: 25, tempDelta: 0.00, durBonus: 0.03, visual: "drivetrain" },
    { id: "differential", name: "Kilitli Diferansiyel (LSD)", group: "drivetrain", baseCost: 1650, hpPct: 0.008, tqPct: 0.015, gripBonus: 0.06, limitBonus: 15, tempDelta: 0.00, durBonus: 0.02, visual: "drivetrain" },
    { id: "awd", name: "Performans AWD 4x4 Sistemi", group: "drivetrain", baseCost: 3200, hpPct: 0.005, tqPct: 0.012, gripBonus: 0.11, limitBonus: 20, tempDelta: 0.01, durBonus: 0.02, visual: "drivetrain" }
  ];

  const STAGE_DEFS = [
    {
      level: 1,
      name: "STAGE 1 ECU YAZILIMI",
      desc: "Orijinal donanım üzerinde ateşleme, yakıt ve turbo basınç haritası optimizasyonu.",
      costMult: 1.0,
      baseCost: 2500,
      hpBonus: 0.18,
      tqBonus: 0.22,
      boostAdd: 0.25,
      reqText: "Ön koşul yok (Stok donanım uyumlu)"
    },
    {
      level: 2,
      name: "STAGE 2 DONANIM + YAZILIM",
      desc: "Downpipe, Intercooler ve Hava Filtresi destekli agresif performans haritası.",
      costMult: 2.4,
      baseCost: 6500,
      hpBonus: 0.34,
      tqBonus: 0.40,
      boostAdd: 0.55,
      reqText: "Gereksinim: Hava Filtresi Sv.2, Downpipe Sv.2, Intercooler Sv.2"
    },
    {
      level: 3,
      name: "STAGE 3 BIG TURBO & FORGED",
      desc: "Büyük turbo, güçlendirilmiş motor içi parçalar ve yüksek basınç yarış yazılımı.",
      costMult: 5.5,
      baseCost: 16500,
      hpBonus: 0.58,
      tqBonus: 0.65,
      boostAdd: 1.05,
      reqText: "Gereksinim: Piston Sv.3, Turbo/Twin Sv.3, Enjektör Sv.3, ECU Sv.2"
    }
  ];

  const ACHIEVEMENTS_DB = [
    { id: "first_km", title: "İlk Kilometre", desc: "Toplam 10 km sürüş yap.", check: (s) => s.odometer >= 10 },
    { id: "hp_300", title: "300 HP Kulübü", desc: "Motor gücünü 300 HP üzerine çıkar.", check: (_, calc) => calc.hp >= 300 },
    { id: "hp_600", title: "Süper Spor Seviyesi", desc: "600 HP ve üzeri güç üret.", check: (_, calc) => calc.hp >= 600 },
    { id: "hp_1000", title: "1000+ HP Canavarı", desc: "1000 HP sınırını aş!", check: (_, calc) => calc.hp >= 1000 },
    { id: "hp_1500", title: "Hiper Mühendislik", desc: "1500 HP gücüne ulaş.", check: (_, calc) => calc.hp >= 1500 },
    { id: "speed_300", title: "300 km/h Barajı", desc: "Sürüşte 300 km/h hıza ulaş.", check: (s) => s.maxSpeedRecord >= 300 },
    { id: "speed_360", title: "Asfalt Uçağı", desc: "Sürüşte 360 km/h hızı gör.", check: (s) => s.maxSpeedRecord >= 360 },
    { id: "collector_5", title: "Garaj Koleksiyoneri", desc: "En az 5 farklı motora sahip ol.", check: (s) => s.ownedEngines.length >= 5 },
    { id: "stage3_master", title: "Stage 3 Ustası", desc: "Bir motora Stage 3 yazılımı yükle.", check: (_, __, eq) => eq.stage >= 3 },
    { id: "prestige_1", title: "Başmühendis", desc: "İlk Prestij seviyeni kazan.", check: (s) => s.prestige >= 1 }
  ];

  /* ------------------------------------------------------------------------
     3. OYUN DURUMU VE KAYIT YÖNETİMİ
     ------------------------------------------------------------------------ */
  function createDefaultEngineState(engineId) {
    const upgrades = {};
    UPGRADE_CATEGORIES.forEach((c) => { upgrades[c.id] = 0; });
    return {
      engineId,
      stage: 0,
      upgrades,
      health: 100,
      prevDyno: null
    };
  }

  const defaultState = {
    money: 15000,
    odometer: 0,
    fuel: 100,
    prestige: 0,
    activeEngineId: "audi_15_tfsi",
    ownedEngines: ["audi_15_tfsi"],
    engineConfigs: {
      audi_15_tfsi: createDefaultEngineState("audi_15_tfsi")
    },
    maxSpeedRecord: 0,
    bestZeroHundred: null,
    achievements: [],
    missions: [
      { id: "m_drive_5", title: "5 km Test Sürüşü Yap", type: "km", target: 5, progress: 0, reward: 3500, claimed: false },
      { id: "m_upg_3", title: "3 Parça Geliştirmesi Satın Al", type: "upgrade", target: 3, progress: 0, reward: 5000, claimed: false },
      { id: "m_speed_220", title: "220 km/h Hıza Ulaş", type: "speed", target: 220, progress: 0, reward: 6000, claimed: false },
      { id: "m_dyno_1", title: "Dinamometre Ölçümü Yap", type: "dyno", target: 1, progress: 0, reward: 4000, claimed: false }
    ],
    lastSaveTime: Date.now()
  };

  const byId = id => document.getElementById(id);
  let resetting = false;
  let state = loadState();

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(defaultState);
      const parsed = JSON.parse(raw);
      const merged = Object.assign(structuredClone(defaultState), parsed);
      if (!merged.engineConfigs[merged.activeEngineId]) {
        merged.engineConfigs[merged.activeEngineId] = createDefaultEngineState(merged.activeEngineId);
      }
      UPGRADE_CATEGORIES.forEach((c) => {
        if (typeof merged.engineConfigs[merged.activeEngineId].upgrades[c.id] !== "number") {
          merged.engineConfigs[merged.activeEngineId].upgrades[c.id] = 0;
        }
      });
      return merged;
    } catch (e) {
      return structuredClone(defaultState);
    }
  }

  function saveState() {
    if (resetting) return;
    try {
      state.lastSaveTime = Date.now();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Depolama doluysa sessizce geç
    }
  }

  function getActiveEngineMeta() {
    return ENGINES_DB.find((e) => e.id === state.activeEngineId) || ENGINES_DB[0];
  }

  function getActiveConfig() {
    if (!state.engineConfigs[state.activeEngineId]) {
      state.engineConfigs[state.activeEngineId] = createDefaultEngineState(state.activeEngineId);
    }
    return state.engineConfigs[state.activeEngineId];
  }

  /* ------------------------------------------------------------------------
     4. MOTOR PERFORMANS & FİZİK HESAPLAMA MOTORU
     ------------------------------------------------------------------------ */
  function computeEngineSpecs(engineMeta = getActiveEngineMeta(), config = getActiveConfig()) {
    let hpMult = 1 + state.prestige * 0.05;
    let tqMult = 1 + state.prestige * 0.05;
    let boostBar = engineMeta.boost;
    let safeLimitHp = engineMeta.limitHp * (1 + state.prestige * 0.08);
    let thermalFactor = engineMeta.thermal;
    let durabilityFactor = 1.0;
    let gripFactor = 0.72;
    let topSpeedGearMult = 1.0;
    let shiftTime = 0.24;

    UPGRADE_CATEGORIES.forEach((cat) => {
      const lvl = config.upgrades[cat.id] || 0;
      if (lvl > 0) {
        hpMult += cat.hpPct * lvl;
        tqMult += cat.tqPct * lvl;
        if (cat.boostAdd) boostBar += cat.boostAdd * lvl;
        if (cat.limitBonus) safeLimitHp += cat.limitBonus * lvl;
        if (cat.tempDelta) thermalFactor += cat.tempDelta * lvl;
        if (cat.durBonus) durabilityFactor += cat.durBonus * lvl;
        if (cat.gripBonus) gripFactor += cat.gripBonus * lvl;
        if (cat.topSpeedMult) topSpeedGearMult += cat.topSpeedMult * lvl;
        if (cat.shiftBonus) shiftTime = Math.max(0.05, shiftTime - cat.shiftBonus * (lvl / 10));
      }
    });

    if (config.stage > 0) {
      const st = STAGE_DEFS[config.stage - 1];
      hpMult += st.hpBonus;
      tqMult += st.tqBonus;
      boostBar += st.boostAdd;
    }

    // Motor sağlığı %50 altındaysa güç kaybı
    const healthPenalty = config.health < 50 ? 0.75 + (config.health / 50) * 0.25 : 1.0;

    const peakHp = Math.round(engineMeta.baseHp * hpMult * healthPenalty);
    const peakTq = Math.round(engineMeta.baseTq * tqMult * healthPenalty);
    const redline = engineMeta.redline + (config.upgrades.valves || 0) * 80 + (config.upgrades.camshaft || 0) * 70;
    const peakHpRpm = Math.min(redline - 250, engineMeta.peakHpRpm + (config.upgrades.camshaft || 0) * 60);

    // Aerodinamik sürükleme ve güç dengesinden gerçekçi maksimum hız hesabı:
    // P_wheel = 0.5 * rho * Cd * A * v^3 + Crr * m * g * v
    const drivetrainEff = (config.upgrades.awd || 0) > 0 ? 0.85 : 0.88;
    const wheelWatts = peakHp * 745.7 * drivetrainEff;
    const rho = 1.225;
    const cda = engineMeta.cd * engineMeta.area;
    const rollingForce = 0.013 * engineMeta.weight * 9.81;

    // Newton-Raphson ile terminal hız çözümü (m/s)
    let v = 60;
    for (let i = 0; i < 18; i++) {
      const f = 0.5 * rho * cda * Math.pow(v, 3) + rollingForce * v - wheelWatts;
      const df = 1.5 * rho * cda * Math.pow(v, 2) + rollingForce;
      v -= f / df;
    }
    const aeroTopKmh = v * 3.6;
    const tr=transmission(engineMeta,config);
    const gearLimitedKmh=redline/60*2*Math.PI*tr.radius/(tr.finalDrive*tr.ratios[tr.ratios.length-1])*3.6;
    const topSpeedKmh = Math.round(Math.min(aeroTopKmh, gearLimitedKmh));

    // Gerçekçi 0-100 km/h hesabı
    const powerToWeight = peakHp / (engineMeta.weight / 1000); // HP/ton
    const effectiveTraction = Math.min(1.45, gripFactor);
    const rawZeroHundred = (920 / Math.pow(powerToWeight, 0.92)) / Math.pow(effectiveTraction, 0.42) + shiftTime * 1.5;
    const zeroToHundred = Math.max(1.85, Number(rawZeroHundred.toFixed(2)));

    return {
      hp: peakHp,
      torque: peakTq,
      boost: Number(boostBar.toFixed(2)),
      redline,
      idleRpm: engineMeta.idle,
      peakHpRpm,
      peakTqRpm: engineMeta.peakTqRpm,
      safeLimitHp: Math.round(safeLimitHp),
      thermalFactor: Math.max(0.45, Number(thermalFactor.toFixed(2))),
      durabilityFactor: Math.max(0.5, Number(durabilityFactor.toFixed(2))),
      gripFactor: Number(effectiveTraction.toFixed(2)),
      topSpeedKmh,
      zeroToHundred,
      powerToWeight: Math.round(powerToWeight),
      drivetrainEff
    };
  }

  // Belirli bir RPM'deki anlık tork ve HP eğrisi
  function evaluateCurveAtRpm(rpm, specs, engineMeta) {
    const r = Math.max(engineMeta.idle, Math.min(specs.redline, rpm));
    const normRpm = (r - engineMeta.idle) / (specs.redline - engineMeta.idle);
    const peakTqNorm = (specs.peakTqRpm - engineMeta.idle) / (specs.redline - engineMeta.idle);

    // Gerçekçi tork çanı (turbo spool + üst devir düşüşü)
    let tqShape;
    if (normRpm < peakTqNorm) {
      const ratio = normRpm / Math.max(0.08, peakTqNorm);
      tqShape = 0.62 + 0.38 * Math.sin((ratio * Math.PI) / 2);
    } else {
      const dropRatio = (normRpm - peakTqNorm) / Math.max(0.1, 1 - peakTqNorm);
      tqShape = 1.0 - 0.22 * Math.pow(dropRatio, 1.5);
    }

    // Keep torque and mechanical HP physically consistent. Cap torque at the declared power envelope.
    const powerCeiling=specs.hp*(r<=specs.peakHpRpm?1:Math.max(.7,1-.16*(r-specs.peakHpRpm)/Math.max(1,specs.redline-specs.peakHpRpm)));
    const currentTq=Math.min(specs.torque*tqShape,powerCeiling*7120.9/r);
    const currentHp=currentTq*r/7120.9;

    return {
      torque: Math.round(currentTq),
      hp: Math.round(currentHp)
    };
  }

  /* ------------------------------------------------------------------------
     5. WEB AUDIO API MOTOR SES SENTEZLEYİCİ (iOS SAFARI UYUMLU)
     ------------------------------------------------------------------------ */
  class EngineAudioEngine {
    constructor() {
      this.ctx = null;
      this.enabled = false;
      this.masterGain = null;
      this.oscPrimary = null;
      this.oscSub = null;
      this.oscExhaust = null;
      this.turboOsc = null;
      this.turboGain = null;
      this.filterNode = null;
      this.isRunning = false;
    }

    init() {
      if (this.ctx) {
        if (this.ctx.state !== "running") this.ctx.resume().catch(()=>{});
        return;
      }
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;

      try{this.ctx = new AudioCtx()}catch{return}
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.0;
      this.mix=new window.DriveSound(this.ctx,state.mix);
      this.masterGain.connect(this.mix.motor);

      this.filterNode = this.ctx.createBiquadFilter();
      this.filterNode.type = "lowpass";
      this.filterNode.frequency.value = 260;
      this.filterNode.Q.value = 3.2;
      this.filterNode.connect(this.masterGain);

      // Ana yanma osilatörü
      this.oscPrimary = this.ctx.createOscillator();
      this.oscPrimary.type = "sawtooth";
      const g1 = this.ctx.createGain();
      g1.gain.value = 0.42;
      this.oscPrimary.connect(g1);
      g1.connect(this.filterNode);

      // Alt bas harmonik (silindir karakteri)
      this.oscSub = this.ctx.createOscillator();
      this.oscSub.type = "triangle";
      const g2 = this.ctx.createGain();
      g2.gain.value = 0.50;
      this.oscSub.connect(g2);
      g2.connect(this.filterNode);

      // Egzoz rezonans katmanı
      this.oscExhaust = this.ctx.createOscillator();
      this.oscExhaust.type = "square";
      const g3 = this.ctx.createGain();
      g3.gain.value = 0.14;
      this.oscExhaust.connect(g3);
      g3.connect(this.filterNode);

      // Turbo ıslık katmanı
      this.turboOsc = this.ctx.createOscillator();
      this.turboOsc.type = "sine";
      this.turboGain = this.ctx.createGain();
      this.turboGain.gain.value = 0.0;
      this.turboOsc.connect(this.turboGain);
      this.turboGain.connect(this.masterGain);

      this.oscPrimary.start();
      this.oscSub.start();
      this.oscExhaust.start();
      this.turboOsc.start();
    }

    toggle() {
      this.init();
      if(!this.ctx)return false;
      this.enabled = !this.enabled;
      this.mix.enable(this.enabled);
      if (this.ctx && this.ctx.state !== "running") this.ctx.resume().catch(()=>{});
      if (!this.enabled && this.masterGain && this.ctx) {
        this.masterGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.05);
      }
      return this.enabled;
    }

    playStarter() {
      if (!this.enabled || !this.ctx) return;
      this.init();
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(140, now);
      osc.frequency.linearRampToValueAtTime(290, now + 0.35);
      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.42);
      osc.connect(gain);
      gain.connect(this.mix.motor);
      osc.start(now);
      osc.stop(now + 0.45);
    }

    playBlowOff(boost) {
      if (!this.enabled || !this.ctx || boost < 0.4) return;
      const now = this.ctx.currentTime;
      if(now-(this.ventAt??-1)<.3)return;
      this.ventAt=now;
      const bufferSize = Math.ceil(this.ctx.sampleRate * 0.28);
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (this.ctx.sampleRate * 0.08));
      }
      const noise = this.ctx.createBufferSource();
      noise.buffer = buffer;

      const bandpass = this.ctx.createBiquadFilter();
      bandpass.type = "bandpass";
      bandpass.frequency.setValueAtTime(2600 + boost * 600, now);
      bandpass.Q.value = 4.5;

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(Math.min(0.28, boost * 0.14), now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.27);

      noise.connect(bandpass);
      bandpass.connect(gain);
      gain.connect(this.mix.motor);
      noise.start(now);
    }

    update(rpm, throttle, boost, engineMeta, config, running) {
      if (!this.enabled || !this.ctx || !this.masterGain || document.hidden) return;
      const now = this.ctx.currentTime;
      this.mix.update(driveState,byId("weatherSelect").value,shiftCut);
      if (!running) {
        this.masterGain.gain.setTargetAtTime(0, now, 0.08);
        return;
      }

      // Silindir ve motor mimarisine göre ateşleme frekansı (Hz)
      const cylFactor = engineMeta.cyl / 4;
      let layoutTimbre = 1.0;
      if (engineMeta.layout === "Boxer4" || engineMeta.layout === "Flat6") layoutTimbre = 0.88;
      if (engineMeta.layout === "V8") layoutTimbre = 0.94;
      if (engineMeta.layout === "V10" || engineMeta.layout === "V12") layoutTimbre = 1.18;
      if (engineMeta.fuel === "diesel") layoutTimbre = 0.78;

      const baseFreq = Math.max(22, (rpm / 60) * (engineMeta.cyl / 2) * layoutTimbre);
      this.oscPrimary.frequency.setTargetAtTime(baseFreq, now, 0.03);
      this.oscSub.frequency.setTargetAtTime(baseFreq * 0.5, now, 0.03);
      this.oscExhaust.frequency.setTargetAtTime(baseFreq * (engineMeta.cyl >= 8 ? 1.5 : 1.0), now, 0.03);

      // Egzoz ve Stage yükseltmeleri sesi daha tok ve açık yapar
      const exhaustLvl = (config.upgrades.exhaust || 0) + (config.upgrades.downpipe || 0);
      const cutoff = 180 + (rpm / 8000) * 950 + throttle * 480 + exhaustLvl * 28 + config.stage * 90;
      this.filterNode.frequency.setTargetAtTime(cutoff, now, 0.04);

      // Turbo ıslığı
      if (boost > 0.1) {
        this.turboOsc.frequency.setTargetAtTime(700 + Math.min(boost,2.5) * 870 + (rpm / 8000) * 730, now, 0.05);
        this.turboGain.gain.setTargetAtTime(Math.min(0.048, boost * 0.021 * (0.3 + throttle * 0.7)), now, 0.05);
      } else {
        this.turboGain.gain.setTargetAtTime(0, now, 0.05);
      }

      const targetVol = 0.14 + throttle * 0.16 + (rpm / 9000) * 0.08;
      this.masterGain.gain.setTargetAtTime(targetVol, now, 0.05);
    }
  }

  const audioEngine = new EngineAudioEngine();
  // Engine-specific harmonic profile; synthesized rather than recorded audio.
  const voiceUpdate=audioEngine.update.bind(audioEngine);
  audioEngine.update=function(rpm,throttle,boost,meta,cfg,running){
    voiceUpdate(rpm,throttle,boost,meta,cfg,running);
    if(!this.enabled||!this.ctx||!running||!this.oscPrimary)return;
    if(this.voiceId!==meta.id){
      const real=new Float32Array(13),imag=new Float32Array(13);
      for(let i=1;i<13;i++){let amp=Math.pow(i,meta.fuel==="diesel"?-.65:meta.cyl>=8?-1.3:-1.05);imag[i]=amp*(meta.cyl===3&&i%3===0?1.6:meta.layout==="V8"&&i%2===0?1.5:1);real[i]=meta.layout.includes("Flat")?amp*.18:0}
      this.oscPrimary.setPeriodicWave(this.ctx.createPeriodicWave(real,imag));this.voiceId=meta.id;
    }
    const now=this.ctx.currentTime,f=Math.max(16,rpm/60*meta.cyl/2);
    this.oscPrimary.frequency.setTargetAtTime(f,now,.035);
    this.oscSub.frequency.setTargetAtTime(meta.layout==="V8"?f*.375:f*.5,now,.05);
    this.filterNode.Q.setTargetAtTime(meta.fuel==="diesel"?1.1:meta.cyl>=8?2.2:1.7,now,.07);
  };

  /* ------------------------------------------------------------------------
     6. 3D İNTERAKTİF MOTOR GÖRSELLEŞTİRİCİ (OFFLINE CANVAS 3D PROJECTION)
     ------------------------------------------------------------------------ */
  class Engine3DViewer {
    constructor(canvasId) {
      this.canvas = document.getElementById(canvasId);
      this.ctx = this.canvas.getContext("2d");
      this.rotY = 0.55;
      this.rotX = 0.32;
      this.zoom = 1.0;
      this.exploded = false;
      this.crankAngle = 0;
      this.dragging = false;
      this.lastX = 0;
      this.lastY = 0;
      this.bindEvents();
    }

    bindEvents() {
      const startDrag = (x, y) => {
        this.dragging = true;
        this.lastX = x;
        this.lastY = y;
      };
      const moveDrag = (x, y) => {
        if (!this.dragging) return;
        const dx = x - this.lastX;
        const dy = y - this.lastY;
        this.rotY += dx * 0.012;
        this.rotX = Math.max(-0.6, Math.min(0.95, this.rotX + dy * 0.01));
        this.lastX = x;
        this.lastY = y;
      };
      const endDrag = () => { this.dragging = false; };

      this.canvas.addEventListener("mousedown", (e) => startDrag(e.clientX, e.clientY));
      window.addEventListener("mousemove", (e) => moveDrag(e.clientX, e.clientY));
      window.addEventListener("mouseup", endDrag);

      this.canvas.addEventListener("touchstart", (e) => {
        if (e.touches.length === 1) startDrag(e.touches[0].clientX, e.touches[0].clientY);
      }, { passive: true });
      this.canvas.addEventListener("touchmove", (e) => {
        if (e.touches.length === 1) moveDrag(e.touches[0].clientX, e.touches[0].clientY);
      }, { passive: true });
      this.canvas.addEventListener("touchend", endDrag);
    }

    project(x, y, z, cx, cy) {
      const cosY = Math.cos(this.rotY);
      const sinY = Math.sin(this.rotY);
      const cosX = Math.cos(this.rotX);
      const sinX = Math.sin(this.rotX);

      const x1 = x * cosY - z * sinY;
      const z1 = x * sinY + z * cosY;
      const y2 = y * cosX - z1 * sinX;
      const z2 = y * sinX + z1 * cosX;

      const scale = (340 / (340 + z2)) * this.zoom;
      return {
        x: cx + x1 * scale,
        y: cy + y2 * scale,
        scale,
        z: z2
      };
    }

    drawBox3D(x, y, z, w, h, d, colorTop, colorSide, strokeColor, cx, cy) {
      const hw = w / 2, hh = h / 2, hd = d / 2;
      const pts = [
        this.project(x - hw, y - hh, z - hd, cx, cy),
        this.project(x + hw, y - hh, z - hd, cx, cy),
        this.project(x + hw, y - hh, z + hd, cx, cy),
        this.project(x - hw, y - hh, z + hd, cx, cy),
        this.project(x - hw, y + hh, z - hd, cx, cy),
        this.project(x + hw, y + hh, z - hd, cx, cy),
        this.project(x + hw, y + hh, z + hd, cx, cy),
        this.project(x - hw, y + hh, z + hd, cx, cy)
      ];

      const ctx = this.ctx;
      ctx.lineWidth = 1.2;
      ctx.strokeStyle = strokeColor;

      // Ön/Yan yüzler
      const faces = [
        { idx: [0, 1, 2, 3], fill: colorTop },
        { idx: [3, 2, 6, 7], fill: colorSide },
        { idx: [1, 5, 6, 2], fill: colorSide },
        { idx: [0, 4, 7, 3], fill: colorSide }
      ];

      faces.forEach((f) => {
        ctx.beginPath();
        f.idx.forEach((pi, i) => {
          if (i === 0) ctx.moveTo(pts[pi].x, pts[pi].y);
          else ctx.lineTo(pts[pi].x, pts[pi].y);
        });
        ctx.closePath();
        ctx.fillStyle = f.fill;
        ctx.fill();
        ctx.stroke();
      });
    }

    render(rpm, temp, running, engineMeta, config) {
      const rect = this.canvas.getBoundingClientRect();
      if (this.canvas.width !== Math.floor(rect.width) || this.canvas.height !== Math.floor(rect.height)) {
        this.canvas.width = Math.floor(rect.width);
        this.canvas.height = Math.floor(rect.height);
      }

      const ctx = this.ctx;
      const w = this.canvas.width;
      const h = this.canvas.height;
      const cx = w / 2;
      const cy = h / 2 - 8;

      ctx.clearRect(0, 0, w, h);

      if (running) {
        this.crankAngle += (rpm / 60) * 0.18;
      }

      const explodeOffset = this.exploded ? 34 : 0;
      const isV = engineMeta.layout.startsWith("V") || engineMeta.layout === "W16";
      const isBoxer = engineMeta.layout.includes("Boxer") || engineMeta.layout.includes("Flat");
      const cylPairs = isV || isBoxer ? Math.ceil(engineMeta.cyl / 2) : Math.min(6, engineMeta.cyl);
      const blockLen = 70 + cylPairs * 22;

      // Zemin ızgara halkası
      ctx.save();
      ctx.strokeStyle = "rgba(255,85,0,0.16)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(cx, cy + 72 * this.zoom, 130 * this.zoom, 36 * this.zoom, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // 1. Karter & Ana Motor Bloğu
      const blockColor = config.stage >= 3 ? "#3a2328" : "#28303d";
      this.drawBox3D(0, 12, 0, blockLen, 48, isBoxer ? 84 : 56, "#374151", blockColor, "#64748b", cx, cy);

      // 2. Silindir Kapakları ve Hareketli Pistonlar
      const headColor = (config.upgrades.cyl_head || 0) > 0 ? "#b91c1c" : "#475569";
      if (isV) {
        this.drawBox3D(0, -24 - explodeOffset, -22, blockLen - 8, 22, 26, headColor, "#1e293b", "#ff5500", cx, cy);
        this.drawBox3D(0, -24 - explodeOffset, 22, blockLen - 8, 22, 26, headColor, "#1e293b", "#ff5500", cx, cy);
      } else if (isBoxer) {
        this.drawBox3D(0, 6, -54 - explodeOffset, blockLen - 10, 26, 22, headColor, "#1e293b", "#ff5500", cx, cy);
        this.drawBox3D(0, 6, 54 + explodeOffset, blockLen - 10, 26, 22, headColor, "#1e293b", "#ff5500", cx, cy);
      } else {
        this.drawBox3D(0, -26 - explodeOffset, 0, blockLen - 6, 24, 38, headColor, "#1e293b", "#94a3b8", cx, cy);
      }

      // Hareketli Piston Başları (Parça görünümünde veya üst kapakta görünür)
      const pistonGlow = (config.upgrades.piston || 0) > 0 ? "#fbbf24" : "#cbd5e1";
      for (let i = 0; i < cylPairs; i++) {
        const px = -blockLen / 2 + 24 + i * ((blockLen - 48) / Math.max(1, cylPairs - 1));
        const strokeY = Math.sin(this.crankAngle + i * 1.4) * 7;
        const pProj = this.project(px, -38 - explodeOffset + strokeY, 0, cx, cy);
        ctx.beginPath();
        ctx.arc(pProj.x, pProj.y, 6.5 * pProj.scale, 0, Math.PI * 2);
        ctx.fillStyle = pistonGlow;
        ctx.fill();
      }

      // 3. Emme Manifoldu & Hava Filtresi (Geliştirme varsa renk ve boyut değişir)
      const hasIntake = (config.upgrades.intake_man || 0) > 0 || (config.upgrades.air_filter || 0) > 0;
      this.drawBox3D(
        0,
        -46 - explodeOffset * 1.4,
        0,
        blockLen - 22,
        14,
        hasIntake ? 28 : 20,
        hasIntake ? "#ff5500" : "#334155",
        "#1e293b",
        "#f8fafc",
        cx,
        cy
      );

      // 4. Turbo / Twin-Turbo Salyangozu
      const hasTurbo = engineMeta.asp !== "NA" || (config.upgrades.turbo || 0) > 0 || (config.upgrades.twin_turbo || 0) > 0 || (config.upgrades.hybrid_turbo || 0) > 0;
      const isTwin = engineMeta.asp === "TwinTurbo" || engineMeta.asp === "QuadTurbo" || (config.upgrades.twin_turbo || 0) > 0;

      if (hasTurbo) {
        const turboSize = 15 + ((config.upgrades.turbo || 0) + (config.upgrades.hybrid_turbo || 0)) * 0.8;
        const heatRatio = Math.max(0, Math.min(1, (temp - 90) / 45));
        const turboColor = heatRatio > 0.3 ? `rgb(${180 + Math.round(75 * heatRatio)}, ${70 - Math.round(40 * heatRatio)}, 40)` : "#64748b";

        const t1 = this.project(blockLen / 2 + 12 + explodeOffset * 0.6, -8, 24, cx, cy);
        ctx.beginPath();
        ctx.arc(t1.x, t1.y, turboSize * t1.scale, 0, Math.PI * 2);
        ctx.fillStyle = turboColor;
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = "#ff5500";
        ctx.stroke();

        if (isTwin) {
          const t2 = this.project(blockLen / 2 + 12 + explodeOffset * 0.6, -8, -24, cx, cy);
          ctx.beginPath();
          ctx.arc(t2.x, t2.y, turboSize * t2.scale, 0, Math.PI * 2);
          ctx.fillStyle = turboColor;
          ctx.fill();
          ctx.stroke();
        }
      }

      // 5. Front-Mount Intercooler (Önde)
      if ((config.upgrades.intercooler || 0) > 0 || hasTurbo) {
        const icWidth = 48 + (config.upgrades.intercooler || 0) * 3;
        this.drawBox3D(
          -blockLen / 2 - 26 - explodeOffset * 0.7,
          6,
          0,
          10,
          34,
          icWidth,
          (config.upgrades.intercooler || 0) > 0 ? "#38bdf8" : "#94a3b8",
          "#0284c7",
          "#e0f2fe",
          cx,
          cy
        );
      }

      // 6. Titanyum Egzoz / Downpipe Boruları
      const hasExhaust = (config.upgrades.exhaust || 0) > 0 || (config.upgrades.downpipe || 0) > 0;
      this.drawBox3D(
        blockLen / 2 + 24,
        22,
        0,
        36,
        10,
        22,
        hasExhaust ? "#a855f7" : "#475569",
        "#334155",
        hasExhaust ? "#e9d5ff" : "#64748b",
        cx,
        cy
      );

      // 7. Ön Krank Kasnağı (Dönen)
      const pulley = this.project(-blockLen / 2 - 6, 14, 0, cx, cy);
      ctx.save();
      ctx.translate(pulley.x, pulley.y);
      ctx.rotate(this.crankAngle);
      ctx.beginPath();
      ctx.arc(0, 0, 14 * pulley.scale, 0, Math.PI * 2);
      ctx.strokeStyle = "#ff5500";
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-12 * pulley.scale, 0);
      ctx.lineTo(12 * pulley.scale, 0);
      ctx.stroke();
      ctx.restore();
    }
  }

  /* ------------------------------------------------------------------------
     7. SÜRÜŞ FİZİĞİ VE KOKPİT SİMÜLASYONU
     ------------------------------------------------------------------------ */
  const driveState = {
    running: false,
    rpm: 0,
    speedMs: 0,
    gear: 0, // 0 = N, 1..7 vites
    manualMode: false,
    gasPressed: false,
    brakePressed: false,
    clutchPressed: false,
    load: 0,
    coolantTemp: 82,
    oilTemp: 86,
    currentBoost: 0,
    sessionMoney: 0,
    sessionKm: 0,
    wheelSpin: false,
    revPulseTimer: 0
  };

  function transmission(meta,cfg){const diesel=meta.fuel==="diesel",exotic=meta.baseHp>=450||meta.cyl>=8;return {finalDrive:diesel?3.45:exotic?3.65:3.85,radius:exotic ? .345 : .315,ratios:(cfg.upgrades.gearbox||0)>=5?[0,3.45,2.28,1.68,1.32,1.06,.88,.74]:diesel?[0,3.77,2.09,1.32,.98,.76,.62]:exotic?[0,3.1,2.15,1.58,1.19,.94,.78,.63]:[0,3.6,2.18,1.52,1.15,.92,.76]}}
  function getGearRatios(config){return transmission(getActiveEngineMeta(),config).ratios}
  const proModes={eco:[2.6,.57,.72],street:[4.5,.79,.92],sport:[7,.91,1],race:[11,.96,1]};
  let proMode="street",proThrottle=0,shiftCut=0;
  let lockedGas=false;
  function setLockedGas(on){
    if(lockedGas===on)return;
    lockedGas=on;
    const button=byId("holdGas");
    button.setAttribute("aria-pressed",String(on));
    button.textContent=on?"Gazı bırak":"Sabit gaz";
    byId("btnGasPedal").classList.toggle("locked",on);
    if(!on)proThrottle=0;
  }
  function raceHooks(){
    return {
      stop:()=>setLockedGas(false),
      rank:()=>state.leagueWins||0,
      split:t=>{
        if(!state.bestRolling||state.bestRolling>t){state.bestRolling=t;saveState()}
        return state.bestRolling;
      },
      reset:()=>{
        setLockedGas(false);
        Object.assign(driveState,{speedMs:0,gear:0,rpm:driveState.running?getActiveEngineMeta().idle:0,
          currentBoost:0,gasPressed:false,brakePressed:false,clutchPressed:false,wheelSpin:false});
        shiftCut=proThrottle=0;
        document.querySelectorAll(".pedal-btn.pressed").forEach(el=>el.classList.remove("pressed"));
      },
      record:key=>state.sprints?.[key],
      signal:()=>audioEngine.mix?.cue(false),
      hundred:t=>{
        if(!state.bestZeroHundred||t<state.bestZeroHundred){state.bestZeroHundred=t;saveState()}
      },
      finish:(key,r,pb)=>{
        const results=state.sprints ||= {};
        if(pb)results[key]={time:r.q,trace:r.trace};
        const medals=state.sprintMedals ||= {};
        const id=state.activeEngineId;
        const level=1+[20,16,12].filter(t=>r.q<=t).length;
        let reward=Math.max(0,level-(medals[id]||0))*750;
        if(r.opponent && r.q<r.opponent.time && r.opponent.index===(state.leagueWins||0)){
          state.leagueWins=r.opponent.index+1;
          reward+=r.opponent.bonus;
        }
        medals[id]=Math.max(medals[id]||0,level);
        state.money+=reward;driveState.sessionMoney+=reward;
        audioEngine.mix?.cue(true);
        saveState();updateHeaderAndGarageUI();
        return reward;
      }
    };
  }
  function bindSettings(){
    const dialog=byId("settings");
    byId("settingsOpen").onclick=()=>dialog.showModal();
    byId("settingsClose").onclick=()=>dialog.close();
    byId("btnAdminOpen").addEventListener("click",()=>dialog.close());
    byId("mixToggle").onclick=()=>byId("btnAudioToggle").click();
    byId("mixToggle").textContent="Sesi aç";
    const prefs=state.mix ||= {motorVol:75,roadVol:52,musicVol:24};
    for(const id of ["motorVol","roadVol","musicVol"]){
      const input=byId(id);
      input.value=prefs[id];
      input.oninput=()=>{
        prefs[id]=Number(input.value);
        if(!audioEngine.enabled)byId("btnAudioToggle").click();
        audioEngine.mix?.levels(prefs);
      };
      input.onchange=saveState;
    }
    byId("assist").checked=state.assist!==false;
    byId("assist").onchange=e=>{state.assist=e.target.checked;saveState()};
    const keys={KeyW:"btnGasPedal",ArrowUp:"btnGasPedal",KeyS:"btnBrakePedal",ArrowDown:"btnBrakePedal",KeyE:"btnGearUp",KeyQ:"btnGearDown",KeyM:"btnAudioToggle"};
    const down=new Set();
    function handle(e){
      const id=keys[e.code],press=e.type==="keydown";
      if(!id||e.ctrlKey||e.altKey||e.metaKey)return;
      const button=byId(id);
      if(press){
        if(!byId("screen-drive").classList.contains("active")||document.querySelector("dialog[open],.modal-backdrop:not(.hidden)")||e.target.matches("input,select,textarea"))return;
        e.preventDefault();
        if(e.repeat)return;
        if(!button.classList.contains("pedal-btn")){
          if(id==="btnAudioToggle"||driveState.manualMode)button.click();
          return;
        }
        down.add(e.code);
      }else if(!down.delete(e.code))return;
      button.dispatchEvent(new KeyboardEvent(e.type,{key:" ",cancelable:true}));
    }
    window.addEventListener("keydown",handle);
    window.addEventListener("keyup",handle);
    document.addEventListener("visibilitychange",()=>{
      if(document.hidden)audioEngine.ctx?.suspend().catch(()=>{});
      else if(audioEngine.enabled)audioEngine.ctx?.resume().catch(()=>{});
    });
  }

  function bindPro(){document.querySelectorAll("#proModes button").forEach(b=>b.addEventListener("click",()=>{proMode=b.dataset.mode;document.querySelectorAll("#proModes button").forEach(x=>x.classList.toggle("active",x===b))}));const input=document.getElementById("proThrottle");input.addEventListener("input",()=>document.getElementById("proThrottleText").textContent="%"+input.value);const release=()=>{setLockedGas(false);driveState.gasPressed=driveState.brakePressed=driveState.clutchPressed=false;proThrottle=0;document.querySelectorAll(".pressed").forEach(x=>x.classList.remove("pressed"));};window.addEventListener("blur",release);document.addEventListener("visibilitychange",()=>{if(document.hidden)release()});document.querySelectorAll(".nav-btn").forEach(x=>x.addEventListener("click",release));}
  function stepSimulation(dt) {
    const engineMeta = getActiveEngineMeta();
    const config = getActiveConfig();
    const specs = computeEngineSpecs(engineMeta, config);
    const weather = document.getElementById("weatherSelect")?.value || "dry";

    // Garajda "Gaz Ver" butonu darbesi
    if (driveState.revPulseTimer > 0) {
      driveState.revPulseTimer = Math.max(0, driveState.revPulseTimer - dt);
    }

    const mode=proModes[proMode],inDrive=document.getElementById("screen-drive").classList.contains("active");
    const target=!inDrive&&driveState.revPulseTimer>0?1:inDrive&&!driveState.brakePressed&&(driveState.gasPressed||lockedGas)?
      (driveState.manualMode?1:Number(document.getElementById("proThrottle").value)/100):0;
    proThrottle+=(target-proThrottle)*Math.min(1,dt*(target>proThrottle?mode[0]:9));
    if(proThrottle<.005)proThrottle=0;
    const effectiveGas=proThrottle;
    driveState.wheelSpin=false;
    driveState.load=driveState.running ? effectiveGas*Math.min(1,driveState.rpm/specs.redline) : 0;
    if(!inDrive){driveState.gear=0;driveState.speedMs=0;}
    shiftCut=Math.max(0,shiftCut-dt);

    if (!driveState.running) {
      driveState.rpm = Math.max(0, driveState.rpm - 1800 * dt);
      driveState.speedMs = Math.max(0, driveState.speedMs - (driveState.brakePressed ? 11.5 : 1.2) * dt);
      driveState.currentBoost = Math.max(0, driveState.currentBoost - 1.5 * dt);
      driveState.coolantTemp += (26 - driveState.coolantTemp) * 0.03 * dt;
      driveState.oilTemp += (26 - driveState.oilTemp) * 0.025 * dt;
      audioEngine.update(0, 0, 0, engineMeta, config, false);
      if(inDrive)updateCockpitUI(driveState.speedMs*3.6,specs,{hp:0,torque:0});
      return;
    }

    // Yakıt biterse motor stop eder
    if (state.fuel <= 0.05) {
      setLockedGas(false);
      state.fuel = 0;
      driveState.gear = 0;
      driveState.running = false;
      showToast("⛽ Yakıt bitti! Garajdan yakıt doldurun.");
      return;
    }

    const ratios = getGearRatios(config);
    const maxGear = ratios.length - 1;
    driveState.gear=Math.max(0,Math.min(maxGear,driveState.gear));
    const {finalDrive,radius:wheelRadius}=transmission(engineMeta,config);

    // Only assist the initial manual launch from a standstill in a sprint.
    if(inDrive && driveState.manualMode && driveState.gasPressed && !driveState.clutchPressed &&
        driveState.gear===0 && driveState.speedMs<.01 && state.assist!==false && window.EngineRoad?.launch()){
      driveState.gear=1;
    }
    // Otomatik şanzıman vites yönetimi
    if (!driveState.manualMode && inDrive) {
      if (effectiveGas > 0 && driveState.gear === 0) {
        driveState.gear = 1;
      }
      if (driveState.gear > 0) {
        if (shiftCut<=0 && driveState.rpm > specs.redline * mode[1] && driveState.gear < maxGear) {
          driveState.gear++;
          shiftCut=.15-(config.upgrades.tcu||0)*.006;
          audioEngine.playBlowOff(driveState.currentBoost);
        } else if (driveState.rpm < specs.idleRpm + 950 && driveState.gear > 1 && shiftCut<=0) {
          driveState.gear--;
        } else if (driveState.speedMs < 0.5 && effectiveGas === 0) {
          driveState.gear = 0;
        }
      }
    }

    // Turbo basıncı dinamiği
    const targetBoost = effectiveGas > 0 && driveState.rpm > 1700
      ? specs.boost * mode[2] * effectiveGas * Math.min(1, (driveState.rpm - 1400) / 2200)
      : 0;

    if (driveState.currentBoost > 0.5 && targetBoost === 0 && driveState.currentBoost - targetBoost > 0.35) {
      audioEngine.playBlowOff(driveState.currentBoost);
    }
    driveState.currentBoost += (targetBoost - driveState.currentBoost) * Math.min(1, dt * 6.5);

    // Boşta veya debriyaj basılıyken serbest devirlenme
    if (driveState.gear === 0 || driveState.clutchPressed) {
      if (effectiveGas > 0) {
        driveState.rpm += (specs.redline * 1.45 * effectiveGas) * dt;
        if (driveState.rpm >= specs.redline) {
          driveState.rpm = specs.redline - 140; // Kesici sekmesi
        }
      } else {
        driveState.rpm -= 3200 * dt;
      }
      driveState.rpm = Math.max(specs.idleRpm, driveState.rpm);
      // Sürtünme ile araç yavaşlar
      driveState.speedMs = Math.max(0, driveState.speedMs - (0.35 + (driveState.brakePressed ? 14 : 0)) * dt);
    } else {
      // Viteste fiziksel tahrik hesabı
      const gearRatio = ratios[driveState.gear] * finalDrive;
      const wheelRpm = (driveState.speedMs / (2 * Math.PI * wheelRadius)) * 60;
      const coupledRpm = Math.max(specs.idleRpm, wheelRpm * gearRatio);

      // Kavrama ve patinaj
      driveState.rpm += (coupledRpm - driveState.rpm) * Math.min(1, dt * 14);
      if (driveState.rpm > specs.redline) driveState.rpm = specs.redline;

      const curve = evaluateCurveAtRpm(driveState.rpm, specs, engineMeta);
      const spool=specs.boost>0 ? .55+.45*Math.min(1,driveState.currentBoost/specs.boost) : 1;
      const wheelTorque=curve.torque*effectiveGas*spool*(shiftCut>0 ? .12 : 1)*(coupledRpm>specs.redline ? 0 : 1)*gearRatio*specs.drivetrainEff;
      let driveForce = wheelTorque / wheelRadius;

      // Hava durumu ve tutunma limiti
      const weatherGrip = weather === "rain" ? 0.74 : weather === "cold" ? 1.03 : 1.0;
      const maxTractionForce = engineMeta.weight * 9.81 * specs.gripFactor * weatherGrip;

      if (driveForce > maxTractionForce && effectiveGas > 0) {
        driveState.wheelSpin = true;
        driveForce = maxTractionForce * 0.92;
        driveState.rpm = Math.min(specs.redline, driveState.rpm + 900 * dt);
      } else {
        driveState.wheelSpin = false;
      }

      // Aerodinamik ve yuvarlanma direnci
      const rho = weather === "cold" ? 1.29 : 1.225;
      const dragForce = 0.5 * rho * engineMeta.cd * engineMeta.area * driveState.speedMs * driveState.speedMs;
      const rollForce = 0.013 * engineMeta.weight * 9.81;
      const brakeForce = driveState.brakePressed ? engineMeta.weight * 11.5 : 0;

      // Hararet güç kesintisi (limp mode)
      const overheatDerate = driveState.coolantTemp > 118 || driveState.oilTemp > 140 ? 0.55 : 1.0;
      const netForce = (driveForce * overheatDerate) - dragForce - rollForce - brakeForce;

      const accel = netForce / engineMeta.weight;
      driveState.speedMs = Math.max(0, driveState.speedMs + accel * dt);

      const maxSpeedMs = specs.topSpeedKmh / 3.6;
      if (driveState.speedMs > maxSpeedMs) {
        driveState.speedMs = maxSpeedMs;
      }
    }

    const speedKmh = driveState.speedMs * 3.6;

    // Motor Sıcaklığı Dinamiği
    const overloadRatio = Math.max(1, specs.hp / specs.safeLimitHp);
    // Termostat, hızla artan hava akımı ve yağın daha yavaş ısınması.
    const load = driveState.load * overloadRatio * specs.thermalFactor;
    const airflow = 1 + Math.min(0.55, speedKmh/360) + (weather==="cold" ? .18 : weather==="rain" ? .08 : 0);
    const targetTemp = 87 + Math.min(63, 36 * load / airflow);
    const targetOil = 91 + Math.min(80, 43 * load) + .25 * (driveState.coolantTemp-87);
    driveState.coolantTemp += (targetTemp-driveState.coolantTemp) * dt / 10;
    driveState.oilTemp += (targetOil-driveState.oilTemp) * dt / 17;

    // Hararet hasarı kontrolü
    const knock=Math.max(0,specs.hp/specs.safeLimitHp-1)*effectiveGas;
    if(knock>.15 && driveState.rpm>specs.redline*.7)config.health=Math.max(5,config.health-knock*dt*.35);
    if(lockedGas && (driveState.coolantTemp>114 || driveState.oilTemp>135))setLockedGas(false);
    const excess = Math.max(driveState.coolantTemp - 116, driveState.oilTemp - 138);
    if (excess > 0) {
      const dmg = (excess * 0.45 / specs.durabilityFactor) * dt;
      config.health = Math.max(5, config.health - dmg);
    }

    // Kilometre, Yakıt ve Kazanç
    if (speedKmh > 1) {
      const distKm = (driveState.speedMs * dt) / 1000;
      state.odometer += distKm;
      driveState.sessionKm += distKm;

      // Akıllı kazanç formülü: Mesafe + hız bonusu + yüksek güç bonusu (sadece tam gaz şart değil, verimli sürüş ödüllendirilir)
      const efficiencyBonus = driveState.coolantTemp < 105 ? 1.25 : 0.85;
      const speedFactor = 1 + (speedKmh / 140);
      const powerFactor = 1 + (specs.hp / 220);
      const earned = distKm * 180 * speedFactor * powerFactor * efficiencyBonus;

      state.money += earned;
      driveState.sessionMoney += earned;
      state.fuel = Math.max(0, state.fuel - distKm * (0.14 + effectiveGas * 0.12));

      if (speedKmh > state.maxSpeedRecord) {
        state.maxSpeedRecord = Math.round(speedKmh);
      }
      updateMissionProgress("km", distKm);
      updateMissionProgress("speed", speedKmh);
    }

    const liveCurve = evaluateCurveAtRpm(driveState.rpm, specs, engineMeta);
    audioEngine.update(driveState.rpm, effectiveGas, driveState.currentBoost, engineMeta, config, true);

    // Kokpit UI güncelle
    if(inDrive)updateCockpitUI(speedKmh, specs, {hp:liveCurve.hp*effectiveGas,torque:liveCurve.torque*effectiveGas});
  }

  /* ------------------------------------------------------------------------
     8. DİNAMOMETRE (DYNO) & TELEMETRİ SİSTEMİ
     ------------------------------------------------------------------------ */
  let dynoAnimProgress = 1;

  function runDynoTest() {
    const engineMeta = getActiveEngineMeta();
    const config = getActiveConfig();
    const specs = computeEngineSpecs(engineMeta, config);

    // Önceki ölçümü karşılaştırma için sakla
    if (!config.prevDyno) {
      config.prevDyno = {
        hp: engineMeta.baseHp,
        torque: engineMeta.baseTq,
        zeroToHundred: Number(((920 / Math.pow(engineMeta.baseHp / (engineMeta.weight / 1000), 0.92)) / 0.87 + 0.35).toFixed(2)),
        topSpeed: Math.round(220 + (engineMeta.baseHp - 150) * 0.15)
      };
    }

    dynoAnimProgress = 0;
    updateMissionProgress("dyno", 1);
    showToast("📈 Dinamometre ölçümü tamamlandı!");
    saveState();
    renderDynoScreen(true);
  }

  function renderDynoScreen(animate = false) {
    const engineMeta = getActiveEngineMeta();
    const config = getActiveConfig();
    const specs = computeEngineSpecs(engineMeta, config);

    document.getElementById("dynoPeakSummary").textContent = `${specs.hp} HP @ ${specs.peakHpRpm} RPM • ${specs.torque} Nm`;

    const z100 = specs.zeroToHundred;
    const z200 = Number((z100 * 3.45 + (1400 / specs.hp) * 2.1).toFixed(2));
    const h100to200 = Number((z200 - z100).toFixed(2));
    const quarter = Number((z100 * 1.48 + 4.2).toFixed(2));

    document.getElementById("perf0to100").textContent = `${z100.toFixed(2)} sn`;
    document.getElementById("perf0to200").textContent = `${z200.toFixed(2)} sn`;
    document.getElementById("perf100to200").textContent = `${h100to200.toFixed(2)} sn`;
    document.getElementById("perfQuarter").textContent = `${quarter.toFixed(2)} sn`;
    document.getElementById("perfTopSpeed").textContent = `${specs.topSpeedKmh} km/h`;
    document.getElementById("perfPwrWeight").textContent = `${specs.powerToWeight} HP/ton`;
    document.getElementById("perfAeroDrag").textContent = `Cd ${engineMeta.cd} • ${engineMeta.weight} kg`;

    if (config.prevDyno) {
      const diffSpeed = specs.topSpeedKmh - config.prevDyno.topSpeed;
      const diffZ = (config.prevDyno.zeroToHundred - z100).toFixed(2);
      document.getElementById("diff0to100").textContent = diffZ > 0 ? `-${diffZ} sn daha hızlı` : "Baz değer";
      document.getElementById("diff0to100").className = diffZ > 0 ? "diff-better" : "diff-neutral";
      document.getElementById("diffTopSpeed").textContent = diffSpeed > 0 ? `+${diffSpeed} km/h artış` : "Aerodinamik limit";
      document.getElementById("diffTopSpeed").className = diffSpeed > 0 ? "diff-better" : "diff-neutral";
    }

    drawDynoCanvas(engineMeta, config, specs, animate ? 0.1 : 1);
  }

  function drawDynoCanvas(engineMeta, config, specs, progress = 1) {
    const canvas = document.getElementById("dynoChartCanvas");
    if (!canvas) return;
    const rect = canvas.parentElement.getBoundingClientRect();
    canvas.width = Math.max(280, Math.floor(rect.width - 12));
    canvas.height = Math.max(200, Math.floor(rect.height - 12));

    const ctx = canvas.getContext("2d");
    const w = canvas.width;
    const h = canvas.height;
    const padL = 42, padR = 42, padT = 18, padB = 26;
    const plotW = w - padL - padR;
    const plotH = h - padT - padB;

    ctx.clearRect(0, 0, w, h);

    const maxScaleVal = Math.max(specs.hp, specs.torque, 300) * 1.15;

    // Arka plan ızgara
    ctx.strokeStyle = "rgba(255,255,255,0.07)";
    ctx.lineWidth = 1;
    ctx.font = "10px sans-serif";
    ctx.fillStyle = "#9aa3b2";

    for (let i = 0; i <= 4; i++) {
      const y = padT + (plotH / 4) * i;
      ctx.beginPath();
      ctx.moveTo(padL, y);
      ctx.lineTo(w - padR, y);
      ctx.stroke();
      const val = Math.round(maxScaleVal * (1 - i / 4));
      ctx.fillText(val, 4, y + 3);
    }

    // RPM ekseni
    const steps = 24;
    const activeSteps = Math.max(2, Math.floor(steps * progress));

    // Önceki stok/önceki ölçüm eğrisi (Kesikli gri)
    const baseSpecs = {
      ...specs,
      hp: config.prevDyno ? config.prevDyno.hp : engineMeta.baseHp,
      torque: config.prevDyno ? config.prevDyno.torque : engineMeta.baseTq
    };

    ctx.save();
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = "#64748b";
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    for (let i = 0; i <= steps; i++) {
      const r = engineMeta.idle + ((specs.redline - engineMeta.idle) * i) / steps;
      const pt = evaluateCurveAtRpm(r, baseSpecs, engineMeta);
      const x = padL + (plotW * i) / steps;
      const y = padT + plotH - (pt.hp / maxScaleVal) * plotH;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.restore();

    // Güncel Tork Eğrisi (Mavi)
    ctx.strokeStyle = "#3b82f6";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    for (let i = 0; i <= activeSteps; i++) {
      const r = engineMeta.idle + ((specs.redline - engineMeta.idle) * i) / steps;
      const pt = evaluateCurveAtRpm(r, specs, engineMeta);
      const x = padL + (plotW * i) / steps;
      const y = padT + plotH - (pt.torque / maxScaleVal) * plotH;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Güncel HP Eğrisi (Turuncu)
    ctx.strokeStyle = "#ff5500";
    ctx.lineWidth = 3;
    ctx.beginPath();
    for (let i = 0; i <= activeSteps; i++) {
      const r = engineMeta.idle + ((specs.redline - engineMeta.idle) * i) / steps;
      const pt = evaluateCurveAtRpm(r, specs, engineMeta);
      const x = padL + (plotW * i) / steps;
      const y = padT + plotH - (pt.hp / maxScaleVal) * plotH;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // X ekseni RPM etiketleri
    ctx.fillStyle = "#9aa3b2";
    ctx.fillText(`${engineMeta.idle} RPM`, padL, h - 8);
    ctx.fillText(`${specs.redline} RPM`, w - padR - 46, h - 8);

    if (progress < 1) {
      requestAnimationFrame(() => drawDynoCanvas(engineMeta, config, specs, Math.min(1, progress + 0.06)));
    }
  }

  /* ------------------------------------------------------------------------
     9. ARAYÜZ RENDER VE ETKİLEŞİM YÖNETİMİ
     ------------------------------------------------------------------------ */
  function formatMoney(n) {
    return `${Math.floor(n).toLocaleString("tr-TR")} ₺`;
  }

  function showToast(msg) {
    const container = document.getElementById("toastContainer");
    const el = document.createElement("div");
    el.className = "toast-msg";
    el.textContent = msg;
    container.appendChild(el);
    setTimeout(() => { el.remove(); }, 2800);
  }

  function updateHeaderAndGarageUI() {
    const engineMeta = getActiveEngineMeta();
    const config = getActiveConfig();
    const specs = computeEngineSpecs(engineMeta, config);

    document.getElementById("uiMoney").textContent = formatMoney(state.money);
    document.getElementById("uiOdometer").textContent = state.odometer.toFixed(1);
    byId("liveLayout").textContent = engineMeta.layout + " · " + (engineMeta.asp==="NA" ? "ATMOSFERİK" : engineMeta.asp.toUpperCase());
    document.getElementById("headerEngineName").textContent = `${engineMeta.brand} ${engineMeta.name} (${specs.hp} HP)`;

    document.getElementById("garageEngineBrand").textContent = `${engineMeta.brand.toUpperCase()} • ${engineMeta.code} (${engineMeta.year})`;
    document.getElementById("garageEngineTitle").textContent = `${engineMeta.name}`;
    document.getElementById("garageStageBadge").textContent = config.stage > 0 ? `STAGE ${config.stage}` : "STOCK";

    document.getElementById("hudLayoutTag").textContent = `${engineMeta.layout} ${engineMeta.asp.toUpperCase()}`;
    document.getElementById("hudBoostTag").textContent = `${specs.boost.toFixed(2)} BAR`;
    document.getElementById("hudTempTag").textContent = `${Math.round(driveState.coolantTemp)}°C`;

    document.getElementById("statHp").textContent = `${specs.hp} HP`;
    document.getElementById("statTorque").textContent = `${specs.torque} Nm`;
    document.getElementById("statTopSpeed").textContent = `${specs.topSpeedKmh} km/h`;
    document.getElementById("statZeroHundred").textContent = `${specs.zeroToHundred.toFixed(2)} sn`;

    document.getElementById("prestigeBadge").textContent = `PRESTİJ SV. ${state.prestige}`;
    document.getElementById("valHealth").textContent = `${Math.round(config.health)}%`;
    document.getElementById("barHealth").style.width = `${config.health}%`;

    const stressPct = Math.min(100, Math.round((specs.hp / specs.safeLimitHp) * 100));
    document.getElementById("valStress").textContent = `${specs.hp} / ${specs.safeLimitHp} HP`;
    document.getElementById("barStress").style.width = `${stressPct}%`;

    document.getElementById("valFuel").textContent = `${Math.round(state.fuel)}%`;
    document.getElementById("barFuel").style.width = `${state.fuel}%`;

    const refuelCost = Math.round((100 - state.fuel) * 4);
    const repairCost = Math.round((100 - config.health) * (45 + specs.hp * 0.25));
    document.getElementById("costRefuel").textContent = formatMoney(refuelCost);
    document.getElementById("costRepair").textContent = formatMoney(repairCost);

    checkAchievements(specs, config);
  }

  function updateCockpitUI(speedKmh, specs, liveCurve) {
    document.getElementById("driveSpeedVal").textContent = Math.round(speedKmh);
    document.getElementById("driveRpmVal").textContent = Math.round(driveState.rpm);
    document.getElementById("driveGearVal").textContent = driveState.gear === 0 ? "N" : driveState.gear;
    document.getElementById("driveBoostVal").textContent = `${driveState.currentBoost.toFixed(2)} bar`;
    document.getElementById("driveCoolantVal").textContent = `${Math.round(driveState.coolantTemp)} °C`;
    document.getElementById("driveOilVal").textContent = `${Math.round(driveState.oilTemp)} °C`;
    document.getElementById("driveLiveHpVal").textContent = `${driveState.running ? Math.round(liveCurve.hp) : 0} HP`;
    document.getElementById("driveLiveTqVal").textContent = `${driveState.running ? Math.round(liveCurve.torque) : 0} Nm`;
    document.getElementById("sessionEarned").textContent = `+${formatMoney(driveState.sessionMoney)}`;
    document.getElementById("sessionKm").textContent = `${driveState.sessionKm.toFixed(2)} km`;

    const heatRiskEl = document.getElementById("driveHeatRisk");
    const banner = document.getElementById("overheatBanner");
    if (driveState.coolantTemp > 114 || driveState.oilTemp > 135) {
      heatRiskEl.textContent = "KRİTİK!";
      heatRiskEl.style.color = "#ef4444";
      banner.classList.remove("hidden");
    } else if (driveState.coolantTemp > 105 || driveState.oilTemp > 125) {
      heatRiskEl.textContent = "YÜKSEK";
      heatRiskEl.style.color = "#f59e0b";
      banner.classList.add("hidden");
    } else {
      heatRiskEl.textContent = "DÜŞÜK";
      heatRiskEl.style.color = "#10b981";
      banner.classList.add("hidden");
    }

    const tcEl = document.getElementById("tractionAlert");
    if (driveState.wheelSpin) tcEl.classList.add("active");
    else tcEl.classList.remove("active");

    byId("tank").textContent = "Yakıt %" + Math.round(state.fuel);
    const fraction = driveState.rpm / specs.redline;
    shiftLights.forEach((lamp,i) => lamp.classList.toggle("lit", fraction > i/shiftLights.length));
  }

  /* ------------------------------------------------------------------------
     10. GELİŞTİRME EKRANI & STAGE YAZILIMLARI RENDER
     ------------------------------------------------------------------------ */
  let currentUpgradeFilter = "all";

  function canInstallStage(stageLvl, config) {
    if (stageLvl === 1) return true;
    if (stageLvl === 2) {
      return (config.upgrades.air_filter || 0) >= 2 &&
             (config.upgrades.downpipe || 0) >= 2 &&
             (config.upgrades.intercooler || 0) >= 2;
    }
    if (stageLvl === 3) {
      const hasTurboLvl = Math.max(
        config.upgrades.turbo || 0,
        config.upgrades.twin_turbo || 0,
        config.upgrades.hybrid_turbo || 0
      ) >= 3;
      return hasTurboLvl &&
             (config.upgrades.piston || 0) >= 3 &&
             (config.upgrades.injectors || 0) >= 3 &&
             (config.upgrades.ecu || 0) >= 2;
    }
    return false;
  }

  function renderUpgradesScreen() {
    const engineMeta = getActiveEngineMeta();
    const config = getActiveConfig();
    const stageContainer = document.getElementById("stageSoftwareSection");
    const grid = document.getElementById("upgradePartsGrid");

    stageContainer.innerHTML = "";
    if (currentUpgradeFilter === "all" || currentUpgradeFilter === "stage") {
      STAGE_DEFS.forEach((st) => {
        const installed = config.stage >= st.level;
        const unlocked = canInstallStage(st.level, config);
        const price = Math.round(st.baseCost * (1 + engineMeta.baseHp / 350));
        const card = document.createElement("div");
        card.className = "stage-card";
        card.innerHTML = `
          <div class="part-top">
            <div>
              <span class="eyebrow">ECU KALİBRASYONU</span>
              <h4 class="part-title">${st.name}</h4>
            </div>
            <span class="lvl-pill">${installed ? "YÜKLÜ" : `+${Math.round(st.hpBonus * 100)}% HP`}</span>
          </div>
          <p class="muted-text" style="margin:6px 0;">${st.desc}</p>
          <div class="part-stats" style="margin-bottom:8px;">
            <span class="spec-tag">+${Math.round(st.tqBonus * 100)}% Tork</span>
            <span class="spec-tag">+${st.boostAdd} bar</span>
            <span class="spec-tag">${st.reqText}</span>
          </div>
          <button class="btn ${installed ? "btn-ghost" : "btn-primary"} full-width" ${installed || !unlocked || state.money < price ? "disabled" : ""}>
            ${installed ? "✓ YAZILIM AKTİF" : !unlocked ? "🔒 DONANIM EKSİK" : `YÜKLE (${formatMoney(price)})`}
          </button>
        `;
        const btn = card.querySelector("button");
        btn.addEventListener("click", () => {
          if (installed || !unlocked || state.money < price) return;
          state.money -= price;
          config.stage = st.level;
          updateMissionProgress("upgrade", 1);
          saveState();
          updateHeaderAndGarageUI();
          renderUpgradesScreen();
          showToast(`⚡ ${st.name} başarıyla yüklendi!`);
        });
        stageContainer.appendChild(card);
      });
    }

    grid.innerHTML = "";
    if (currentUpgradeFilter === "stage") return;

    UPGRADE_CATEGORIES.forEach((cat) => {
      if (currentUpgradeFilter !== "all" && cat.group !== currentUpgradeFilter) return;

      const curLvl = config.upgrades[cat.id] || 0;
      const maxLvl = 10;
      const isMax = curLvl >= maxLvl;
      const price = Math.round(cat.baseCost * Math.pow(1.42, curLvl) * (0.75 + engineMeta.baseHp / 450));

      const card = document.createElement("div");
      card.className = "part-card";
      card.innerHTML = `
        <div class="part-top">
          <div>
            <span class="eyebrow">${cat.group.toUpperCase()}</span>
            <h4 class="part-title">${cat.name}</h4>
          </div>
          <span class="lvl-pill">SV. ${curLvl} / ${maxLvl}</span>
        </div>
        <div class="part-stats">
          <span class="spec-tag">+${(cat.hpPct * 100).toFixed(1)}% HP</span>
          <span class="spec-tag">+${(cat.tqPct * 100).toFixed(1)}% Tork</span>
          <span class="spec-tag">+${cat.limitBonus} HP Limit</span>
          ${cat.tempDelta ? `<span class="spec-tag">${cat.tempDelta > 0 ? "+" : ""}${Math.round(cat.tempDelta * 100)}% Isı</span>` : ""}
        </div>
        <button class="btn ${isMax ? "btn-ghost" : "btn-secondary"} full-width" ${isMax || state.money < price ? "disabled" : ""}>
          ${isMax ? "MAX SEVİYE (10/10)" : `GELİŞTİR (${formatMoney(price)})`}
        </button>
      `;

      const btn = card.querySelector("button");
      btn.addEventListener("click", () => {
        if (isMax || state.money < price) return;
        state.money -= price;
        config.upgrades[cat.id] = curLvl + 1;
        updateMissionProgress("upgrade", 1);
        saveState();
        updateHeaderAndGarageUI();
        renderUpgradesScreen();
        showToast(`🔩 ${cat.name} Seviye ${curLvl + 1} takıldı!`);
      });

      grid.appendChild(card);
    });
  }

  /* ------------------------------------------------------------------------
     11. MOTOR KATALOĞU VE KOLEKSİYON EKRANLARI
     ------------------------------------------------------------------------ */
  function initBrandFilter() {
    const select = document.getElementById("brandFilterSelect");
    const brands = [...new Set(ENGINES_DB.map((e) => e.brand))].sort();
    brands.forEach((b) => {
      const opt = document.createElement("option");
      opt.value = b;
      opt.textContent = b;
      select.appendChild(opt);
    });
  }

  function renderEnginesCatalog() {
    const query = (document.getElementById("engineSearchInput").value || "").toLowerCase().trim();
    const brand = document.getElementById("brandFilterSelect").value;
    const grid = document.getElementById("enginesCatalogGrid");
    grid.innerHTML = "";

    ENGINES_DB.forEach((eng) => {
      if (brand !== "ALL" && eng.brand !== brand) return;
      if (query && !(`${eng.brand} ${eng.name} ${eng.code} ${eng.layout} ${eng.baseHp}`).toLowerCase().includes(query)) {
        return;
      }

      const owned = state.ownedEngines.includes(eng.id);
      const equipped = state.activeEngineId === eng.id;
      const lockedSecret = eng.secret && state.prestige < 1 && !owned;

      const card = document.createElement("div");
      card.className = `engine-card ${equipped ? "equipped" : ""}`;
      card.innerHTML = `
        <div class="engine-top">
          <div>
            <span class="eyebrow">${eng.brand} • ${eng.year} • ${eng.code}</span>
            <h4 class="engine-title">${lockedSecret ? "🔒 GİZLİ HİPER MOTOR" : eng.name}</h4>
          </div>
          <span class="lvl-pill">${eng.baseHp} HP</span>
        </div>
        <div class="engine-specs">
          <span class="spec-tag">${eng.layout} (${eng.cyl} Sil.)</span>
          <span class="spec-tag">${eng.baseTq} Nm</span>
          <span class="spec-tag">${eng.asp}</span>
          <span class="spec-tag">Redline ${eng.redline}</span>
          <span class="spec-tag">${eng.fuel === "diesel" ? "Dizel" : "Benzin"}</span>
        </div>
        <button class="btn ${equipped ? "btn-primary" : owned ? "btn-secondary" : "btn-ghost"} full-width" ${equipped || lockedSecret || (!owned && state.money < eng.price) ? "disabled" : ""}>
          ${equipped ? "✓ TAKILI MOTOR" : lockedSecret ? "PRESTİJ SV. 1 GEREKLİ" : owned ? "MOTORA GEÇ" : `SATIN AL (${formatMoney(eng.price)})`}
        </button>
      `;

      const btn = card.querySelector("button");
      btn.addEventListener("click", () => {
        if (equipped || lockedSecret) return;
        if (!owned) {
          if (state.money < eng.price) return;
          state.money -= eng.price;
          state.ownedEngines.push(eng.id);
          state.engineConfigs[eng.id] = createDefaultEngineState(eng.id);
          showToast(`🎉 ${eng.brand} ${eng.name} garajınıza eklendi!`);
        }
        state.activeEngineId = eng.id;
        driveState.coolantTemp = 82;
        driveState.oilTemp = 86;
        driveState.currentBoost = 0;
        driveState.running = false;
        driveState.rpm = 0;
        driveState.speedMs = 0;
        driveState.gear = 0;
        saveState();
        updateHeaderAndGarageUI();
        renderEnginesCatalog();
        renderCollectionScreen();
      });

      grid.appendChild(card);
    });
  }

  function renderCollectionScreen() {
    const grid = document.getElementById("collectionGrid");
    document.getElementById("collectionCountBadge").textContent = `${state.ownedEngines.length} / ${ENGINES_DB.length} MOTOR`;
    grid.innerHTML = "";

    state.ownedEngines.forEach((id) => {
      const eng = ENGINES_DB.find((e) => e.id === id);
      if (!eng) return;
      const cfg = state.engineConfigs[id] || createDefaultEngineState(id);
      const sp = computeEngineSpecs(eng, cfg);

      const card = document.createElement("div");
      card.className = `engine-card ${state.activeEngineId === id ? "equipped" : ""}`;
      card.innerHTML = `
        <div class="engine-top">
          <div>
            <span class="eyebrow">${eng.brand} • ${eng.code}</span>
            <h4 class="engine-title">${eng.name}</h4>
          </div>
          <span class="lvl-pill">${sp.hp} HP</span>
        </div>
        <div class="engine-specs">
          <span class="spec-tag">${sp.torque} Nm</span>
          <span class="spec-tag">Max ${sp.topSpeedKmh} km/h</span>
          <span class="spec-tag">Stage ${cfg.stage}</span>
        </div>
      `;
      grid.appendChild(card);
    });
  }

  /* ------------------------------------------------------------------------
     12. GÖREVLER, BAŞARILAR, PRESTİJ VE ADMIN PANEL (1905)
     ------------------------------------------------------------------------ */
  function updateMissionProgress(type, amount) {
    state.missions.forEach((m) => {
      if (m.claimed || m.type !== type) return;
      if (type === "speed") {
        m.progress = Math.max(m.progress, amount);
      } else {
        m.progress += amount;
      }
    });
  }

  const contracts=[{name:"Atölye alışma testi",km:1,hp:0,reward:1800},{name:"Street geliştirme",km:3,hp:180,reward:4500},{name:"Sport kalibrasyonu",km:5,hp:250,reward:8500},{name:"Dayanıklılık projesi",km:8,hp:350,reward:15000},{name:"Race Engineering",km:12,hp:500,reward:30000}];
  function career(){if(!state.proCareer)state.proCareer={level:0,start:state.odometer};return state.proCareer;}
  function renderCareer(){const el=document.getElementById("careerPro");if(!el)return;const c=career(),v=contracts[c.level];if(!v){el.textContent="PRO KARIYER • Tüm projeler tamamlandı";return;}const km=Math.max(0,state.odometer-c.start),spec=computeEngineSpecs(),ready=km>=v.km&&spec.hp>=v.hp&&getActiveConfig().health>=75;el.innerHTML='<small>ATÖLYE KARİYERİ / '+(c.level+1)+' / '+contracts.length+'</small><h3>'+v.name+'</h3><progress max="'+v.km+'" value="'+Math.min(km,v.km)+'"></progress><p>'+km.toFixed(2)+' / '+v.km+' km • '+spec.hp+' / '+v.hp+' HP • Sağlık ≥ %75</p><button class="btn btn-primary" '+(ready?'':'disabled')+'> '+v.reward.toLocaleString("tr-TR")+' ₺ ÖDÜLÜ AL</button>';el.querySelector("button").onclick=()=>{if(!ready)return;state.money+=v.reward;c.level++;c.start=state.odometer;saveState();updateHeaderAndGarageUI();renderCareer();showToast("Kariyer projesi tamamlandı!")};}
  function renderMissionsAndAchievements() {
    renderCareer();
    const list = document.getElementById("missionsList");
    list.innerHTML = "";

    state.missions.forEach((m) => {
      const done = m.progress >= m.target;
      const pct = Math.min(100, Math.round((m.progress / m.target) * 100));
      const item = document.createElement("div");
      item.className = "mission-item";
      item.innerHTML = `
        <div style="flex:1;">
          <strong style="font-size:13px;">${m.title}</strong>
          <div class="muted-text" style="margin:3px 0 0;">İlerleme: ${Math.min(m.target, Number(m.progress.toFixed(1)))} / ${m.target} (%${pct})</div>
        </div>
        <button class="btn ${m.claimed ? "btn-ghost" : done ? "btn-primary" : "btn-secondary"}" ${m.claimed || !done ? "disabled" : ""}>
          ${m.claimed ? "✓ ALINDI" : done ? `ÖDÜLÜ AL (+${formatMoney(m.reward)})` : formatMoney(m.reward)}
        </button>
      `;
      const btn = item.querySelector("button");
      btn.addEventListener("click", () => {
        if (m.claimed || !done) return;
        m.claimed = true;
        state.money += m.reward;
        // Yeni görev üret
        m.target = Math.round(m.target * 1.8);
        m.progress = 0;
        m.reward = Math.round(m.reward * 1.6);
        m.claimed = false;
        saveState();
        updateHeaderAndGarageUI();
        renderMissionsAndAchievements();
        showToast("🏆 Görev ödülü alındı ve yeni hedef tanımlandı!");
      });
      list.appendChild(item);
    });

    const achGrid = document.getElementById("achievementsGrid");
    byId("recordsSummary").textContent=state.maxSpeedRecord+" km/h"+(state.bestZeroHundred?" · 0–100 / "+state.bestZeroHundred.toFixed(2)+" sn":"")+(state.bestRolling?" · 100–200 / "+state.bestRolling.toFixed(2)+" sn":"");
    achGrid.innerHTML = "";

    ACHIEVEMENTS_DB.forEach((a) => {
      const unlocked = state.achievements.includes(a.id);
      const div = document.createElement("div");
      div.className = `ach-card ${unlocked ? "unlocked" : ""}`;
      div.innerHTML = `
        <strong style="font-size:13px;">${unlocked ? "🏅" : "🔒"} ${a.title}</strong>
        <p class="muted-text" style="margin:4px 0 0;">${a.desc}</p>
      `;
      achGrid.appendChild(div);
    });
  }

  function checkAchievements(specs, config) {
    let newlyUnlocked = false;
    ACHIEVEMENTS_DB.forEach((a) => {
      if (!state.achievements.includes(a.id) && a.check(state, specs, config)) {
        state.achievements.push(a.id);
        newlyUnlocked = true;
        showToast(`🏅 Başarı Açıldı: ${a.title}!`);
      }
    });
    if (newlyUnlocked) saveState();
  }

  function checkOfflineEarnings() {
    const now = Date.now();
    const elapsedSec = Math.floor((now - (state.lastSaveTime || now)) / 1000);
    if (elapsedSec >= 60) {
      const cappedSec = Math.min(elapsedSec, 8 * 3600); // Maksimum 8 saat
      const specs = computeEngineSpecs();
      const kmEarned = Number(((cappedSec / 3600) * (35 + specs.hp * 0.08)).toFixed(1));
      const moneyEarned = Math.round(kmEarned * (120 + specs.hp * 0.9));

      state.odometer += kmEarned;
      state.money += moneyEarned;
      saveState();

      document.getElementById("offlineMoneyGain").textContent = `+${formatMoney(moneyEarned)}`;
      document.getElementById("offlineKmGain").textContent = `+${kmEarned} km otomatik test sürüşü`;
      document.getElementById("offlineModal").classList.remove("hidden");
    }
  }

  /* ------------------------------------------------------------------------
     13. EVENT LISTENERS VE ANA DÖNGÜ
     ------------------------------------------------------------------------ */
  function bindUIEvents() {
    // Alt Menü Navigasyonu
    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.dataset.target;
        document.querySelectorAll(".nav-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        document.querySelectorAll(".screen").forEach((s) => s.classList.remove("active"));
        document.getElementById(`screen-${target}`).classList.add("active");

        const main = document.querySelector(".main-viewport");
        main.classList.toggle("driving",target==="drive");
        main.scrollTop = 0;
        if (target==="garage" || target==="drive") {
          dockMotor(target);
          updateHeaderAndGarageUI();
        }
        if (target === "upgrades") renderUpgradesScreen();
        if (target === "engines") renderEnginesCatalog();
        if (target === "dyno") renderDynoScreen(false);
        if (target === "missions") renderMissionsAndAchievements();
        if (target === "collection") renderCollectionScreen();
      });
    });

    // Ses Aç/Kapat
    document.getElementById("btnAudioToggle").addEventListener("click", () => {
      const active = audioEngine.toggle();
      byId("audioIcon").firstElementChild.setAttribute("d",active ? "M16 8q4 4 0 8M19 5q7 7 0 14" : "M16 9l6 6m-6 0 6-6");
      byId("btnAudioToggle").setAttribute("aria-pressed",active);
      byId("mixToggle").textContent=active?"Sesi kapat":"Sesi aç";
      if(!audioEngine.ctx)showToast("Bu tarayıcı ses çıkışını açamadı.");
    });

    // Garaj Kontrolleri
    const toggleIgnition = () => {
      audioEngine.init();
      if(!driveState.running && state.fuel<=.05) return showToast("Garajdan yakıt doldur.");
      setLockedGas(false);
      driveState.running = !driveState.running;
      if (driveState.running) {
        driveState.rpm = getActiveEngineMeta().idle;
        audioEngine.playStarter();
        
      } else {
        driveState.gear = 0;
        showToast("🛑 Motor durduruldu.");
      }
      ignitionUI();
    };

    byId("holdGas").onclick=()=>{
      if(lockedGas)return setLockedGas(false);
      if(driveState.manualMode||driveState.brakePressed)return;
      if(!driveState.running)toggleIgnition();
      if(driveState.running)setLockedGas(true);
    };
    for(const id of ["testOpen","settingsOpen","transSwitch"]){
      byId(id).addEventListener("click",()=>setLockedGas(false));
    }
    document.getElementById("btnEngineStart").addEventListener("click", toggleIgnition);
    document.getElementById("btnDriveIgnition").addEventListener("click", toggleIgnition);

    document.getElementById("btnRevPulse").addEventListener("click", () => {
      audioEngine.init();
      if (!driveState.running) toggleIgnition();
      if (!driveState.running) return;
      driveState.revPulseTimer = 0.75;
    });

    let viewer3D;
    try {viewer3D=new window.EnginePro3D("engine3dCanvas");} catch(e){const old=document.getElementById("engine3dCanvas");old.replaceWith(old.cloneNode());viewer3D=new Engine3DViewer("engine3dCanvas");document.getElementById("proRenderTag").textContent="MEKANİK LAB / 2D";}
    bindPro();
    function dockMotor(target) {
      const drive = target==="drive";
      byId(drive ? "motorDock" : "engineCanvasWrapper").prepend(viewer3D.canvas);
      viewer3D.zoom = drive ? 1 : Number(byId("engineZoomSlider").value);
    }
    dockMotor("drive");
    const parts = byId("partsToggle");
    function syncParts() {
      parts.setAttribute("aria-pressed",viewer3D.exploded);
      parts.textContent=viewer3D.exploded ? "Birleştir" : "Parçalar";
      byId("btnExplodeView").textContent=viewer3D.exploded ? "BİRLEŞTİR" : "PARÇALARI AYIR";
    }
    for (const button of [parts,byId("btnExplodeView")]) {
      button.onclick=()=>{ viewer3D.exploded=!viewer3D.exploded; syncParts(); };
    }
    const switches = [byId("driveFlow"), byId("garageFlow")];
    for (const button of switches) {
      button.hidden = !viewer3D.gl;
      button.onclick=()=>{
        viewer3D.flow=!viewer3D.flow;
        switches.forEach(b=>b.setAttribute("aria-pressed",viewer3D.flow));
      };
    }
    byId("resetGame").onclick=()=>byId("resetDialog").showModal();
    byId("cancelReset").onclick=()=>byId("resetDialog").close();
    byId("confirmReset").onclick=()=>{
      resetting=true;
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {
        resetting=false;
        byId("resetDialog").close();
        return showToast("Kayıt silinemedi. Tarayıcı depolamasını kontrol et.");
      }
      location.reload();
    };
    // A reset in another tab must also stop that tab from restoring its old save.
    window.addEventListener("storage",e=>{
      if(e.key===STORAGE_KEY && e.newValue===null){
        resetting=true;
        location.reload();
      }
    });
    window.addEventListener("pagehide",saveState);
    document.addEventListener("visibilitychange",()=>{if(document.hidden) saveState()});

    document.getElementById("btnResetView").addEventListener("click", () => {
      viewer3D.rotY = -0.54;
      viewer3D.rotX = 0.27;
      viewer3D.zoom = 1.0;
      viewer3D.exploded = false;
      syncParts();
      document.getElementById("engineZoomSlider").value = "1";
    });

    document.getElementById("engineZoomSlider").addEventListener("input", (e) => {
      viewer3D.zoom = parseFloat(e.target.value);
    });

    // Bakım, Yakıt, Arıza Tespit ve Prestij
    document.getElementById("btnRefuel").addEventListener("click", () => {
      const cost = Math.round((100 - state.fuel) * 4);
      if (cost <= 0) return showToast("⛽ Depo zaten tam dolu.");
      if (state.money < cost) return showToast("❌ Yetersiz bakiye!");
      state.money -= cost;
      state.fuel = 100;
      saveState();
      updateHeaderAndGarageUI();
      showToast("⛽ Yakıt deposu dolduruldu.");
    });

    document.getElementById("btnRepair").addEventListener("click", () => {
      const cfg = getActiveConfig();
      const specs = computeEngineSpecs();
      const cost = Math.round((100 - cfg.health) * (45 + specs.hp * 0.25));
      if (cost <= 0) return showToast("🔧 Motor sağlığı %100 durumda.");
      if (state.money < cost) return showToast("❌ Yetersiz bakiye!");
      state.money -= cost;
      cfg.health = 100;
      driveState.coolantTemp = 84;
      driveState.oilTemp = 88;
      saveState();
      updateHeaderAndGarageUI();
      showToast("🔧 Motor revizyonu tamamlandı!");
    });

    document.getElementById("btnDiagnostics").addEventListener("click", () => {
      const cfg = getActiveConfig();
      const specs = computeEngineSpecs();
      const box = document.getElementById("diagnosticsBox");
      if (specs.hp > specs.safeLimitHp) {
        box.innerHTML = `<strong>⚠️ UYARI:</strong> Motor gücü (${specs.hp} HP), güvenli blok limitini (${specs.safeLimitHp} HP) aşıyor! Piston, Biyel Kolu ve Radyatör yükseltmesi önerilir.`;
      } else if (cfg.health < 75) {
        box.innerHTML = `<strong>🔧 BAKIM GEREKLİ:</strong> Segman ve yatak aşınması tespit edildi (%${Math.round(cfg.health)} sağlık).`;
      } else {
        box.innerHTML = `<strong>✅ OBD-II RAPORU:</strong> Turbo basıncı (${specs.boost} bar) stabil, enjektör ve ateşleme zamanlaması kusursuz.`;
      }
    });

    document.getElementById("btnPrestige").addEventListener("click", () => {
      const specs = computeEngineSpecs();
      if (specs.hp < 800) {
        return showToast("👑 Prestij atlamak için aktif motorunuzu en az 800 HP seviyesine ulaştırın!");
      }
      state.prestige += 1;
      state.money = 25000 + state.prestige * 15000;
      state.engineConfigs[state.activeEngineId] = createDefaultEngineState(state.activeEngineId);
      saveState();
      updateHeaderAndGarageUI();
      showToast(`👑 Tebrikler! Prestij Seviye ${state.prestige} oldunuz (+%${state.prestige * 5} kalıcı güç & gizli motorlar açıldı)!`);
    });

    // Sürüş Pedalları (Dokunmatik & Mouse)
    const bindHold = (el, key) => {
      const press = (e) => {
        e.preventDefault();
        audioEngine.init();
        setLockedGas(false);
        driveState[key] = true;
        el.classList.add("pressed");
      };
      const release = () => {
        driveState[key] = false;
        el.classList.remove("pressed");
      };
      el.addEventListener("pointerdown",e=>{
        if (e.button!==0) return;
        el.setPointerCapture(e.pointerId);
        if(key==="gasPressed" && !driveState.running) toggleIgnition();
        press(e);
      });
      for (const event of ["pointerup","pointercancel","lostpointercapture"]) el.addEventListener(event,release);
      el.addEventListener("contextmenu", e=>e.preventDefault());
      el.addEventListener("keydown",e=>{
        if(!e.repeat && (e.key===" " || e.key==="Enter")){
          if(key==="gasPressed" && !driveState.running) toggleIgnition();
          press(e);
        }
      });
      el.addEventListener("keyup",release);
      el.addEventListener("blur",()=>{if(!el.matches(":active"))release()});
    };

    bindHold(document.getElementById("btnGasPedal"), "gasPressed");
    bindHold(document.getElementById("btnBrakePedal"), "brakePressed");
    bindHold(document.getElementById("btnClutch"), "clutchPressed");

    document.getElementById("btnGearUp").addEventListener("click", () => {
      const maxG = getGearRatios(getActiveConfig()).length - 1;
      if (driveState.gear < maxG) {
        driveState.gear++;
        audioEngine.playBlowOff(driveState.currentBoost);
      }
    });

    document.getElementById("btnGearDown").addEventListener("click", () => {
      if (driveState.gear > 0) driveState.gear--;
    });

    const trans=byId("transSwitch");
    trans.onclick=()=>{
      driveState.manualMode=!driveState.manualMode;
      driveState.clutchPressed=false;
      trans.setAttribute("aria-pressed",driveState.manualMode);
      trans.textContent=driveState.manualMode ? "Manuel" : "Otomatik";
      document.querySelector(".manual").hidden=!driveState.manualMode;
    };

    // Geliştirme Kategori Filtreleri
    document.querySelectorAll("#upgradeCategoryFilter .filter-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        document.querySelectorAll("#upgradeCategoryFilter .filter-chip").forEach((c) => c.classList.remove("active"));
        chip.classList.add("active");
        currentUpgradeFilter = chip.dataset.cat;
        renderUpgradesScreen();
      });
    });

    // Motor Arama & Marka Filtresi
    document.getElementById("engineSearchInput").addEventListener("input", renderEnginesCatalog);
    document.getElementById("brandFilterSelect").addEventListener("change", renderEnginesCatalog);

    // Dyno Çalıştır
    document.getElementById("btnRunDyno").addEventListener("click", runDynoTest);

    // Çevrimdışı Modal Kapat
    document.getElementById("btnClaimOffline").addEventListener("click", () => {
      document.getElementById("offlineModal").classList.add("hidden");
      updateHeaderAndGarageUI();
    });

    // ADMIN PANEL (ŞİFRE: 1905)
    const adminModal = document.getElementById("adminModal");
    document.getElementById("btnAdminOpen").addEventListener("click", () => {
      adminModal.classList.remove("hidden");
      document.getElementById("adminPasswordInput").value = "";
      document.getElementById("adminErrorMsg").classList.add("hidden");
    });

    document.getElementById("btnAdminClose").addEventListener("click", () => {
      adminModal.classList.add("hidden");
    });

    document.getElementById("btnAdminLogin").addEventListener("click", () => {
      const val = document.getElementById("adminPasswordInput").value.trim();
      if (val === ADMIN_PASS) {
        document.getElementById("adminLoginView").classList.add("hidden");
        document.getElementById("adminControlsView").classList.remove("hidden");
        showToast("🛡️ Yönetici paneli kilidi açıldı!");
      } else {
        document.getElementById("adminErrorMsg").classList.remove("hidden");
      }
    });

    document.getElementById("admAdd100k").addEventListener("click", () => {
      state.money += 100000;
      saveState();
      updateHeaderAndGarageUI();
      showToast("💰 +100.000 ₺ hesabınıza eklendi.");
    });

    document.getElementById("admAdd10m").addEventListener("click", () => {
      state.money += 10000000;
      saveState();
      updateHeaderAndGarageUI();
      showToast("💰 +10.000.000 ₺ hesabınıza eklendi.");
    });

    document.getElementById("admUnlimitedGold").addEventListener("click", () => {
      state.money = 999999999;
      saveState();
      updateHeaderAndGarageUI();
      showToast("👑 Sınırsız altın / bakiye tanımlandı (999.999.999 ₺)!");
    });

    document.getElementById("admRepairCool").addEventListener("click", () => {
      const cfg = getActiveConfig();
      cfg.health = 100;
      state.fuel = 100;
      driveState.coolantTemp = 82;
      driveState.oilTemp = 86;
      saveState();
      updateHeaderAndGarageUI();
      showToast("❄️ Motor tamamen onarıldı, soğutuldu ve yakıt dolduruldu.");
    });

    document.getElementById("admUnlockAllEngines").addEventListener("click", () => {
      ENGINES_DB.forEach((e) => {
        if (!state.ownedEngines.includes(e.id)) {
          state.ownedEngines.push(e.id);
          state.engineConfigs[e.id] = createDefaultEngineState(e.id);
        }
      });
      saveState();
      updateHeaderAndGarageUI();
      renderEnginesCatalog();
      renderCollectionScreen();
      showToast("🔓 Tüm 56 motor ve gizli hiper motorlar açıldı!");
    });

    document.getElementById("admAddPrestige").addEventListener("click", () => {
      state.prestige += 5;
      saveState();
      updateHeaderAndGarageUI();
      showToast("👑 +5 Prestij seviyesi eklendi!");
    });

    return viewer3D;
  }

  // Service Worker Kaydı (GitHub Pages Uyumlu Göreli Yol)
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js", {updateViaCache:"none"}).catch(() => {});
    });
  }

  let ignitionShown;
  function ignitionUI(){
    if(ignitionShown===driveState.running) return;
    ignitionShown=driveState.running;
    byId("btnEngineStart").textContent=ignitionShown ? "DURDUR" : "ÇALIŞTIR";
    byId("btnDriveIgnition").classList.toggle("on",ignitionShown);
    byId("btnDriveIgnition").querySelector("span").textContent=ignitionShown ? "Durdur" : "Çalıştır";
  }
  const shiftLights=Array.from({length:32},()=>byId("proShift").appendChild(document.createElement("i")));

  // Başlatma
  initBrandFilter();
  const viewer3D = bindUIEvents();
  if(window.EngineRoad)window.EngineRoad.bind(raceHooks());
  bindSettings();
  checkOfflineEarnings();
  updateHeaderAndGarageUI();
  renderUpgradesScreen();
  renderEnginesCatalog();
  renderDynoScreen(false);
  renderMissionsAndAchievements();
  renderCollectionScreen();

  let lastFrame = performance.now();
  let saveAccumulator = 0;

  function mainLoop(now) {
    const dt = Math.max(0,Math.min(0.2, (now - lastFrame) / 1000));
    lastFrame = now;

    const steps=Math.max(1,Math.ceil(dt/.05));
    for(let i=0;i<steps;i++){
      stepSimulation(dt/steps);
      window.EngineRoad?.tick(dt/steps,driveState,getActiveEngineMeta(),byId("weatherSelect").value,byId("screen-drive").classList.contains("active"));
    }
    ignitionUI();
    const garage=byId("screen-garage").classList.contains("active");
    if (garage) {
      byId("garageWater").textContent=Math.round(driveState.coolantTemp)+" °C";
      byId("garageOil").textContent=Math.round(driveState.oilTemp)+" °C";
      byId("hudTempTag").textContent=byId("garageWater").textContent;
    }
    if (garage || (byId("screen-drive").classList.contains("active") && !byId("wide").matches("[aria-pressed=true]"))) {
      viewer3D.render(driveState.rpm,driveState.coolantTemp,driveState.running,
        getActiveEngineMeta(),getActiveConfig(),dt,driveState.oilTemp,driveState.load,driveState.currentBoost);
    }

    saveAccumulator += dt;
    if (saveAccumulator >= 5) {
      saveAccumulator = 0;
      updateHeaderAndGarageUI();
      if(document.getElementById("screen-missions").classList.contains("active"))renderCareer();
      saveState();
    }

    requestAnimationFrame(mainLoop);
  }

  requestAnimationFrame(mainLoop);
})();
