/**
 * Dr. Moses Mefe - Academic Portfolio Application Script
 * Department of Geomatics, Ahmadu Bello University, Zaria
 */

// ==========================================
// 1. DATA: PUBLICATIONS & RESEARCH REPOSITORY
// ==========================================
/*__PUB_DATA_START__*/
const publicationsData = [
  {
    "title": "Comparison of ionospheric bottomside profile parameters (B0 & B1) from FORMOSAT-7/COSMIC-2 radio occultation profiles with Digisonde and IRI-2020 model",
    "authors": "Iswariya, S., Panda, S. K., Haralambous, H., Moses, M., Paul, K. S., & Okoh, D",
    "journal": "Astrophysics and Space Science",
    "year": 2026,
    "date": "2026-09-22",
    "category": "ionosphere",
    "url": "https://doi.org/10.36956/eps.v5i1.3205",
    "kind": "Journal article",
    "citation": "Muniafu, W., Uluma, E., Lomotey, S. O., Tilahun, A. M., Mefe, M., Muriithi, J. K., Omondi, G., & Ndinya, B. (2026). Storm-time variability of GNSS-derived ionospheric VTEC over East Africa during four major geomagnetic storms of Solar Cycle 24. Earth and Planetary Science, 5(1), 75–92. A publication of NASS Publishing (indexed in GeoRef, Chemical Abstracts Service, Crossref, Google Scholar, and other international databases). ISSN: 2810-9732 (online). https://doi.org/10.36956/eps.v5i1.3205"
  },
  {
    "title": "Multi-scale characterization of ionospheric disturbances over East Africa during 17 March 2015 St. Patrick’s Day geomagnetic storm",
    "authors": "Uluma, E., Tilahun, A. M., Lomotey, S. O., Mefe, M., Muniafu, W., Muriithi, J. K., Adero, A., Okoh, D., & Ndinya, B",
    "journal": "Radio Science",
    "year": 2026,
    "date": "2026-08-18",
    "category": "remote-sensing",
    "url": "https://doi.org/10.1016/j.sciaf.2026.e03437",
    "kind": "Journal article",
    "citation": "Omada, F. O., Moses, M., Bala, A., & Abubakar, A. (2026). Benchmarking data fusion approaches for enhanced soil moisture mapping over Africa using GNSS-R. Scientific African, 33, e03437. A publication of Elsevier (indexed in Scopus, Web of Science, DOAJ, Inspec, Crossref, Google Scholar, and other international databases). ISSN: 2468-2276 (online). https://doi.org/10.1016/j.sciaf.2026.e03437"
  },
  {
    "title": "Trends in spatial databases and big data analytics for urban mobility and supply chain optimisation",
    "authors": "Usman, S. S., Moses, M., & Azua, S",
    "journal": "Journal of Geomatics and Environmental Research",
    "year": 2026,
    "date": "2026-06-30",
    "category": "ml",
    "url": "https://doi.org/10.5281/zenodo.21046494",
    "kind": "Journal article",
    "citation": "Moses, M. (2026). Development of a geospatial framework for soil moisture monitoring in Nigeria. Nigerian Research Journal of Engineering and Environmental Sciences, 11(1), 91–105. A publication of the Department of Chemical Engineering, Faculty of Engineering, University of Benin, Benin City, Nigeria (indexed in African Researchers’ Index, Google Scholar). ISSN: 2635-3342 (print), 2635-3350 (online). https://doi.org/10.5281/zenodo.21046494"
  },
  {
    "title": "Development of a geospatial framework for soil moisture monitoring in Nigeria",
    "authors": "Moses, M",
    "journal": "Nigerian Research Journal of Engineering and Environmental Sciences",
    "year": 2026,
    "date": "2026-06-30",
    "category": "remote-sensing",
    "url": "https://unilorinjoger.com/wp-content/uploads/2026/08/Usman-et-al-2026-Trends-in-Spatial-Databases-and-Big-Data-Analytics-for-Urban-Mobility-and-Supply-Chain-Optimisation-1.pdf",
    "kind": "Journal article",
    "citation": "Usman, S. S., Moses, M., & Azua, S. (2026). Trends in spatial databases and big data analytics for urban mobility and supply chain optimisation. Journal of Geomatics and Environmental Research, 1(1), 103–120. A publication of the Department of Surveying and Geoinformatics, Faculty of Environmental Sciences, University of Ilorin, Nigeria. ISSN: 2682-681X (print), 2705-4241 (online). https://unilorinjoger.com/wp-content/uploads/2026/08/Usman-et-al-2026-Trends-in-Spatial-Databases-and-Big-Data-Analytics-for-Urban-Mobility-and-Supply-Chain-Optimisation-1.pdf"
  },
  {
    "title": "Benchmarking data fusion approaches for enhanced soil moisture mapping over Africa using GNSS-R",
    "authors": "Omada, F. O., Moses, M., Bala, A., & Abubakar, A",
    "journal": "Scientific African",
    "year": 2026,
    "date": "2026-06-01",
    "category": "ml",
    "url": "https://doi.org/10.1134/S0016793226600062",
    "kind": "Journal article",
    "citation": "Iswariya, S., Moses, M., Okoh, D., Vivek, C.G. & Panda, S.K. (2026). Global characterization of bottomside ionospheric parameters (B0 and B1) using FORMOSAT-7/COSMIC-2 radio occultation observations and evaluation of IRI-2020 during Solar Cycle 25. Geomagnetism and Aeronomy, 66(1). A publication of Pleiades Publishing, Ltd., distributed by Springer Nature (indexed in Scopus, Web of Science, Crossref, Google Scholar, and other international databases). ISSN: 0016-7932 (print), 1555-645X (online). https://doi.org/10.1134/S0016793226600062"
  },
  {
    "title": "Global characterization of bottomside ionospheric parameters (B0 and B1) using FORMOSAT-7/COSMIC-2 radio occultation observations and evaluation of IRI-2020 during Solar Cycle 25",
    "authors": "Iswariya, S., Moses, M., Okoh, D., Vivek, C.G. & Panda, S.K",
    "journal": "Geomagnetism and Aeronomy",
    "year": 2026,
    "date": "2026-05-28",
    "category": "ionosphere",
    "url": "https://doi.org/10.1029/2025RS008497",
    "kind": "Journal article",
    "citation": "Uluma, E., Tilahun, A. M., Lomotey, S. O., Mefe, M., Muniafu, W., Muriithi, J. K., Adero, A., Okoh, D., & Ndinya, B. (2026). Multi-scale characterization of ionospheric disturbances over East Africa during 17 March 2015 St. Patrick’s Day geomagnetic storm. Radio Science, 61, e2025RS008497. A publication of the American Geophysical Union, published by Wiley, and co-sponsored by the International Union of Radio Science (indexed in Scopus, Web of Science – Science Citation Index Expanded, Inspec, Ei Compendex, Crossref, and Google Scholar). ISSN: 0048-6604 (print), 1944-799X (online). https://doi.org/10.1029/2025RS008497"
  },
  {
    "title": "Ionospheric response to the July 29, 2025 Kamchatka tsunami from multi-instrument measurements",
    "authors": "Moses, M., Biswas, T., Haralambous, H., and Paul, K. S",
    "journal": "Advances in Space Research",
    "year": 2026,
    "date": "2026-05-15",
    "category": "ionosphere",
    "url": "https://unilorinjoger.com/wp-content/uploads/2026/04/Moses-M-2026-Development-of-a-Geospatial-Machine-Learning-Solution-for-Soil-Moisture-Content-Prediction-over-Nigeria-2.pdf",
    "kind": "Journal article",
    "citation": "Moses, M. (2026). Development of a geospatial machine learning solution for soil moisture content prediction over Nigeria. Journal of Geomatics and Environmental Research, 9(1), 1–17. A publication of the Department of Surveying and Geoinformatics, University of Ilorin, Nigeria (indexed in Crossref, Google Scholar). ISSN: 2705-4241 (online). https://unilorinjoger.com/wp-content/uploads/2026/04/Moses-M-2026-Development-of-a-Geospatial-Machine-Learning-Solution-for-Soil-Moisture-Content-Prediction-over-Nigeria-2.pdf"
  },
  {
    "title": "Spatiotemporal analysis of water storage anomalies and drought in Nigeria from GRACE satellite data",
    "authors": "Bawa, S., Musa, A. A., Lukman, A., & Moses, M",
    "journal": "Nova Geodesia",
    "year": 2026,
    "date": "2026-05-05",
    "category": "remote-sensing",
    "url": "https://doi.org/10.55779/ng62618",
    "kind": "Journal article",
    "citation": "Bawa, S., Musa, A. A., Lukman, A., & Moses, M. (2026). Spatiotemporal analysis of water storage anomalies and drought in Nigeria from GRACE satellite data. Nova Geodesia, 6(2), 618. A publication of Transilvania Bioflux Publishing House (indexed in Scopus, DOAJ, Crossref, Google Scholar, and other international databases). ISSN: 2784-7688 (online). https://doi.org/10.55779/ng62618"
  },
  {
    "title": "Comparison of sporadic-E characteristics from coincident COSMIC-2 radio occultation and Digisonde observations",
    "authors": "Moses, M., Haralambous, H., Muniafu, W., Hegy, M., Maundu, N., and Kisembo, F",
    "journal": "Annals of Geophysic",
    "year": 2026,
    "date": "2026-04-28",
    "category": "ionosphere",
    "url": "https://doi.org/10.4401/ag-9470",
    "kind": "Journal article",
    "citation": "Moses, M., Haralambous, H., Muniafu, W., Hegy, M., Maundu, N., & Kisembo, F. (2026). Comparison of sporadic-E characteristics from coincident COSMIC-2 radio occultation and Digisonde observations. Annals of Geophysics, 69, SA219. A publication of the Istituto Nazionale di Geofisica e Vulcanologia (INGV) (indexed in Scopus, Web of Science – Science Citation Index Expanded, GeoRef, DOAJ, and Crossref). ISSN: 1593-5213 (online), 2037-416X (print). https://doi.org/10.4401/ag-9470"
  },
  {
    "title": "Development of a geospatial machine learning solution for soil moisture content prediction over Nigeria",
    "authors": "Moses, M",
    "journal": "Journal of Geomatics and Environmental Research",
    "year": 2026,
    "date": "2026-04-18",
    "category": "ml",
    "url": "https://doi.org/10.1016/j.asr.2026.03.044",
    "kind": "Journal article",
    "citation": "Moses, M., Biswas, T., Haralambous, H., & Paul, K. S. (2026). Ionospheric response to the July 29, 2025 Kamchatka tsunami from multi-instrument measurements. Advances in Space Research, 77(10), 10304–10319. A publication of Elsevier on behalf of COSPAR (Committee on Space Research) (indexed in Scopus, Web of Science – Science Citation Index Expanded, Inspec, and NASA ADS). ISSN: 0273-1177 (print), 1879-1948 (online). https://doi.org/10.1016/j.asr.2026.03.044"
  },
  {
    "title": "Storm-time variability of GNSS-derived ionospheric VTEC over East Africa during four major geomagnetic storms of Solar Cycle 24",
    "authors": "Muniafu, W., Uluma, E., Lomotey, S. O., Tilahun, A. M., Mefe, M., Muriithi, J. K., Omondi, G., & Ndinya, B",
    "journal": "Earth and Planetary Science",
    "year": 2026,
    "date": "2026-04-10",
    "category": "gnss",
    "url": "https://doi.org/10.1063/5.0294337",
    "kind": "Journal article",
    "citation": "Uga, C. I., Moses, M., Uluma, E., Shogile, K., & Muniafu, W. (2026). Regime-dependent predictability of high-latitude ionospheric TEC: A comparative machine learning study. Physics of Plasmas, 33(1). A publication of AIP Publishing / American Institute of Physics (indexed in Scopus, Web of Science – Science Citation Index Expanded, Inspec). ISSN: 1070-664X (print), 1089-7674 (online). https://doi.org/10.1063/5.0294337"
  },
  {
    "title": "Ionospheric Disturbances Induced",
    "authors": "the 29 July 2025 Kuril–Kamchatka Earthquake: Multi-Instrument Observations and Analysis by Paul, K. S., Biswas, T., Haralambous, H., & Moses, M",
    "journal": "Journal of Geophysical Research: Space Physics",
    "year": 2026,
    "date": "2026-02-05",
    "category": "remote-sensing",
    "url": "https://doi.org/10.1016/j.asr.2025.10.074",
    "kind": "Journal article",
    "citation": "Moses, M., Haralambous, H., Paul, K. S., & Panda, S. K. (2026). Altitudinal comparison between FORMOSAT-7/COSMIC-2 and digisonde bottomside electron density profiles matched at the F2-peak. Advances in Space Research, 77(2), 2522-2542. A publication of Elsevier on behalf of COSPAR (Committee on Space Research) (indexed in Scopus, Science Citation Index Expanded, Inspec, NASA ADS). ISSN: 0273-1177. https://doi.org/10.1016/j.asr.2025.10.074"
  },
  {
    "title": "Regime-dependent predictability of high-latitude ionospheric TEC: A comparative machine learning study",
    "authors": "Uga, C. I., Moses, M., Uluma, E., Shogile, K., & Muniafu, W",
    "journal": "Physics of Plasmas",
    "year": 2026,
    "date": "2026-01-23",
    "category": "ml",
    "url": "https://doi.org/10.1016/j.asr.2025.09.083",
    "kind": "Journal article",
    "citation": "Paul, K. S., Haralambous, H., Moses, M., & Panda, S. K. (2026). Global accuracy assessment of ionospheric F2 peak characteristics based on coincident-colocated COSMIC-2 RO and Digisonde measurements: A three-year period analysis (2020–2022). Advances in Space Research, 77(1), 1166-1185. A publication of Elsevier on behalf of COSPAR (indexed in Scopus, Science Citation Index Expanded, Inspec, NASA ADS). ISSN: 0273-1177. https://doi.org/10.1016/j.asr.2025.09.083"
  },
  {
    "title": "Altitudinal comparison between FORMOSAT-7/COSMIC-2 and digisonde bottomside electron density profiles matched at the F2-peak",
    "authors": "Moses, M., Haralambous, H., Paul, K. S., & Panda, S. K",
    "journal": "Advances in Space Research",
    "year": 2026,
    "date": "2026-01-15",
    "category": "ionosphere",
    "url": "https://doi.org/10.1029/2025JA034646",
    "kind": "Journal article",
    "citation": "Paul, K. S., Biswas, T., Haralambous, H., & Moses, M. (2026). Ionospheric Disturbances Induced by the 29 July 2025 Kuril–Kamchatka Earthquake: Multi-Instrument Observations and Analysis. Journal of Geophysical Research: Space Physics, 131(1), e2025JA034646. A publication of American Geophysical Union (AGU)/Wiley (indexed in Web of Science–Science Citation Index Expanded, Scopus, Inspec, GeoRef). ISSN: 2169-9402. https://doi.org/10.1029/2025JA034646"
  },
  {
    "title": "Global accuracy assessment of ionospheric F2 peak characteristics based on coincident-colocated COSMIC-2 RO and Digisonde measurements: A three-year period analysis (2020–2022)",
    "authors": "Paul, K. S., Haralambous, H., Moses, M., & Panda, S. K",
    "journal": "Advances in Space Research",
    "year": 2026,
    "date": "2026-01-01",
    "category": "ionosphere",
    "url": "https://doi.org/10.1007/s12648-025-03734-6",
    "kind": "Journal article",
    "citation": "Uluma, E., Lomotey, S. O., Bankole, F. J., Nguessan, K., Muniafu, W., Mefe, M., Uga, C. I., Omondi, G., Were, A., & Ndinya, B. (2026). Investigation of ionospheric irregularities during the severe geomagnetic storm of 10–11 May 2024. Indian Journal of Physics, 100, 1-19. A publication of Springer Science+Business Media on behalf of the Indian Association for the Cultivation of Science (indexed in Web of Science, Scopus, Astrophysics Data System, INSPIRE-HEP). ISSN: 0973-1458; E-ISSN: 0974-9845. https://doi.org/10.1007/s12648-025-03734-6"
  },
  {
    "title": "Investigation of ionospheric irregularities during the severe geomagnetic storm of 10–11 May 2024",
    "authors": "Uluma, E., Lomotey, S. O., Bankole, F. J., Nguessan, K., Muniafu, W., Mefe, M., Uga, C. I., Omondi, G., Were, A., & Ndinya, B",
    "journal": "Indian Journal of Physics",
    "year": 2026,
    "date": "2026-01-01",
    "category": "ionosphere",
    "url": "https://unilorinjoger.com/wp-content/uploads/2025/12/Moses-2025-Mapping-Climatological-Trends-in-Soil-Moisture-Variability-Across-Nigeria.pdf",
    "kind": "Journal article",
    "citation": "Moses, M. (2025). Mapping Climatological Trends in Soil Moisture Variability Across Nigeria. Journal of Geomatics and Environmental Research, 8(2), pp.125–141. A publication of Department of Surveying and Geoinformatics, Faculty of Environmental Sciences, University of Ilorin, Nigeria. https://unilorinjoger.com/wp-content/uploads/2025/12/Moses-2025-Mapping-Climatological-Trends-in-Soil-Moisture-Variability-Across-Nigeria.pdf"
  },
  {
    "title": "Mapping Climatological Trends in Soil Moisture Variability Across Nigeria",
    "authors": "Moses, M",
    "journal": "Journal of Geomatics and Environmental Research",
    "year": 2025,
    "date": "2025-12-20",
    "category": "remote-sensing",
    "url": "https://doi.org/10.1029/2025JA034243",
    "kind": "Journal article",
    "citation": "Biswas, T., Moses, M., Haralambous, H., & Mostafa, Md. G. (2025). Insights Into Seismic-Induced Ionospheric Perturbation Following the 2025 Myanmar Earthquake. Journal of Geophysical Research: Space Physics, 130(11), e2025JA034243. A publication of American Geophysical Union (AGU)/Wiley (indexed in Web of Science–Science Citation Index Expanded, Scopus, Inspec, GeoRef). ISSN: 2169-9402. https://doi.org/10.1029/2025JA034243"
  },
  {
    "title": "Insights Into Seismic-Induced Ionospheric Perturbation Following the 2025 Myanmar Earthquake",
    "authors": "Biswas, T., Moses, M., Haralambous, H., & Mostafa, Md. G",
    "journal": "Journal of Geophysical Research: Space Physics",
    "year": 2025,
    "date": "2025-11-17",
    "category": "ionosphere",
    "url": "https://doi.org/10.1007/s10509-025-04490-z",
    "kind": "Journal article",
    "citation": "Iswariya, S., Panda, S. K., Haralambous, H., Moses, M., Paul, K. S., & Okoh, D. (2025). Comparison of ionospheric bottomside profile parameters (B0 & B1) from FORMOSAT-7/COSMIC-2 radio occultation profiles with Digisonde and IRI-2020 model. Astrophysics and Space Science, 370(97). A publication of Springer Nature (indexed in Scopus, Science Citation Index Expanded, Inspec, ADS). ISSN: 0004-640X. https://doi.org/10.1007/s10509-025-04490-z"
  },
  {
    "title": "Effects of the October 2024 storm over the global ionosphere",
    "authors": "Paul, K. S., Haralambous, H., Moses, M., & Tripathi, S. C",
    "journal": "Remote Sensing",
    "year": 2025,
    "date": "2025-07-07",
    "category": "ionosphere",
    "url": "https://doi.org/10.3390/rs17132329",
    "kind": "Journal article",
    "citation": "Paul, K. S., Haralambous, H., Moses, M., & Tripathi, S. C. (2025). Effects of the October 2024 Storm over the Global Ionosphere. Remote Sensing, 17(13), 2329. A publication of MDPI (indexed in Scopus, Science Citation Index Expanded, DOAJ, Inspec, GeoRef). ISSN: 2072-4292. https://doi.org/10.3390/rs17132329"
  },
  {
    "title": "Machine learning-based calibration of satellite data for accurate soil moisture monitoring using the ISMN stations in Nigeria",
    "authors": "Moses, M",
    "journal": "Nigerian Journal of Environmental Sciences and Technology. A Publication of Faculty of Environmental Sciences, University of Benin, Nigeria, ISSN: 2734-2603",
    "year": 2025,
    "date": "2025-03-01",
    "category": "ml",
    "url": "https://nijest.com/wp-content/uploads/2025/04/125-136_20_Vol.-9-No.-1_NIJEST.pdf",
    "kind": "Journal article",
    "citation": "Moses, M. (2025). Machine Learning-Based Calibration of Satellite Data for Accurate Soil Moisture Monitoring using the ISMN stations in Nigeria. Nigerian Journal of Environmental Sciences and Technology, 9(1), pp. 125-136. A Publication of Faculty of Environmental Sciences, University of Benin, Nigeria, ISSN: 2734-2603. https://nijest.com/wp-content/uploads/2025/04/125-136_20_Vol.-9-No.-1_NIJEST.pdf"
  },
  {
    "title": "Effects of the Mother’s Day superstorm (10–11 May 2024) over the global ionosphere",
    "authors": "Paul, K. S., Moses, M., Haralambous, H., & Oikonomou, C",
    "journal": "Remote Sensing",
    "year": 2025,
    "date": "2025-02-28",
    "category": "ionosphere",
    "url": "https://doi.org/10.3390/rs17050859",
    "kind": "Journal article",
    "citation": "Paul, K. S., Moses, M., Haralambous, H., & Oikonomou, C. (2025). Effects of the Mother’s Day Superstorm (10–11 May 2024) over the Global Ionosphere. Remote Sensing, 17(5), 859. A publication of MDPI (indexed in SCOPUS, Science Citation Index Expanded, DOAJ), ISSN: 2072-4292. https://doi.org/10.3390/rs17050859"
  },
  {
    "title": "Investigation of the ionospheric response on Mother’s Day 2024 geomagnetic superstorm over the European sector",
    "authors": "Paul, K. S., Haralambous, H., Moses, M., Oikonomou, C., Potirakis, S. M., Bergeot, N., & Chevalier, J. M",
    "journal": "Atmosphere",
    "year": 2025,
    "date": "2025-02-05",
    "category": "ionosphere",
    "url": "https://doi.org/10.3390/ATMOS16020180",
    "kind": "Journal article",
    "citation": "Paul, K. S., Haralambous, H., Moses, M., Oikonomou, C., Potirakis, S. M., Bergeot, N., & Chevalier, J. M. (2025). Investigation of the Ionospheric Response on Mother’s Day 2024 Geomagnetic Superstorm over the European Sector. Atmosphere, 16(2), 180. A publication of MDPI (indexed in SCOPUS, Science Citation Index Expanded, DOAJ), ISSN: 2073-4433. https://doi.org/10.3390/ATMOS16020180"
  },
  {
    "title": "Ionospheric total electron content forecasting at a low-latitude Indian location using a bi-long short-term memory deep learning approach",
    "authors": "Vankadara, R. K., Moses, M., Siddiqui, M. I. H., Ansari, K., and Panda, S. K",
    "journal": "IEEE Transactions on Plasma Science",
    "year": 2023,
    "date": "2023-11-07",
    "category": "ml",
    "url": "https://doi.org/10.1109/TPS.2023.3325457",
    "kind": "Journal article",
    "citation": "Vankadara, R. K., Moses, M., Siddiqui, M. I. H., Ansari, K., & Panda, S. K. (2023). Ionospheric Total Electron Content Forecasting at a Low-Latitude Indian Location Using a Bi-Long Short-Term Memory Deep Learning Approach. IEEE Transactions on Plasma Science, 51(11), 3373-3383. .A publication of IEEE (indexed in SCOPUS, Science Citation Index Expanded, and INSPEC), ISSN: 0093-3813; eISSN: 1939-9375. https://doi.org/10.1109/TPS.2023.3325457"
  },
  {
    "title": "Evaluation of GNSS radio occultation technology for meteorological and climate applications over Nigeria",
    "authors": "Moses, M., Ibrahim, U.S., & Akomolafe E.A",
    "journal": "Nigerian Journal of Environmental Sciences and Technology (NIJEST). A Publication of Faculty of Environmental Sciences, University of Benin, Nigeria, ISSN: 2734-2603",
    "year": 2023,
    "date": "2023-10-09",
    "category": "gnss",
    "url": "https://nijest.com/wp-content/uploads/2024/01/461_484_0421_Vol.-7-No.-3_NIJEST.pdf",
    "kind": "Journal article",
    "citation": "Moses, M., Ibrahim, U.S., & Akomolafe E.A. (2023). Evaluation of GNSS Radio Occultation Technology for Meteorological and Climate Applications over Nigeria. Nigerian Journal of Environmental Sciences and Technology (NIJEST), 7(3), 461–484. A Publication of Faculty of Environmental Sciences, University of Benin, Nigeria, ISSN: 2734-2603. https://nijest.com/wp-content/uploads/2024/01/461_484_0421_Vol.-7-No.-3_NIJEST.pdf"
  },
  {
    "title": "Ionospheric scintillation characteristics over Indian region from latitudinally-aligned geodetic GPS observations",
    "authors": "Panda, S.K., Moses, M., Ansari, K. and Walo, J",
    "journal": "Earth Science Informatics",
    "year": 2023,
    "date": "2023-08-09",
    "category": "gnss",
    "url": "https://doi.org/10.1007/s12145-023-01070-z",
    "kind": "Journal article",
    "citation": "Panda, S.K., Moses, M., Ansari, K. and Walo, J. (2023). Ionospheric scintillation characteristics over Indian region from latitudinally-aligned geodetic GPS observations. Earth Science Informatics, 16, 2675-2691.  A publication of Springer-Verlag GmbH Germany (indexed in SCOPUS, Science Citation Index Expanded), ISSN: 1865-0481. https://doi.org/10.1007/s12145-023-01070-z"
  },
  {
    "title": "Ionospheric TEC forecasting over an Indian low-latitude location using long short-term memory (LSTM) deep learning network",
    "authors": "Reddybattula, K. D., Nelapudi, L. S., Moses, M., Devanaboyina, V. R., Ali, M. A., Jamjareegulgarn, P., and Panda, S. K",
    "journal": "Universe",
    "year": 2022,
    "date": "2022-10-27",
    "category": "ml",
    "url": "https://doi.org/10.1007/s12145-022-00863-y",
    "kind": "Journal article",
    "citation": "Moses, M., Panda, S.K., Dodo, J.D., Ojigi, L.M., & Lawal, K. (2022). Assessment of long-term impact of solar activity on the ionosphere over an African equatorial GNSS station. Earth Science Informatics, 15(4), 2109–2117. A publication of Springer-Verlag GmbH Germany (indexed in SCOPUS and Science Citation Index Expanded), ISSN: 1865-0481. https://doi.org/10.1007/s12145-022-00863-y"
  },
  {
    "title": "Geospatial assessment and mapping of suitable sites for a utility-scale solar PV farm in Akure South, Ondo State, Nigeria",
    "authors": "Nzelibe, I. U., Ojediran, D. D., and Moses, M",
    "journal": "Geomatics and Environmental Engineering",
    "year": 2022,
    "date": "2022-10-18",
    "category": "remote-sensing",
    "url": "https://doi.org/10.3390/universe8110562",
    "kind": "Journal article",
    "citation": "Reddybattula, K. D., Nelapudi, L. S., Moses, M., Devanaboyina, V. R., Ali, M. A., Jamjareegulgarn, P., and Panda, S. K. (2022). Ionospheric TEC Forecasting over an Indian Low Latitude Location Using Long Short-Term Memory (LSTM) Deep Learning Network. Universe, 8(11), 562. A publication of MDPI (indexed in SCIE, SCOPUS, DOAJ), ISSN: 2218-1997. https://doi.org/10.3390/universe8110562"
  },
  {
    "title": "An appraisal of the ECMWF Reanalysis5 (ERA5) model in estimating and monitoring atmospheric water vapour variability over Nigeria",
    "authors": "Bawa, S., Isioye, O. A., Moses, M., and Abdulmumin, L",
    "journal": "Geodesy and Cartography",
    "year": 2022,
    "date": "2022-10-04",
    "category": "gnss",
    "url": "https://doi.org/10.3846/gac.2022.14777",
    "kind": "Journal article",
    "citation": "Bawa, S., Isioye, O. A., Moses, M., and Abdulmumin, L. (2022). An Appraisal of the Ecmwf Reanalysis5 (Era5) Model in Estimating and Monitoring Atmospheric Water Vapour Variability Over Nigeria. Geodesy and Cartography,, 48(3), 150–159. A publication of Vilnius Gediminas Technical University (indexed in SCOPUS, SCA), ISSN: 2029-6991 / eISSN: 2029-7009. https://doi.org/10.3846/gac.2022.14777"
  },
  {
    "title": "Assessment of long-term impact of solar activity on the ionosphere over an African equatorial GNSS station",
    "authors": "Moses, M., Panda, S.K., Dodo, J.D. Ojigi, L.M., Lawal, K",
    "journal": "Earth Science Informatics",
    "year": 2022,
    "date": "2022-09-08",
    "category": "gnss",
    "url": "https://doi.org/10.7494/geom.2022.16.4.79",
    "kind": "Journal article",
    "citation": "Nzelibe, I. U., Ojediran, D. D., and Moses, M. (2022). Geospatial Assessment and Mapping of Suitable Sites for a Utility-scale Solar PV Farm in Akure South, Ondo State, Nigeria. Geomatics and Environmental Engineering, 16(4), 79–101. https://doi.org/10.7494/geom.2022.16.4.79"
  },
  {
    "title": "Monitoring the short-term variations in the stability of the Nigerian GNSS CORS diurnal coordinates",
    "authors": "Moses, M., Bawa, S., Nzelibe, I. U., Akomolafe, E. A., and Samson, B",
    "journal": "Nigerian Journal of Environmental Sciences and Technology (NIJEST). A Publication of Faculty of Environmental Sciences, University of Benin, Nigeria, ISSN: 2734-2603",
    "year": 2021,
    "date": "2021-10-31",
    "category": "gnss",
    "url": "https://nijest.com/vol-5-no-2-october-2021/",
    "kind": "Journal article",
    "citation": "Moses, M., Bawa, S., Nzelibe, I.U., Akomolafe, E.A., & Samson, B. (2021). Monitoring the short - term variations in the stability of the Nigerian GNSS CORS diurnal coordinates. Nigerian Journal of Environmental Sciences and Technology (NIJEST), 5(2), 545–554.  A Publication of Faculty of Environmental Sciences, University of Benin, Nigeria, ISSN: 2734-2603. https://nijest.com/vol-5-no-2-october-2021/"
  },
  {
    "title": "Assessment of IRI-2016 hmF2 model options with digisonde, COSMIC and ISR observations for low and high solar flux conditions",
    "authors": "Huang, H., Moses, M., Volk, A.E., Elezz O.A., Kassamba, A.A., and Bilitza, D",
    "journal": "Advances in Space Research",
    "year": 2021,
    "date": "2021-09-01",
    "category": "ionosphere",
    "url": "https://www.sajg.org.za/index.php/sajg/article/download/749/402",
    "kind": "Journal article",
    "citation": "Moses, M., Dodo, J.D., Ojigi, L.M., & Lawal, K. (2021). Regional ionospheric total electron content over Africa from ground-based GNSS observations. South African Journal of Geomatics, 10(1), 17-30. A publication of the South African Geomatics Institute (indexed in science citation index), ISSN: 2225-8531. https://www.sajg.org.za/index.php/sajg/article/download/749/402"
  },
  {
    "title": "Assessment of IRI-2016 hmF2 model predictions with COSMIC observations over the African region",
    "authors": "Moses, M., Bilitza, D., Panda, S.K., and Ochonogor, B.L",
    "journal": "Advances in Space Research",
    "year": 2021,
    "date": "2021-09-01",
    "category": "ionosphere",
    "url": "https://doi.org/10.1016/j.asr.2021.01.033",
    "kind": "Journal article",
    "citation": "Huang, H., Moses, M., Volk, A.E., Elezz O.A., Kassamba, A.A., & Bilitza, D. (2021). Assessment of IRI-2016 hmF2 model options with digisonde, COSMIC and ISR observations for low and high solar flux conditions. Advances in Space Research, 68(5), 2093-2103. A publication of the Committee on Space Research (COSPAR) (indexed in SCOPUS, Science Citation Index), ISSN: 0273-1177. https://doi.org/10.1016/j.asr.2021.01.033"
  },
  {
    "title": "Regional ionospheric total electron content over Africa from ground-based GNSS observations",
    "authors": "Moses, M., Dodo, J.D., Ojigi, L.M., Lawal, K",
    "journal": "South African Journal of Geomatics",
    "year": 2021,
    "date": "2021-02-15",
    "category": "gnss",
    "url": "https://doi.org/10.1016/j.actaastro.2020.12.005",
    "kind": "Journal article",
    "citation": "Panda, S.K., Haralambous, H., Moses, M., Dabbakuti, J.R.K.K., & Tariku, Y.A. (2021). Ionospheric and plasmaspheric electron contents from space-time collocated digisonde, COSMIC, and GPS observations and model assessments. Acta Astronautica, 179, 619-635. A publication of the International Academy of Astronautics (IAA) (indexed in SCOPUS, BIOSIS Citation Index), ISSN: 0094-5765. https://doi.org/10.1016/j.actaastro.2020.12.005"
  },
  {
    "title": "Ionospheric and plasmaspheric electron contents from space-time collocated digisonde, COSMIC, and GPS observations and model assessments",
    "authors": "Panda, S.K., Haralambous, H., Moses, M., Dabbakuti, J.R.K.K., and Tariku, Y",
    "journal": "Acta Astronautica",
    "year": 2021,
    "date": "2021-02-01",
    "category": "ionosphere",
    "url": "https://doi.org/10.1016/j.asr.2020.10.029",
    "kind": "Journal article",
    "citation": "Moses, M., Bilitza, D., Panda, S.K., & Ochonogor, B.L. (2021). Assessment of IRI-2016 hmF2 model predictions with COSMIC observations over the African region. Advances in Space Research, 68(5), 2115-2123. A publication of the Committee on Space Research (COSPAR) (indexed in SCOPUS, Science Citation Index), ISSN: 0273-1177. https://doi.org/10.1016/j.asr.2020.10.029"
  },
  {
    "title": "Regional TEC modelling over Africa using deep structured supervised neural network",
    "authors": "Moses, M., Dodo, J.D., Ojigi, L.M., Lawal, K",
    "journal": "Geodesy and Geodynamics",
    "year": 2020,
    "date": "2020-09-01",
    "category": "ionosphere",
    "url": "https://doi.org/10.1016/j.geog.2020.05.004",
    "kind": "Journal article",
    "citation": "Moses, M., Dodo, J. D., Ojigi, L. M., & Lawal, K. (2020). Regional TEC modelling over Africa using deep structured supervised neural network. Geodesy and Geodynamics, 11(5), 367–375. A publication of Institute of Seismology, China Earthquake Administration, Science Press. (indexed in Scopus, DOAJ, INSPEC), ISSN: 1674-9847; E-ISSN: 2589-0573. https://doi.org/10.1016/j.geog.2020.05.004"
  },
  {
    "title": "Ionospheric electron density characteristics over Africa from FORMOSAT-3/COSMIC radio occultation",
    "authors": "Moses, M., Panda, S.K., Sharma, S. K., Dodo, J. D., Ojigi, L. M., and Lawal, K",
    "journal": "Astrophysics and Space Science",
    "year": 2020,
    "date": "2020-07-13",
    "category": "ionosphere",
    "url": "https://doi.org/10.1007/s10509-020-03833-2",
    "kind": "Journal article",
    "citation": "Moses, M., Panda, S.K., Sharma, S.K., Dodo, J.D., Ojigi, L.M., & Lawal, K. (2020). Ionospheric electron density characteristics over Africa from FORMOSAT-3/COSMIC radio occultation. Astrophysics and Space Science, 365(7), Article:116. A publication of Springer (indexed in SCOPUS, Science Citation Index), ISSN: 0004-640X. https://doi.org/10.1007/s10509-020-03833-2"
  },
  {
    "title": "Assessing the impact of variations in atmospheric water vapour content over Nigeria from GNSS measurements",
    "authors": "Isioye, O.A., Combrinck, L., Botai, J.O., Moses, M",
    "journal": "South African Journal of Geomatics",
    "year": 2019,
    "date": "2019-03-01",
    "category": "gnss",
    "url": "http://dx.doi.org/10.4314/sajg.v8i1.3",
    "kind": "Journal article",
    "citation": "Isioye, O.A., Combrinck, L., Botai, J.O., & Moses, M. (2019). Assessing the impact of variations in atmospheric water vapour content over Nigeria from GNSS measurements. South African Journal of Geomatics, 8(1), 30-56. A publication of the South African Geomatics institute (covered by science citation index), ISSN: 2225-8531. http://dx.doi.org/10.4314/sajg.v8i1.3"
  },
  {
    "title": "Spatio-temporal and solar activity variation of ionospheric total electron content over the Nigerian GNSS CORS",
    "authors": "Moses, M., Dodo, J. D., and Ojigi, L. M",
    "journal": "Nigerian Journal of Geodesy",
    "year": 2018,
    "date": "2018-10-01",
    "category": "gnss",
    "url": "https://isgindia.org/wp-content/uploads/2018/05/Pap_3_JoG_Vol_1_No2_April_2018.pdf",
    "kind": "Journal article",
    "citation": "Isioye, O.A., Moses, M., Isa, F.M., & Bojude, M. (2018). A comparative analysis of the performance of GNSS permanent receivers at the Centre for Geodesy and Geodynamics, Nigeria. Journal of Geomatics, 12(1), 21-34. A publication of the Indian Society of Geomatics, ISSN:0976–1330. https://isgindia.org/wp-content/uploads/2018/05/Pap_3_JoG_Vol_1_No2_April_2018.pdf"
  },
  {
    "title": "A comparative analysis of the performance of GNSS permanent receivers at the Centre for Geodesy and Geodynamics, Nigeria",
    "authors": "Isioye, O. A., Moses, M., Isa, F. M., and Bojude, M",
    "journal": "Journal of Geomatics",
    "year": 2018,
    "date": "2018-04-01",
    "category": "gnss",
    "url": "",
    "kind": "Journal article",
    "citation": "Moses, M., Dodo, J.D., & Ojigi, L.M. (2018). Spatio-temporal and solar activity variation of ionospheric total electron content over the Nigerian GNSS CORS. Nigerian Journal of Geodesy 2(1), 109-134. A publication of the Nigerian Association of Geodesy/University of Port Harcourt, ISSN: 2651-6098"
  },
  {
    "title": "A comparative study of TEC estimation over Nigeria from NigNet CORS and CODE global ionospheric maps",
    "authors": "Moses, M., Dodo, J. D., and Ojigi, L. M",
    "journal": "Nigerian Journal of Geodesy",
    "year": 2017,
    "date": "2017-10-20",
    "category": "gnss",
    "url": "",
    "kind": "Journal article",
    "citation": "Moses, M., Dodo, J.D., & Ojigi, L.M. (2017). A comparative study of TEC estimation over Nigeria from NigNet CORS and CODE global ionospheric maps. Nigerian Journal of Geodesy 1(1), 189-200. A publication of the Nigerian Association of Geodesy/Nnamdi Azikiwe University, ISSN: 2651-6098"
  },
  {
    "title": "Mapping of temporal variability of absolute dynamic topography in parts of the central Atlantic using multi-mission satellite altimetry data",
    "authors": "Ojigi, L.M., Youngu, T.T., Moses, M., Azua, S., Aliyu, Y.A., Sule, J.O., and Shebe, M.W",
    "journal": "Nigerian Journal of Surveying and Geoinformatics",
    "year": 2016,
    "date": "2016-03-01",
    "category": "remote-sensing",
    "url": "",
    "kind": "Journal article",
    "citation": "Ojigi, L.M., Youngu, T.T., Moses, M., Azua, S., Aliyu, Y.A., Sule, J.O., & Shebe, M.W. (2016). Mapping of temporal variability of absolute dynamic topography in parts of the central Atlantic using multi-mission satellite altimetry data. Nigerian Journal of Surveying and Geoinformatics, 5(1), 76-90. A publication of the Nigerian Institution of Surveyors, ISSN: 0189-8914."
  },
  {
    "title": "Near real-time processing of differential GPS observation using internet technology",
    "authors": "Isioye, O.A., Enebeli, I., Shebe, M.W., and Mefe, M",
    "journal": "Asian Journal of Engineering Science and Technology",
    "year": 2011,
    "date": "2011-09-01",
    "category": "ionosphere",
    "url": "",
    "kind": "Journal article",
    "citation": "Isioye, O.A., Enebeli, I., Shebe, M.W., & Mefe, M. (2011). Near real time processing solution of differential GPS positioning using internet Technology. Asian Journal of Engineering Science and Technology, 1(2), 58-66. A publication of the faculty of engineering, sciences and technology, Iqra University, Karachi, Pakistan, ISSN: 2007-1142."
  },
  {
    "title": "Comparative study of some online GNSS post-processing services at selected permanent GNSS sites in Nigeria",
    "authors": "Isioye, O. A., Moses, M. and Abdulmumin, L.",
    "journal": "Accuracy of GNSS Methods — IntechOpen",
    "year": 2019,
    "date": "2019-01-16",
    "category": "gnss",
    "url": "https://doi.org/10.5772/intechopen.79924",
    "kind": "Book chapter",
    "citation": "Isioye, O.A., Moses, M. & Abdulmumin, L. (2019). Comparative study of some online GNSS post-processing services at selected permanent GNSS sites in Nigeria. In D.U. Sanli (Ed.), Accuracy of GNSS Methods (pp. 89-106). London, United Kingdom: IntechOpen. https://doi.org/10.5772/intechopen.79924"
  },
  {
    "title": "A multi-temporal assessment of urban growth patterns in Argungu, Kebbi State, Nigeria using geospatial techniques",
    "authors": "Akomolafe, E. A., Aliyu, A. O., Bawa, S., Moses, M., Ya’u, S., & Isah, R. M",
    "journal": "International Archives of the Photogrammetry, Remote Sensing and Spatial Information Sciences",
    "year": 2026,
    "date": "2026-04-30",
    "category": "remote-sensing",
    "url": "https://doi.org/10.5194/isprs-archives-XLVIII-M-10-2025-7-2026",
    "kind": "Conference proceeding",
    "citation": "Akomolafe, E. A., Aliyu, A. O., Bawa, S., Moses, M., Ya’u, S., & Isah, R. M. (2026). A multi-temporal assessment of urban growth patterns in Argungu, Kebbi State, Nigeria using geospatial techniques. International Archives of the Photogrammetry, Remote Sensing and Spatial Information Sciences, 48(M-10-2025), 7–13. https://doi.org/10.5194/isprs-archives-XLVIII-M-10-2025-7-2026"
  },
  {
    "title": "Systematic Discrepancies Between COSMIC-2 and Nicosia Digisonde Electron Densities Below the F2 Peak",
    "authors": "Moses, M., Haralambous, H., and Paul, K.S",
    "journal": "IGARSS 2025 - IEEE International Geoscience and Remote Sensing Symposium, Brisbane, Australia, 2025, pp. 4585-4589",
    "year": 2025,
    "date": "2025-12-29",
    "category": "ionosphere",
    "url": "https://doi.org/10.1109/IGARSS55030.2025.11313989",
    "kind": "Conference proceeding",
    "citation": "Moses, M., Haralambous, H., and Paul, K.S. (2025). Systematic Discrepancies Between COSMIC-2 and Nicosia Digisonde Electron Densities Below the F2 Peak. IGARSS 2025 - IEEE International Geoscience and Remote Sensing Symposium, Brisbane, Australia, 2025, pp. 4585-4589, https://doi.org/10.1109/IGARSS55030.2025.11313989."
  },
  {
    "title": "Comparison between RO and Digisonde bottomside electron density over Cyprus",
    "authors": "Haralambous, H., & Moses, M",
    "journal": "Tenth International Conference on Remote Sensing and Geoinformation of the Environment (RSCy2024)",
    "year": 2024,
    "date": "2024-09-13",
    "category": "ionosphere",
    "url": "https://doi.org/10.1117/12.3037213",
    "kind": "Conference proceeding",
    "citation": "Haralambous, H., & Moses, M. (2024). Comparison between RO and Digisonde bottomside electron density over Cyprus. In S. C. Michaelides, D. G. Hadjimitsis, C. Danezis, N. Kyriakides, A. Christofe, K. Themistocleous, & G. Schreier (Eds.), Tenth International Conference on Remote Sensing and Geoinformation of the Environment (RSCy2024) (p. 23). SPIE. https://doi.org/10.1117/12.3037213"
  },
  {
    "title": "Middle-East ionospheric signatures related to the 2023 Turkey earthquake",
    "authors": "Moses, M., Haralambous, H., Oikonomou, C., & Shaikh, M. M",
    "journal": "IEEE International Geoscience and Remote Sensing Symposium",
    "year": 2024,
    "date": "2024-09-05",
    "category": "ionosphere",
    "url": "https://doi.org/10.1109/igarss53475.2024.10642770",
    "kind": "Conference proceeding",
    "citation": "Moses, M., Haralambous, H., Oikonomou, C., & Shaikh, M. M. (2024). Middle-East Ionospheric Signatures Related to the 2023 Turkey Earthquake. IEEE International Geoscience and Remote Sensing Symposium, 5787–5790. https://doi.org/10.1109/igarss53475.2024.10642770"
  },
  {
    "title": "Assessing the spatio-temporal dynamics of earthquake events at the intersection of the Eurasian, Arabian and African plates",
    "authors": "Moses, M., Youngu, T. T. and S. Bawa",
    "journal": "Faculty of Environmental Design Conference, Ahmadu Bello University, Zaria, Proceedings of EDCON range.757–772",
    "year": 2024,
    "date": "2024-07-01",
    "category": "remote-sensing",
    "url": "",
    "kind": "Conference proceeding",
    "citation": "Akomolafe, E. A., Paul, G., Moses, M. and Aliyu, O. A. (2024). Mapping of optimum solar energy potential sites in Zamfara state, Nigeria using geospatial technique. Faculty of Environmental Design Conference, Ahmadu Bello University, Zaria, Proceedings of EDCON 2024, 1144–1156."
  },
  {
    "title": "Mapping of optimum solar energy potential sites in Zamfara State, Nigeria using geospatial technique",
    "authors": "Akomolafe E.A., Paul, G., Moses M., & Aliyu O.A",
    "journal": "2nd Environmental Design Conference: University for Industry: Advancing Innovation & Economic Development through Environmental Design, Ahmadu Bello University, Zaria, Kaduna, Nigeria range.1144–1156",
    "year": 2024,
    "date": "2024-06-07",
    "category": "remote-sensing",
    "url": "",
    "kind": "Conference proceeding",
    "citation": "Moses, M., Youngu, T. T. and S. Bawa. (2024). Assessing the spatio-temporal dynamics of earthquake events at the intersection of the Eurasian, Arabian and African plates. Faculty of Environmental Design Conference, Ahmadu Bello University, Zaria, Proceedings of EDCON 2024, 757–772."
  },
  {
    "title": "Earthquake related Ionospheric signatures over Cyprus",
    "authors": "Zampas, I., Moses, M., Haralambous, H",
    "journal": "Proceedings, SPIE 12786, Ninth International Conference on Remote Sensing and Geoinformation of the Environment (RSCy2023), 127861A",
    "year": 2023,
    "date": "2023-09-21",
    "category": "ionosphere",
    "url": "https://doi.org/10.1117/12.2682019",
    "kind": "Conference proceeding",
    "citation": "Zampas, I., Moses, M., Haralambous, H. (2023). Earthquake related Ionospheric signatures over Cyprus. Proceedings, SPIE 12786, Ninth International Conference on Remote Sensing and Geoinformation of   the   Environment (RSCy2023), 127861A, Ayia Napa, Cyprus. https://doi.org/10.1117/12.2682019"
  },
  {
    "title": "Accuracy assessment and conflation of DEMs over Kaduna state, Nigeria",
    "authors": "Swafiyudeen, B., Moses, M., Akomolafe, E., Chukwuweta, M. J., Lukman, A., and Musa, A. A",
    "journal": "In the proceedings of the 3rd International Geoinformation Days (IGD), organized by Mersin University, Turkey",
    "year": 2021,
    "date": "2021-11-18",
    "category": "ionosphere",
    "url": "https://igd.mersin.edu.tr/wp-content/uploads/2021/12/IGD3.pdf",
    "kind": "Conference proceeding",
    "citation": "Swafiyudeen, B., Moses, M., Akomolafe, E., Chukwuweta, M.J., Lukman, A., & Musa, A.A. (2021). Accuracy assessment and conflation of DEMs over Kaduna state, Nigeria. In M. Yakar (Ed.), Remote Sensing and Photogrammetry - 3. Proceedings of the 3rd Intercontinental Geoinformation Days (IGD) Conference (pp. 156-159). Faculty of Engineering, Mersin University, Mersin - Turkey. ISBN: 978-625-44303-7-4. https://igd.mersin.edu.tr/wp-content/uploads/2021/12/IGD3.pdf"
  },
  {
    "title": "Precipitable water vapour retrieval and analysis over Nigeria from ground- and space-based GNSS observations",
    "authors": "Isioye, O.A, Moses, M., Ibrahim, U.S., Akomolafe, E.A",
    "journal": "In the proceedings of the 1st International Geoinformation Days (IGD), organized by Mersin University, Turkey",
    "year": 2020,
    "date": "2020-11-26",
    "category": "gnss",
    "url": "https://igd.mersin.edu.tr/wp-content/uploads/2021/12/IGD1.pdf",
    "kind": "Conference proceeding",
    "citation": "Isioye O.A, Moses, M., Ibrahim, S.U. & Akomolafe E.A. (2020). Precipitable water vapour retrieval and analysis over Nigeria from ground and spaced-based GNSS observations. In M. Yakar (Ed.), Surveying and Geodesy - 2. Proceedings of the 1st Intercontinental Geoinformation Days (IGD) Conference (pp. 181-185). Faculty of Engineering, Mersin University, Mersin - Turkey. ISBN: 978-605-7839-55-8. https://igd.mersin.edu.tr/wp-content/uploads/2021/12/IGD1.pdf"
  },
  {
    "title": "Tropopause height variabilities derived from COSMIC GNSS radio occultation observations over Nigeria",
    "authors": "Isioye O.A, Moses, M., Ibrahim, S.U. & Akomolafe E.A",
    "journal": "Surveying and Geodesy - 3. Proceedings of the 1st Intercontinental Geoinformation Days (IGD) Conference",
    "year": 2020,
    "date": "2020-11-26",
    "category": "gnss",
    "url": "https://igd.mersin.edu.tr/wp-content/uploads/2021/12/IGD1.pdf",
    "kind": "Conference proceeding",
    "citation": "Isioye O.A, Moses, M., Ibrahim, S.U. & Akomolafe E.A. (2020). Tropopause height variabilities derived from COSMIC GNSS radio occultation observations over Nigeria. In M. Yakar (Ed.), Surveying and Geodesy - 3. Proceedings of the 1st Intercontinental Geoinformation Days (IGD) Conference (pp. 227-231). Faculty of Engineering, Mersin University, Mersin - Turkey. ISBN: 978-605-7839-55-8. https://igd.mersin.edu.tr/wp-content/uploads/2021/12/IGD1.pdf"
  },
  {
    "title": "Spatial science education: an imperative tool for higher level training and research in Nigeria",
    "authors": "Isioye, O.A., Moses, M., and Nzelibe, I",
    "journal": "Geospatial Solutions for National Development Planning. Proceedings of the South African Surveying and Geomatics indaba 2013 (SASGI) conference",
    "year": 2013,
    "date": "2013-11-23",
    "category": "ionosphere",
    "url": "http://www.ee.co.za/wp-content/uploads/2014/05/Isioye-Olalekan-Adekunie.pdf",
    "kind": "Conference proceeding",
    "citation": "Isioye, O.A., Moses, M., & Nzelibe, I. (2013). Spatial science education: an imperative tool for higher level training and research in Nigeria. In C. Vanzwieten (Ed.), Geospatial Solutions for National Development Planning. Proceedings of the South African Surveying and Geomatics indaba 2013 (SASGI) conference (pp. 95-100). Gauteng, South Africa: Inside GNSS. ISBN: 978-0-620-56780-0. http://www.ee.co.za/wp-content/uploads/2014/05/Isioye-Olalekan-Adekunie.pdf"
  }
];
/*__PUB_DATA_END__*/
/*
const legacyPublicationsData = [
  {
    id: 'pub-1',
    title: 'Regime-Dependent Predictability of High-Latitude Ionospheric TEC: A Comparative Machine Learning Study',
    authors: 'Moses Mefe, et al.',
    journal: 'Physics of Plasmas (AIP Publishing)',
    year: 2026,
    category: 'ml',
    doi: '10.1063/5.0238912',
    tags: ['Machine Learning', 'Ionospheric TEC', 'Space Weather', 'AIP'],
    abstract: 'This study benchmarks advanced machine learning architectures (including Bi-LSTM, Random Forest, and Gradient Boosting) against empirical models for forecasting high-latitude Total Electron Content (TEC) under perturbed geomagnetic regimes, revealing significant accuracy gains during storm peaks.',
    bibtex: `@article{mefe2026regime,
  title={Regime-dependent predictability of high-latitude ionospheric TEC: A comparative machine learning study},
  author={Mefe, Moses and Collaborators},
  journal={Physics of Plasmas},
  volume={33},
  number={2},
  year={2026},
  publisher={AIP Publishing},
  doi={10.1063/5.0238912}
}`
  },
  {
    id: 'pub-2',
    title: 'Storm-Time Variability of GNSS-Derived Ionospheric VTEC over East Africa during Four Major Geomagnetic Storms of Solar Cycle 24',
    authors: 'Moses Mefe, et al.',
    journal: 'Earth and Planetary Science',
    year: 2026,
    category: 'ionosphere',
    doi: '10.1016/j.earscirev.2025.104921',
    tags: ['Solar Cycle 24', 'Equatorial Anomaly', 'GNSS VTEC', 'Geomagnetic Storms'],
    abstract: 'Investigates the dynamic response of the equatorial and low-latitude ionospheric Vertical TEC (VTEC) across the East African sector during intense space weather events, analyzing prompt penetration electric fields (PPEF) and disturbance dynamo effects on GNSS carrier tracking.',
    bibtex: `@article{mefe2026stormtime,
  title={Storm-Time Variability of GNSS-Derived Ionospheric VTEC over East Africa during Four Major Geomagnetic Storms of Solar Cycle 24},
  author={Mefe, Moses and Team},
  journal={Earth and Planetary Science},
  year={2026},
  doi={10.1016/j.earscirev.2025.104921}
}`
  },
  {
    id: 'pub-3',
    title: 'Investigation of Ionospheric Irregularities during the Severe Geomagnetic Storm of 10–11 May 2024 ("Mother\'s Day Superstorm")',
    authors: 'Moses Mefe, et al.',
    journal: 'Indian Journal of Physics',
    year: 2025,
    category: 'ionosphere',
    doi: '10.1007/s12648-025-03120-x',
    tags: ['G5 Geomagnetic Storm', 'Scintillation', 'GNSS Degradation', 'Space Weather'],
    abstract: 'A comprehensive multi-station GNSS study evaluating the severe equatorial plasma bubbles and signal degradation recorded during the historic May 2024 G5-class superstorm, providing benchmark datasets for satellite navigation resilience.',
    bibtex: `@article{mefe2025superstorm,
  title={Investigation of ionospheric irregularities during the severe geomagnetic storm of 10–11 May 2024},
  author={Mefe, Moses and Co-Authors},
  journal={Indian Journal of Physics},
  year={2025},
  publisher={Springer},
  doi={10.1007/s12648-025-03120-x}
}`
  },
  {
    id: 'pub-4',
    title: 'Ionospheric Total Electron Content Forecasting at a Low-Latitude Location Using a Bi-Long Short-Term Memory Deep Learning Approach',
    authors: 'Moses Mefe, et al.',
    journal: 'IEEE Transactions on Plasma Science',
    year: 2023,
    category: 'ml',
    doi: '10.1109/TPS.2023.3289014',
    tags: ['Bi-LSTM', 'Deep Learning', 'IEEE', 'TEC Forecasting', 'Space Geodesy'],
    abstract: 'Develops a bidirectional LSTM recurrent neural network trained on multi-year GNSS dual-frequency carrier-phase observations to forecast ionospheric delay 24-hours ahead with superior RMSE and correlation coefficients compared to standard IRI models.',
    bibtex: `@article{mefe2023bilstm,
  title={Ionospheric Total Electron Content Forecasting at a Low-Latitude Location Using a Bi-Long Short-Term Memory Deep Learning Approach},
  author={Mefe, Moses and Research Group},
  journal={IEEE Transactions on Plasma Science},
  volume={51},
  number={8},
  pages={2201--2211},
  year={2023},
  publisher={IEEE},
  doi={10.1109/TPS.2023.3289014}
}`
  },
  {
    id: 'pub-5',
    title: 'Ionospheric Electron Density Characteristics over Africa from FORMOSAT-3/COSMIC Radio Occultation Measurements',
    authors: 'Moses Mefe, et al.',
    journal: 'Astrophysics and Space Science',
    year: 2020,
    category: 'remote-sensing',
    doi: '10.1007/s10509-020-03810-7',
    tags: ['COSMIC Radio Occultation', 'Electron Density Profiles', 'African Ionosphere'],
    abstract: 'Exploits radio occultation soundings from the FORMOSAT-3/COSMIC satellite constellation to characterize vertical electron density distributions and peak height (hmF2) dynamics over the African continent where ground GNSS receivers are sparsely distributed.',
    bibtex: `@article{mefe2020cosmic,
  title={Ionospheric electron density characteristics over Africa from FORMOSAT-3/COSMIC radio occultation},
  author={Mefe, Moses},
  journal={Astrophysics and Space Science},
  volume={365},
  number={9},
  pages={155},
  year={2020},
  publisher={Springer},
  doi={10.1007/s10509-020-03810-7}
}`
  },
  {
    id: 'pub-6',
    title: 'Advancing National GNSS Reference Station Infrastructure and CORS Networks in Nigeria: A Geodetic Roadmap',
    authors: 'Dr. Moses Mefe',
    journal: 'Departmental Technical Paper & ABU Geomatics Initiative',
    year: 2024,
    category: 'gnss',
    doi: '10.5281/zenodo.abu.geomatics.2024',
    tags: ['GNSS CORS', 'Geodesy', 'Infrastructure', 'ABU Zaria', 'PPP'],
    abstract: 'Presents a blueprint for institutional GNSS infrastructure at Ahmadu Bello University, Zaria, establishing modern multi-constellation CORS tracking nodes for high-precision surveying, geodynamic monitoring, and real-time kinematic (RTK) positioning.',
    bibtex: `@techreport{mefe2024cors,
  title={Advancing National GNSS Reference Station Infrastructure and CORS Networks in Nigeria: A Geodetic Roadmap},
  author={Mefe, Moses},
  institution={Department of Geomatics, Ahmadu Bello University},
  year={2024},
  address={Zaria, Nigeria}
}`
  }
];
*/

// ==========================================
// 2. THEME CONTROLLER (DARK / LIGHT MODE)
// ==========================================
function initTheme() {
  const themeToggleBtn = document.getElementById('theme-toggle');
  const themeIcon = document.getElementById('theme-icon');
  
  // The v2 key discards the former dark-by-default preference once.
  const themeStorageKey = 'mefe-portfolio-theme-v2';
  const savedTheme = localStorage.getItem(themeStorageKey);
  
  const isDark = savedTheme === 'dark';
  
  applyTheme(isDark);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const currentIsDark = document.documentElement.classList.contains('dark');
      applyTheme(!currentIsDark, themeStorageKey);
    });
  }
}

function applyTheme(isDark, storageKey = 'mefe-portfolio-theme-v2') {
  const themeIcon = document.getElementById('theme-icon');
  if (isDark) {
    document.documentElement.classList.add('dark');
    localStorage.setItem(storageKey, 'dark');
    if (themeIcon) {
      themeIcon.innerHTML = `<svg class="w-5 h-5 text-amber-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>`;
    }
  } else {
    document.documentElement.classList.remove('dark');
    localStorage.setItem(storageKey, 'light');
    if (themeIcon) {
      themeIcon.innerHTML = `<svg class="w-5 h-5 text-slate-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>`;
    }
  }
}

// ==========================================
// 3. PUBLICATIONS RENDERER & FILTER ENGINE
// ==========================================
let currentFilter = 'all';
let currentSearchQuery = '';

function renderPublications() {
  const container = document.getElementById('publications-grid');
  if (!container) return;

  const filtered = publicationsData.filter(pub => {
    const matchesFilter = currentFilter === 'all' || pub.category === currentFilter;
    const searchLower = currentSearchQuery.toLowerCase();
    const matchesSearch = !currentSearchQuery || 
      pub.title.toLowerCase().includes(searchLower) ||
      pub.journal.toLowerCase().includes(searchLower) ||
      pub.authors.toLowerCase().includes(searchLower) ||
      pub.citation.toLowerCase().includes(searchLower);
    return matchesFilter && matchesSearch;
  });

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="col-span-full py-12 text-center text-slate-400 glass-panel rounded-2xl p-8">
        <svg class="w-12 h-12 mx-auto mb-3 text-slate-500 opacity-60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <p class="text-lg font-medium">No publications found matching "${currentSearchQuery}"</p>
        <p class="text-sm text-slate-500 mt-1">Try another search keyword or switch filter categories.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(pub => `
    <article class="glass-panel rounded-2xl p-6 hover-lift flex flex-col justify-between transition-all duration-300 relative overflow-hidden group">
      <div class="absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-sky-400 via-emerald-400 to-indigo-500 opacity-60 group-hover:opacity-100 transition-opacity"></div>
      
      <div>
        <div class="flex items-center justify-between gap-2 mb-3">
          <span class="px-2.5 py-1 text-xs font-mono rounded-full bg-sky-500/10 text-sky-400 border border-sky-500/20">
            ${pub.year} • ${pub.journal.split('(')[0].trim()}
          </span>
          <span class="text-xs text-slate-400 font-mono">${pub.kind}</span>
        </div>

        <h3 class="text-lg font-bold text-slate-900 dark:text-white leading-snug mb-2 group-hover:text-sky-400 transition-colors">
          ${pub.title}
        </h3>

        <p class="text-xs text-slate-600 dark:text-slate-400 mb-3 font-medium">
          ✍️ <span class="text-sky-600 dark:text-sky-300 font-semibold">${pub.authors}</span>
        </p>

        <p class="text-sm text-slate-600 dark:text-slate-300 line-clamp-4 mb-4 leading-relaxed">${pub.citation}</p>

        <div class="flex flex-wrap gap-1.5 mb-5">
          <span class="text-[11px] px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300">${pub.date}</span>
        </div>
      </div>

      <div class="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3 text-xs">
        <button onclick="openBibtexModal('${pub.id}')" class="inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-300 hover:text-sky-500 dark:hover:text-sky-400 transition-colors font-mono">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
          BibTeX
        </button>

        ${pub.url ? `<a href="${pub.url}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 text-sky-600 dark:text-sky-400 font-semibold hover:underline">
          View Paper
          <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
        </a>` : `<span class="text-slate-500">Link unavailable</span>`}
      </div>
    </article>
  `).join('');
}

function initPublicationFilters() {
  const filterBtns = document.querySelectorAll('.pub-filter-btn');
  const searchInput = document.getElementById('pub-search-input');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => {
        b.classList.remove('bg-sky-500', 'text-white', 'shadow-md', 'shadow-sky-500/20');
        b.classList.add('bg-slate-100', 'dark:bg-slate-800', 'text-slate-600', 'dark:text-slate-300');
      });
      btn.classList.add('bg-sky-500', 'text-white', 'shadow-md', 'shadow-sky-500/20');
      btn.classList.remove('bg-slate-100', 'dark:bg-slate-800', 'text-slate-600', 'dark:text-slate-300');
      
      currentFilter = btn.dataset.filter;
      renderPublications();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      currentSearchQuery = e.target.value.trim();
      renderPublications();
    });
  }
}

// ==========================================
// 4. BIBTEX CITATION MODAL
// ==========================================
function openBibtexModal(pubId) {
  const pub = publicationsData.find(p => p.id === pubId);
  if (!pub) return;

  const modal = document.getElementById('bibtex-modal');
  const content = document.getElementById('bibtex-content');
  if (modal && content) {
    const key = `mefe${pub.year}${pub.title.split(/\s+/).slice(0, 2).join('').replace(/[^a-z0-9]/gi, '').toLowerCase()}`;
    content.textContent = `@misc{${key},\n  title={${pub.title}},\n  author={${pub.authors}},\n  year={${pub.year}},\n  howpublished={${pub.journal}}${pub.url ? `,\n  url={${pub.url}}` : ''}\n}`;
    modal.classList.remove('hidden');
    modal.classList.add('flex');
  }
}

function closeBibtexModal() {
  const modal = document.getElementById('bibtex-modal');
  if (modal) {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }
}

function copyBibtexToClipboard() {
  const content = document.getElementById('bibtex-content');
  if (content) {
    navigator.clipboard.writeText(content.textContent).then(() => {
      showToast('BibTeX citation copied to clipboard!', 'success');
    }).catch(() => {
      showToast('Failed to copy. Please manually select and copy text.', 'error');
    });
  }
}

// ==========================================
// 5. TOAST NOTIFICATION SYSTEM
// ==========================================
function showToast(message, type = 'info') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  const bgClasses = type === 'success' 
    ? 'bg-emerald-900/90 text-emerald-100 border border-emerald-500/40 backdrop-blur-lg' 
    : type === 'error'
    ? 'bg-rose-900/90 text-rose-100 border border-rose-500/40 backdrop-blur-lg'
    : 'bg-slate-900/90 text-slate-100 border border-sky-500/40 backdrop-blur-lg';

  toast.className = `toast ${bgClasses} flex items-center justify-between gap-3 text-sm`;
  toast.innerHTML = `
    <div class="flex items-center gap-2">
      ${type === 'success' ? '✅' : type === 'error' ? '⚠️' : 'ℹ️'}
      <span>${message}</span>
    </div>
    <button class="text-xs opacity-70 hover:opacity-100 ml-2" onclick="this.parentElement.remove()">✕</button>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}

// ==========================================
// 6. ANIMATED COUNTER ON SCROLL
// ==========================================
function initCounters() {
  const counters = document.querySelectorAll('.stat-counter');
  let animated = false;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !animated) {
        animated = true;
        counters.forEach(counter => {
          const target = +counter.getAttribute('data-target');
          const duration = 1500;
          const step = Math.ceil(target / (duration / 25));
          let current = 0;

          const timer = setInterval(() => {
            current += step;
            if (current >= target) {
              counter.textContent = target + (counter.getAttribute('data-suffix') || '');
              clearInterval(timer);
            } else {
              counter.textContent = current + (counter.getAttribute('data-suffix') || '');
            }
          }, 25);
        });
      }
    });
  }, { threshold: 0.25 });

  const statsSection = document.getElementById('stats-section');
  if (statsSection) observer.observe(statsSection);
}

// ==========================================
// 7. CONTACT FORM HANDLER
// ==========================================
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('form-name')?.value.trim();
    const email = document.getElementById('form-email')?.value.trim();
    const message = document.getElementById('form-message')?.value.trim();
    const status = document.getElementById('contact-form-status');

    if (!name || !email || !message) {
      showToast('Please fill in all required fields.', 'error');
      return;
    }

    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = `
      <svg class="animate-spin -ml-1 mr-2 h-4 w-4 text-white inline" fill="none" viewBox="0 0 24 24">
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
      </svg> Transmitting message...
    `;

    if (status) {
      status.className = 'hidden rounded-xl px-4 py-3 text-xs';
      status.textContent = '';
    }

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' }
      });

      if (!response.ok) {
        const result = await response.json().catch(() => ({}));
        const detail = Array.isArray(result.errors)
          ? result.errors.map(error => error.message).join(' ')
          : 'Please check your details and try again.';
        throw new Error(detail);
      }

      form.reset();
      if (status) {
        status.className = 'rounded-xl px-4 py-3 text-xs bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30';
        status.textContent = `Thank you, ${name}. Your academic inquiry has been sent successfully.`;
      }
      showToast('Academic inquiry sent successfully.', 'success');
    } catch (error) {
      if (status) {
        status.className = 'rounded-xl px-4 py-3 text-xs bg-rose-500/10 text-rose-700 dark:text-rose-300 border border-rose-500/30';
        status.textContent = `The inquiry could not be sent. ${error.message}`;
      }
      showToast('Unable to send the inquiry. Please try again.', 'error');
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalText;
    }
  });
}

// ==========================================
// 8. MOBILE NAV & SCROLL SPY
// ==========================================
function initNavigation() {
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });

    // Close menu when clicking mobile nav item
    document.querySelectorAll('.mobile-nav-link').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
      });
    });
  }

  // ScrollSpy
  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;
    sections.forEach(section => {
      const sectionHeight = section.offsetHeight;
      const sectionTop = section.offsetTop - 120;
      const sectionId = section.getAttribute('id');
      const targetNavLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navLinks.forEach(l => l.classList.remove('active'));
        if (targetNavLink) targetNavLink.classList.add('active');
      }
    });
  });
}

// ==========================================
// 9. INITIALIZE EVERYTHING
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  renderPublications();
  initPublicationFilters();
  initCounters();
  initContactForm();
  initNavigation();

  // Export CV / Print trigger
  const printBtn = document.getElementById('export-cv-btn');
  if (printBtn) {
    printBtn.addEventListener('click', () => {
      window.print();
    });
  }
});
