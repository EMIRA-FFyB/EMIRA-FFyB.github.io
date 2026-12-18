// EMIRA — contenido verificado (diciembre 2026)
// Publicaciones: PubMed (DOI de cada registro). Herramientas: registros de Zenodo.
// Integrantes: autores de MALDI-TAG (Zenodo 10.5281/zenodo.23770115).

const MT_CONTACT = 'equipomaldiffyb@gmail.com';
// Correos que se muestran en Contacto y al pie (el formulario escribe a MT_CONTACT)
const MT_EMAILS = [
  { mail: MT_CONTACT, label: { es: 'EMIRA', en: 'EMIRA' } },
  { mail: 'jdiconza@ffyb.uba.ar', label: { es: 'José Alejandro Di Conza (director)', en: 'José Alejandro Di Conza (director)' } },
  { mail: 'resistenciarenaem@gmail.com', label: { es: 'Proyectos', en: 'Projects' } },
];

const MT_PEOPLE = [
  {
    key: 'diconza',
    name: 'José Alejandro Di Conza, PhD',
    title: { es: 'Director', en: 'Director' },
    affil: { es: 'IBaViM, FFyB–UBA · CONICET', en: 'IBaViM, FFyB–UBA · CONICET' },
    bio: {
      es: 'Dirige EMIRA. Trabaja en mecanismos de resistencia a β-lactámicos y a colistina en bacilos gramnegativos y en su detección por MALDI-TOF MS.',
      en: 'Leads EMIRA. Works on β-lactam and colistin resistance mechanisms in Gram-negative bacilli and their detection by MALDI-TOF MS.',
    },
    initials: 'JD',
    role: 'director',
  },
  {
    key: 'roque',
    name: 'Roque Figueroa-Espinosa, PhD',
    title: { es: 'Integrante', en: 'Member' },
    affil: { es: 'IBaViM, FFyB–UBA · CONICET', en: 'IBaViM, FFyB–UBA · CONICET' },
    focus: { es: 'Tesis doctoral (2023): «Detección y caracterización rápida de β-lactamasas de relevancia clínica en bacilos gram negativos»', en: 'PhD thesis (2023): “Rapid detection and characterization of clinically relevant β-lactamases in Gram-negative bacilli”' },
    initials: 'RF',
    role: 'member',
  },
  {
    key: 'jerson',
    name: 'Jerson Andrés Martínez, PhD(c)',
    title: { es: 'Tesista doctoral', en: 'PhD candidate' },
    affil: { es: 'IBaViM, FFyB–UBA · CONICET', en: 'IBaViM, FFyB–UBA · CONICET' },
    focus: { es: 'Tesis doctoral: «MALDI-TOF y Machine Learning para la detección rápida de resistencia antimicrobiana en K. pneumoniae y otras enterobacterias de relevancia clínica»', en: 'PhD thesis: “MALDI-TOF and machine learning for rapid detection of antimicrobial resistance in K. pneumoniae and other clinically relevant Enterobacterales”' },
    initials: 'JM',
    role: 'member',
  },
  {
    key: 'ezequiel',
    name: 'Ezequiel Nuske, MSc',
    title: { es: 'Integrante', en: 'Member' },
    affil: { es: 'IBaViM, FFyB–UBA', en: 'IBaViM, FFyB–UBA' },
    focus: { es: 'Tesis de maestría (Biología Molecular Médica, UBA): «Caracterización de resistencia a quinolonas en aislamientos de Enterobacterales provenientes de animales de compañía»', en: 'MSc thesis (Medical Molecular Biology, UBA): “Characterization of quinolone resistance in Enterobacterales isolates from companion animals”' },
    initials: 'EN',
    role: 'member',
  },
  {
    key: 'lautaro',
    name: 'Lautaro Barraza',
    title: { es: 'Estudiante de grado', en: 'Undergraduate student' },
    affil: { es: 'IBaViM, FFyB–UBA', en: 'IBaViM, FFyB–UBA' },
    focus: { es: 'Investigación premiada (Iniciación en la Investigación Científica 2025): «Evaluación de biomarcadores predictivos de Klebsiella pneumoniae productora de carbapenemasas mediante EM MALDI-TOF VITEK MS PRIME»', en: 'Award-winning research (Iniciación en la Investigación Científica 2025): “Evaluation of predictive biomarkers of carbapenemase-producing Klebsiella pneumoniae by VITEK MS PRIME MALDI-TOF MS”' },
    initials: 'LB',
    role: 'member',
  },
  {
    key: 'lucia',
    name: { es: 'Lucía Rago, Bioq.', en: 'Lucía Rago, BSc' },
    title: { es: 'Integrante', en: 'Member' },
    affil: { es: 'IBaViM, FFyB–UBA', en: 'IBaViM, FFyB–UBA' },
    focus: { es: 'Bacterias grampositivas por MALDI-TOF y epidemiología genómica de Staphylococcus aureus (SARM CC30, SAMS CC398)', en: 'Gram-positive bacteria by MALDI-TOF and genomic epidemiology of Staphylococcus aureus (MRSA CC30, MSSA CC398)' },
    initials: 'LR',
    role: 'member',
  },
  {
    key: 'gutkind',
    name: 'Gabriel Gutkind, PhD',
    title: { es: 'Integrante', en: 'Member' },
    affil: { es: 'IBaViM, FFyB–UBA · CONICET', en: 'IBaViM, FFyB–UBA · CONICET' },
    focus: { es: 'Línea de investigación: «Detección rápida de resistencias antimicrobianas mediante espectrometría de masas MALDI-TOF»', en: 'Research line: “Rapid detection of antimicrobial resistance by MALDI-TOF mass spectrometry”' },
    initials: 'GG',
    role: 'member',
  },
  {
    key: 'agustina',
    name: 'Agustina Costa, PhD',
    title: { es: 'Colaboradora', en: 'Collaborator' },
    affil: { es: 'ANLIS «Dr. Carlos G. Malbrán»', en: 'ANLIS “Dr. Carlos G. Malbrán”' },
    focus: { es: 'Tesis doctoral (2023): «Detección de β-lactamasas en Enterobacterales empleando espectrometría de masas MALDI-TOF»', en: 'PhD thesis (2023): “Detection of β-lactamases in Enterobacterales using MALDI-TOF mass spectrometry”' },
    initials: 'AC',
    role: 'collab',
  },
];

const MT_LINES = [
  {
    id: 'direct',
    icon: 'scan-search',
    es: {
      t: 'Detección directa de β-lactamasas por MALDI-TOF MS',
      s: 'Buscamos en el espectro la señal de la enzima o de un biomarcador asociado a su gen.',
      d: 'Buscamos en el espectro MALDI-TOF dos tipos de señales que delatan un mecanismo de resistencia. Una es la de la proteína madura de la β-lactamasa, que aparece en el rango de alto peso. La otra es la de biomarcadores asociados a la resistencia: proteínas que acompañan al gen de la enzima y aparecen en el mismo rango que se usa para identificar la especie. Así, la resistencia se detecta con el mismo equipo de rutina, sin ensayos adicionales.',
      tags: ['Proteína madura', 'Biomarcadores', 'β-lactamasas'],
    },
    en: {
      t: 'Direct detection of β-lactamases by MALDI-TOF MS',
      s: 'We look in the spectrum for the signal of the enzyme or of a biomarker linked to its gene.',
      d: 'We look in the MALDI-TOF spectrum for two kinds of signals that reveal a resistance mechanism. One is the mature β-lactamase protein, which appears in the high-mass range. The other is resistance-associated biomarkers: proteins that travel with the enzyme gene and appear in the same range used to identify the species. Resistance is thus detected on the routine instrument, with no extra assays.',
      tags: ['Mature protein', 'Biomarkers', 'β-lactamases'],
    },
  },
  {
    id: 'epi',
    icon: 'shield-alert',
    es: {
      t: 'Mecanismos y epidemiología de la resistencia',
      s: 'Caracterizamos los mecanismos de resistencia y cómo circulan entre clínica, animales, alimentos y ambiente.',
      d: 'Caracterizamos carbapenemasas (KPC, NDM), variantes de β-lactamasas, resistencia a colistina mediada por mcr-1 y resistencia a quinolonas, con ensayos fenotípicos, PCR y secuenciación genómica. Seguimos su circulación en aislamientos clínicos (brotes hospitalarios y vigilancia durante la pandemia de COVID-19), de animales de compañía y de producción, de alimentos y de aguas residuales urbanas, con una mirada de Una Salud. Los estudios epidemiológicos de brotes los hacemos junto con otro grupo del IBaViM dedicado a la epidemiología y al análisis de genomas.',
      tags: ['KPC', 'NDM', 'mcr-1', 'Una Salud'],
    },
    en: {
      t: 'Resistance mechanisms and epidemiology',
      s: 'We characterize resistance mechanisms and how they circulate between clinics, animals, food and the environment.',
      d: 'We characterize carbapenemases (KPC, NDM), β-lactamase variants, mcr-1-mediated colistin resistance and quinolone resistance, using phenotypic assays, PCR and genome sequencing. We follow their spread in clinical isolates (hospital outbreaks and surveillance during the COVID-19 pandemic), companion and food-producing animals, food and urban wastewater, from a One Health perspective. Outbreak epidemiology studies are carried out together with another IBaViM group dedicated to epidemiology and genome analysis.',
      tags: ['KPC', 'NDM', 'mcr-1', 'One Health'],
    },
  },
  {
    id: 'bioinfo',
    icon: 'chart-line',
    es: {
      t: 'Análisis de espectros y aprendizaje automático',
      s: 'Automatizamos el análisis de los espectros y creamos herramientas para el laboratorio.',
      d: 'Automatizamos el análisis de los espectros y la lectura de sus resultados, y lo convertimos en herramientas que el laboratorio clínico pueda usar: desde ordenar y procesar los espectros de distintos equipos hasta modelos de aprendizaje automático que informan el mecanismo de resistencia.',
      tags: ['Automatización', 'Aprendizaje automático', 'Herramientas'],
    },
    en: {
      t: 'Spectral analysis and machine learning',
      s: 'We automate spectral analysis and build tools for the laboratory.',
      d: 'We automate the analysis of spectra and the reading of their results, and turn it into tools that clinical laboratories can use: from sorting and processing spectra from different instruments to machine-learning models that report the resistance mechanism.',
      tags: ['Automation', 'Machine learning', 'Tools'],
    },
  },
];

// Selección verificada en PubMed (diciembre 2026). Orden: año descendente.
const MT_PUBS = [
  {
    year: 2026,
    title: 'PER-14, a β-lactamase variant with reduced sensitivity to avibactam and relebactam',
    authors: 'Ruggiero M, García Alonso M, Drusin SI, Figueroa-Espinosa R, Briceño Muñoz IJ, Bonomo RA, Gutkind G, Di Conza J, Moreno DM, Power P.',
    journal: 'Antimicrob Agents Chemother',
    doi: '10.1128/aac.00378-26',
    tags: ['β-lactamasas'],
  },
  {
    year: 2026,
    title: 'Epidemiological insights into carbapenem-resistant Enterobacterales throughout the COVID-19 pandemic in Buenos Aires, Argentina',
    authors: 'González-Espinosa F, Magariños F, Ciminello S, Figueroa-Espinosa R, Haim MS, Poklepovich T, Potente N, Ormazabal C, Gutkind G, Cejas D, Radice M.',
    journal: 'Antibiotics (Basel)',
    doi: '10.3390/antibiotics15030273',
    tags: ['Carbapenemasas', 'Epidemiología'],
  },
  {
    year: 2025,
    title: 'Outbreak of NDM-5-producing Proteus mirabilis during the COVID-19 pandemic in an Argentine hospital',
    authors: 'Ghiglione B, Rodriguez AP, Haim MS, Friedman LE, Lincopan N, Ochiuzzi ME, Di Conza JA.',
    journal: 'Antibiotics (Basel)',
    doi: '10.3390/antibiotics14060557',
    tags: ['Carbapenemasas', 'Epidemiología'],
  },
  {
    year: 2025,
    title: 'Analysis of Escherichia coli isolated from minced meat: implications for public health in Tierra del Fuego, Argentina',
    authors: 'Crespi E, Ghiglione B, Blanco Crivelli X, Cundon C, Figueroa Espinosa R, Penzotti P, Nuske E, Broglio A, Ambros L, Rumi MV, Albarellos G, Di Conza J, Bentancor A.',
    journal: 'Rev Argent Microbiol',
    doi: '10.1016/j.ram.2025.05.001',
    tags: ['Epidemiología'],
  },
  {
    year: 2025,
    title: 'Colistin-resistant Escherichia coli mediated by the mcr-1 gene from pigs in northeastern Argentina',
    authors: 'Pellegrini JL, González MLÁ, Lösch LS, Merino LA, Di Conza JA.',
    journal: 'Rev Argent Microbiol',
    doi: '10.1016/j.ram.2024.12.013',
    tags: ['Colistina'],
  },
  {
    year: 2023,
    title: 'MALDI-TOF MS-based KPC direct detection from patients’ positive blood culture bottles, short-term cultures, and colonies at the hospital',
    authors: 'Costa A, Figueroa-Espinosa R, Martínez JA, Fernández-Canigia L, Maldonado MI, Bergese SA, Schneider AE, Vay C, Rodriguez CH, Nastro M, Gutkind GO, Di Conza JA.',
    journal: 'Pathogens',
    doi: '10.3390/pathogens12070865',
    tags: ['MALDI-TOF', 'Carbapenemasas'],
  },
  {
    year: 2022,
    title: 'Emergence of urease-negative Klebsiella pneumoniae ST340 carrying an IncP6 plasmid-mediated blaKPC-2 gene',
    authors: 'Di Conza J, Badaracco ME, Calza Y, Fontana H, Lincopan N, Peña L, Gutkind G.',
    journal: 'Microb Drug Resist',
    doi: '10.1089/mdr.2021.0466',
    tags: ['Carbapenemasas'],
  },
  {
    year: 2022,
    title: 'Outbreak of Klebsiella pneumoniae ST11 resistant to ceftazidime-avibactam producing KPC-31 and the novel variant KPC-115 during COVID-19 pandemic in Argentina',
    authors: 'Nicola F, Cejas D, González-Espinosa F, Relloso S, Herrera F, Bonvehí P, Smayevsky J, Figueroa-Espinosa R, Gutkind G, Radice M.',
    journal: 'Microbiol Spectr',
    doi: '10.1128/spectrum.03733-22',
    tags: ['Carbapenemasas', 'Epidemiología'],
  },
  {
    year: 2021,
    title: 'Co-occurrence of NDM-5 and RmtB in a clinical isolate of Escherichia coli belonging to CC354 in Latin America',
    authors: 'Costa A, Figueroa-Espinosa R, Gaudenzi F, Lincopan N, Fuga B, Ghiglione B, Gutkind G, Di Conza J.',
    journal: 'Front Cell Infect Microbiol',
    doi: '10.3389/fcimb.2021.654852',
    tags: ['Carbapenemasas'],
  },
  {
    year: 2021,
    title: 'Characterization of emerging pathogens carrying blaKPC-2 gene in IncP-6 plasmids isolated from urban sewage in Argentina',
    authors: 'Ghiglione B, Haim MS, Penzotti P, Brunetti F, D Amico González G, Di Conza J, Figueroa-Espinosa R, Nuñez L, Razzolini MTP, Fuga B, Esposito F, Vander Horden M, Lincopan N, Gutkind G, Power P, Dropa M.',
    journal: 'Front Cell Infect Microbiol',
    doi: '10.3389/fcimb.2021.722536',
    tags: ['Carbapenemasas', 'Epidemiología'],
  },
  {
    year: 2021,
    title: 'Antimicrobial resistance in bacterial isolates from companion animals in Buenos Aires, Argentina: 2011–2017 retrospective study',
    authors: 'Rumi MV, Nuske E, Mas J, Argüello A, Gutkind G, Di Conza J.',
    journal: 'Zoonoses Public Health',
    doi: '10.1111/zph.12842',
    tags: ['Epidemiología'],
  },
  {
    year: 2020,
    title: 'Expansion and improvement of MALDI-TOF MS databases for accurate identification of Achromobacter species',
    authors: 'Papalia M, Figueroa-Espinosa R, Steffanowski C, Barberis C, Almuzara M, Barrios R, Vay C, Gutkind G, Di Conza J, Radice M.',
    journal: 'J Microbiol Methods',
    doi: '10.1016/j.mimet.2020.105889',
    tags: ['MALDI-TOF'],
  },
  {
    year: 2020,
    title: 'Phenotypic detection of plasmid-mediated colistin resistance in Enterobacteriaceae',
    authors: 'Gonzales Escalante E, Yauri Condor K, Di Conza JA, Gutkind GO.',
    journal: 'J Clin Microbiol',
    doi: '10.1128/JCM.01555-19',
    tags: ['Colistina'],
  },
  {
    year: 2019,
    title: 'MALDI-TOF MS based procedure to detect KPC-2 directly from positive blood culture bottles and colonies',
    authors: 'Figueroa-Espinosa R, Costa A, Cejas D, Barrios R, Vay C, Radice M, Gutkind G, Di Conza J.',
    journal: 'J Microbiol Methods',
    doi: '10.1016/j.mimet.2019.02.020',
    tags: ['MALDI-TOF', 'Carbapenemasas'],
  },
  {
    year: 2018,
    title: 'Fast and easy detection of CMY-2 in Escherichia coli by direct MALDI-TOF mass spectrometry',
    authors: 'Espinosa RF, Rumi V, Marchisio M, Cejas D, Radice M, Vay C, Barrios R, Gutkind G, Di Conza J.',
    journal: 'J Microbiol Methods',
    doi: '10.1016/j.mimet.2018.04.001',
    tags: ['MALDI-TOF', 'β-lactamasas'],
  },
  {
    year: 2018,
    title: 'Simultaneous carriage of mcr-1 and other antimicrobial resistance determinants in Escherichia coli from poultry',
    authors: 'Dominguez JE, Redondo LM, Figueroa Espinosa RA, Cejas D, Gutkind GO, Chacana PA, Di Conza JA, Fernández Miyakawa ME.',
    journal: 'Front Microbiol',
    doi: '10.3389/fmicb.2018.01679',
    tags: ['Colistina'],
  },
  {
    year: 2017,
    title: 'Plasmid-mediated colistin resistance in Escherichia coli recovered from healthy poultry',
    authors: 'Dominguez JE, Figueroa Espinosa RA, Redondo LM, Cejas D, Gutkind GO, Chacana PA, Di Conza JA, Fernández-Miyakawa ME.',
    journal: 'Rev Argent Microbiol',
    doi: '10.1016/j.ram.2017.02.001',
    tags: ['Colistina'],
  },
];

// Herramientas de software (registros de Zenodo; DOI de todas las versiones)
const MT_TOOLS = [
  {
    key: 'maldi-one',
    name: 'MALDI-ONE',
    icon: 'monitor',
    version: 'v1.0-beta.1 · 2026',
    es: { kind: 'Aplicación de escritorio (macOS y Windows) · licencia Apache 2.0', d: 'Programa para abrir, revisar, preprocesar y analizar en un mismo lugar espectros MALDI-TOF de distintos equipos, sin programar. Es gratuito: la primera vez que se abre muestra un código del equipo; enviálo a equipomaldiffyb@gmail.com y te mandamos la licencia.', access: 'Abierta',
      does: [
        'Abrir carpetas fid de Bruker, mzML, mzXML, XML de Bruker y listas de señales TXT o CSV.',
        'Preprocesamiento: suavizado, corrección de línea de base, normalización, detección y alineamiento de señales.',
        'Calibrar la masa con un estándar (BTS, Protein Standard I y II) o de forma relativa o interna.',
        'Comparar espectros en vista múltiple o 3D, etiquetar señales y exportar figuras en PNG o JPEG.',
        'Revisar la calidad de cada espectro, ver señales biomarcadoras, etiquetar muestras y exportar a MicrobeNet.',
        'Análisis avanzado multivariado: ordenación (PCA, PCoA, NMDS, PLS-DA, t-SNE, UMAP), distancias entre espectros (Bray-Curtis, Jaccard, coseno), mapas de calor, dendrogramas, PERMANOVA y ANOSIM.',
        'Machine learning: entrenar y validar modelos (Random Forest, LASSO, XGBoost, SVM) con validación cruzada y curvas ROC, ver qué señales pesan en cada modelo (SHAP), detectar espectros atípicos y buscar biomarcadores entre grupos.'
      ] },
    en: { kind: 'Desktop application (macOS and Windows) · Apache 2.0 license', d: 'Software to open, inspect, preprocess and analyse MALDI-TOF spectra from different instruments in one place, with no coding. It is free: on first launch it shows a machine code; send it to equipomaldiffyb@gmail.com and we will send you the license.', access: 'Open',
      does: [
        'Open Bruker fid folders, mzML, mzXML, Bruker XML and TXT or CSV signal lists.',
        'Preprocessing: smoothing, baseline correction, normalization, signal detection and alignment.',
        'Calibrate mass with a standard (BTS, Protein Standard I and II), or with relative or internal calibration.',
        'Compare spectra in multi-panel or 3D view, label signals and export figures as PNG or JPEG.',
        'Check the quality of each spectrum, view biomarker signals, label samples and export to MicrobeNet.',
        'Advanced multivariate analysis: ordination (PCA, PCoA, NMDS, PLS-DA, t-SNE, UMAP), distances between spectra (Bray-Curtis, Jaccard, cosine), heatmaps, dendrograms, PERMANOVA and ANOSIM.',
        'Machine learning: train and validate models (Random Forest, LASSO, XGBoost, SVM) with cross-validation and ROC curves, see which signals drive each model (SHAP), flag atypical spectra and find biomarkers between groups.'
      ] },
    authors: 'Martínez JA, Figueroa-Espinosa R, Barraza L, Di Conza JA.',
    doi: '10.5281/zenodo.24650852',
    license: 'Apache 2.0',
    links: [
      { label: { es: 'Descargar para macOS', en: 'Download for macOS' }, href: 'https://github.com/EMIRA-FFyB/MALDI-ONE/releases/latest/download/MALDI-ONE-macOS.dmg' },
      { label: { es: 'Descargar para Windows', en: 'Download for Windows' }, href: 'https://github.com/EMIRA-FFyB/MALDI-ONE/releases/latest/download/MALDI-ONE-Windows-Setup.exe' },
    ],
  },
  {
    key: 'maldi-one-web',
    name: 'MALDI-ONE web',
    icon: 'globe',
    version: 'v1.0-beta.1 · 2026',
    es: { kind: 'Página web · licencia Apache 2.0', d: 'Las funciones principales de MALDI-ONE en el navegador, sin instalar nada. Los espectros se procesan en la computadora del usuario y no se suben a ningún servidor.', access: 'Abierta',
      does: [
        'Abrir carpetas fid de Bruker, mzML, mzXML, XML de Bruker y listas de señales TXT o CSV.',
        'Preprocesar con pyMALDI y detectar señales, con etiquetas y una tabla donde se pueden agregar señales a mano.',
        'Revisar la calidad de los espectros, ver señales biomarcadoras y etiquetar muestras.',
        'Exportar los espectros a MicrobeNet.'
      ] },
    en: { kind: 'Web page · Apache 2.0 license', d: 'The core features of MALDI-ONE in the browser, with nothing to install. Spectra are processed on the user’s computer and never uploaded to a server.', access: 'Open',
      does: [
        'Open Bruker fid folders, mzML, mzXML, Bruker XML and TXT or CSV signal lists.',
        'Preprocess with pyMALDI and detect signals, with labels and a table where signals can be added by hand.',
        'Check spectrum quality, view biomarker signals and label samples.',
        'Export spectra to MicrobeNet.'
      ] },
    authors: 'Martínez JA, Figueroa-Espinosa R, Barraza L, Di Conza JA.',
    doi: '10.5281/zenodo.24651427',
    license: 'Apache 2.0',
    links: [
      { label: { es: 'Abrir', en: 'Open' }, href: 'https://emira.ffyb.uba.ar/MALDI-ONE-web/' },
    ],
  },
  {
    key: 'maldi-tag',
    name: 'MALDI-TAG',
    icon: 'tag',
    version: 'v1.0.0 · 2026',
    es: { kind: 'Página web · licencia MIT', d: 'El VITEK MS PRIME descarga cada espectro con un código, sin el nombre asignado a cada muestra. MALDI-TAG le devuelve a cada archivo el nombre que le pusiste en la placa. Todo ocurre en el navegador: los archivos no salen de la computadora.', access: 'Abierta',
      does: [
        'Escribir el nombre de cada pocillo en una grilla con la forma de la placa; se pueden cargar varias placas.',
        'Subir los .mzML tal como los descarga el equipo, o la carpeta completa.',
        'Ver en colores qué pocillos tienen sus tres archivos, a cuáles les falta alguno y cuáles no tienen calidad GOOD.',
        'Descargar un ZIP con las carpetas IVD, RUO y RAW, con cada archivo nombrado como su pocillo; el espectro no se modifica.'
      ] },
    en: { kind: 'Web page · MIT license', d: 'The VITEK MS PRIME downloads each spectrum under a code, without the name assigned to each sample. MALDI-TAG gives each file back the name you wrote on the plate. Everything runs in the browser: files never leave the computer.', access: 'Open',
      does: [
        'Type each well’s name in a grid shaped like the target plate; several plates can be added.',
        'Upload the .mzML files exactly as the instrument downloads them, or the whole folder.',
        'See in colour which wells have all three files, which are missing one and which are not of GOOD quality.',
        'Download a ZIP with IVD, RUO and RAW folders, each file named after its well; the spectrum is not modified.'
      ] },
    authors: 'Martínez JA, Figueroa-Espinosa R, Nuske E, Barraza L, Rago L, Di Conza JA.',
    doi: '10.5281/zenodo.23770115',
    license: 'MIT',
    links: [
      { label: { es: 'Abrir', en: 'Open' }, href: 'https://emira.ffyb.uba.ar/MALDI-TAG/' },
    ],
  },
  {
    key: 'pymaldi',
    name: 'pyMALDI',
    icon: 'code',
    version: 'v0.2.0 · 2026',
    es: { kind: 'Biblioteca de Python · licencia MIT', d: 'Biblioteca de Python para leer y preprocesar espectros MALDI-TOF con los mismos resultados que MALDIquant (R). Es el motor de MALDI-ONE y MALDI-ARC.', access: 'Abierta',
      does: [
        'Leer carpetas fid de Bruker sin convertirlas, además de mzML, mzXML, XML de Bruker y listas de señales TXT o CSV.',
        'Aplicar el flujo de MALDIquant: transformación, suavizado, línea de base, calibración, detección y alineamiento de señales.',
        'Obtener resultados numéricos comprobados frente a MALDIquant y MALDIquantForeign.',
        'Usarla en scripts propios para procesar muchos espectros a la vez.'
      ] },
    en: { kind: 'Python library · MIT license', d: 'Python library to read and preprocess MALDI-TOF spectra with the same results as MALDIquant (R). It is the engine of MALDI-ONE and MALDI-ARC.', access: 'Open',
      does: [
        'Read Bruker fid folders without conversion, as well as mzML, mzXML, Bruker XML and TXT or CSV signal lists.',
        'Apply the MALDIquant workflow: transformation, smoothing, baseline correction, calibration, signal detection and alignment.',
        'Get numerical results verified against MALDIquant and MALDIquantForeign.',
        'Use it in your own scripts to process many spectra at once.'
      ] },
    authors: 'Martínez JA, Figueroa-Espinosa R, Barraza L, Di Conza JA.',
    doi: '10.5281/zenodo.23349846',
    license: 'MIT',
  },
  {
    key: 'maldi-arc',
    name: 'MALDI-ARC',
    icon: 'cpu',
    version: 'v2 · 2026',
    es: { kind: 'Clasificador (herramienta de investigación)', d: 'Página que lee mecanismos de resistencia desde el espectro MALDI-TOF de rutina, sin pasos de laboratorio adicionales. Acepta Bruker microflex (carpetas fid en un .zip) y VITEK MS (lista de señales .txt o espectro crudo .mzML) e informa el resultado por cepa.', access: 'DOI en trámite',
      does: [
        'Detectar KPC en Klebsiella pneumoniae por sus señales marcadoras, en cualquier aislamiento.',
        'Distinguir KPC de NDM en aislamientos con carbapenemasa ya confirmada.',
        'Detectar el marcador de mcr-1 (6.650 Da, plásmido IncI2) en Escherichia coli.',
        'Ver para cada cepa si la lectura es confirmada, probable o indeterminada.'
      ] },
    en: { kind: 'Classifier (research tool)', d: 'Web page that reads resistance mechanisms from the routine MALDI-TOF spectrum, with no extra laboratory steps. It accepts Bruker microflex (fid folders in a .zip) and VITEK MS (.txt signal list or raw .mzML spectrum) and reports the result per strain.', access: 'DOI pending',
      does: [
        'Detect KPC in Klebsiella pneumoniae from its marker signals, in any isolate.',
        'Tell KPC from NDM in isolates with a confirmed carbapenemase.',
        'Detect the mcr-1 marker (6,650 Da, IncI2 plasmid) in Escherichia coli.',
        'See for each strain whether the reading is confirmed, probable or indeterminate.'
      ] },
    authors: 'Martínez JA, Figueroa-Espinosa R, Barraza L, Di Conza JA.',
    doi: null,
    soon: true,
  },
];

// Congresos y RENAEM: verificados con los certificados de cada evento (carpeta Doctorado/Seminarios y Congresos
// y Certificados seminarios dados). Orden: fecha descendente.
const MT_RENAEM = {
  es: 'La Red Nacional de Espectrometría de Masas aplicada a la Microbiología Clínica (RENAEM) es una red de laboratorios de microbiología clínica que trabajan con MALDI-TOF MS, activa desde 2015. La coordinan el Instituto Nacional de Enfermedades Infecciosas (INEI–ANLIS «Dr. Carlos G. Malbrán») y el Hospital de Clínicas José de San Martín (FFyB–UBA). EMIRA presentó sus resultados en los encuentros de la red.',
  en: 'The National Network of Mass Spectrometry applied to Clinical Microbiology (RENAEM) is a network of clinical microbiology laboratories working with MALDI-TOF MS, active since 2015. It is coordinated by the National Institute of Infectious Diseases (INEI–ANLIS «Dr. Carlos G. Malbrán») and the Hospital de Clínicas José de San Martín (FFyB–UBA). EMIRA has presented its results at the network’s meetings.',
};

const MT_EVENTS = [
  {
    key: 'imbs2026',
    name: 'Translational Medicine Symposium 2026',
    full: { es: 'Translational Medicine Symposium, organizado por la Maestría Internacional en Ciencias Biomédicas (IMBS) y el Doctorado Binacional Milstein-Köhler (UBA–Universidad de Friburgo)', en: 'Translational Medicine Symposium, organized by the International Master in Biomedical Sciences (IMBS) and the Milstein-Köhler Binational PhD (UBA–University of Freiburg)' },
    date: { es: '10 de noviembre de 2026', en: '10 November 2026' },
    place: 'Facultad de Farmacia y Bioquímica, UBA',
    items: [
      {
        type: { es: 'Póster N.º 34', en: 'Poster no. 34' },
        title: 'From spectral biomarkers to actionable reports: multicentre evaluation of MALDI-ARC, an open tool for carbapenemase and mcr-1 detection',
        authors: 'Martínez-Lozano JA, Figueroa-Espinosa R, Nuske E, Barraza L, Gutkind G, Di Conza J.',
      },
    ],
  },
  {
    key: 'sadebac2026',
    name: 'IX Congreso SADEBAC 2026',
    full: { es: 'IX Congreso de la Sociedad Argentina de Bacteriología, Micología y Parasitología Clínicas (Asociación Argentina de Microbiología)', en: '9th Congress of the Argentine Society of Clinical Bacteriology, Mycology and Parasitology (Argentine Association of Microbiology)' },
    date: { es: '4–6 de noviembre de 2026', en: '4–6 November 2026' },
    place: 'Buenos Aires',
    items: [
      {
        type: { es: 'Comunicación oral', en: 'Oral presentation' },
        title: 'Evaluación multicéntrica de una herramienta web basada en EM MALDI-TOF para la detección rápida de mcr-1 asociado a plásmidos IncI2',
        authors: 'Figueroa-Espinosa R, Nuske E, Martínez-Lozano J, Barraza L, Gonzáles Escalante E, Massa R, Relloso S, Schijman M, Vay C, Gutkind G, Di Conza J.',
        award: { es: 'Premio a la mejor presentación oral (ASM)', en: 'Best Oral Presentation Award (ASM)' },
      },
      {
        type: { es: 'Póster', en: 'Poster' },
        title: 'Evaluación entre centros de un modelo basado en MALDI-TOF MS para la detección de resistencia a carbapenémicos en Klebsiella pneumoniae',
        authors: 'Martínez JA, Figueroa-Espinosa R, Barraza L, Rocca F, Marcano E, Ciminello S, Gutkind G, Di Conza J.',
      },
      {
        type: { es: 'Póster', en: 'Poster' },
        title: 'Clasificación presuntiva de carbapenemasas en Klebsiella pneumoniae mediante análisis del espectro completo por MALDI-TOF MS',
        authors: 'Martínez JA, Figueroa-Espinosa R, Barraza L, Martínez I, Schijman M, González Espinosa F, Gutkind G, Di Conza J.',
      },
      {
        type: { es: 'Póster', en: 'Poster' },
        title: 'Detección presuntiva de KPC y NDM mediante biomarcadores de MALDI-TOF MS en Klebsiella pneumoniae de muestras de vigilancia hospitalaria',
        authors: 'Sullivan R, Martínez A, Figueroa-Espinosa R, Barraza L, Gutkind G, Relloso S, Di Conza J.',
      },
      {
        type: { es: 'Póster', en: 'Poster' },
        title: 'Búsqueda de señales discriminantes por MALDI-TOF MS para diferenciar metalo-β-lactamasas VIM, NDM e IMP en Pseudomonas aeruginosa',
        authors: 'Martinelli A, Figueroa-Espinosa R, Martínez A, Alvarez C, Eiguren A, Serruto G, Gutkind G, Relloso S, Di Conza J.',
      },
    ],
  },
  {
    key: 'renaem2025',
    renaem: true,
    name: 'XI Taller RENAEM',
    full: { es: 'XI Taller de la Red Nacional de Espectrometría de Masas aplicada a la Microbiología Clínica', en: '11th Workshop of the National Network of Mass Spectrometry applied to Clinical Microbiology' },
    date: { es: '3–4 de noviembre de 2025', en: '3–4 November 2025' },
    place: 'Ciudad Autónoma de Buenos Aires',
    items: [
      {
        type: { es: 'Disertación', en: 'Invited talk' },
        title: 'De la placa al algoritmo: detección de resistencia por carbapenemasas en Klebsiella pneumoniae',
        authors: 'Martínez Lozano JA.',
      },
    ],
  },
  {
    key: 'renaem2024',
    renaem: true,
    name: 'X Taller RENAEM',
    full: { es: 'X Taller RENAEM y V Taller Internacional de Espectrometría de Masas Aplicada a la Microbiología Clínica', en: '10th RENAEM Workshop and 5th International Workshop on Mass Spectrometry Applied to Clinical Microbiology' },
    date: { es: '13–15 de noviembre de 2024', en: '13–15 November 2024' },
    place: 'ANLIS «Dr. Carlos G. Malbrán», Ciudad Autónoma de Buenos Aires',
    items: [
      {
        type: { es: 'Disertación', en: 'Invited talk' },
        title: 'Evaluación de biomarcadores para detección de carbapenemasas: estudio multicéntrico en Klebsiella pneumoniae',
        authors: 'Martínez Lozano JA.',
      },
    ],
  },
  {
    key: 'cam2024',
    name: 'XVI Congreso Argentino de Microbiología (CAM 2024)',
    full: { es: 'XVI Congreso Argentino de Microbiología y V Simposio Argentino de Inocuidad Alimentaria (Asociación Argentina de Microbiología)', en: '16th Argentine Congress of Microbiology and 5th Argentine Food Safety Symposium (Argentine Association of Microbiology)' },
    date: { es: '21–23 de agosto de 2024', en: '21–23 August 2024' },
    place: 'Ciudad Autónoma de Buenos Aires',
    items: [
      {
        type: { es: 'Conferencia', en: 'Lecture' },
        title: 'Aplicaciones de MALDI-TOF en la detección temprana de resistencias de impacto clínico',
        authors: 'Gutkind G.',
      },
      {
        type: { es: 'Trabajo V36 · Bacteriología clínica', en: 'Abstract V36 · Clinical bacteriology' },
        title: 'Predicción directa de Klebsiella pneumoniae productora de NDM y KPC mediante protocolos de espectrometría de masas MALDI-TOF de rutina',
        authors: 'Martínez A, Figueroa-Espinosa R, Costa A, González-Espinosa F, Cejas D, Marcano E, Rodríguez CH, Vay C, Gutkind G, Di Conza J.',
      },
      {
        type: { es: 'Trabajo M69 · Bacteriología clínica', en: 'Abstract M69 · Clinical bacteriology' },
        title: 'Caracterización fenotípica y molecular de Enterobacterales productores de carbapenemasas de un centro de salud de la Ciudad de Buenos Aires',
        authors: 'Marcano E, Cejas D, Di Conza J.',
      },
      {
        type: { es: 'Trabajo J105 · Microbiología ambiental', en: 'Abstract J105 · Environmental microbiology' },
        title: 'Uso de Escherichia coli como indicadora de la exposición de la población humana a bacterias resistentes a antimicrobianos en ecosistemas acuáticos del río Paraná medio',
        authors: 'Gonzalez MJ, Ghiglione B, Gonzalez SM, Mayora G, Rojas Molina F, Di Conza JA.',
      },
    ],
  },
  {
    key: 'asm2024',
    name: 'ASM Microbe 2024',
    full: { es: 'Congreso anual de la Sociedad Americana de Microbiología (ASM)', en: 'Annual meeting of the American Society for Microbiology (ASM)' },
    date: { es: 'Junio de 2024', en: 'June 2024' },
    place: 'Atlanta, Estados Unidos',
    items: [
      {
        type: { es: 'Póster', en: 'Poster' },
        title: 'Direct prediction of NDM- and KPC-producing Klebsiella pneumoniae from routine MALDI-TOF mass spectra',
        authors: null,
      },
    ],
  },
  {
    key: 'sadi2023',
    name: 'XXIII Congreso SADI 2023',
    full: { es: 'XXIII Congreso de la Sociedad Argentina de Infectología', en: '23rd Congress of the Argentine Society of Infectious Diseases' },
    date: { es: '2023', en: '2023' },
    place: '',
    items: [
      {
        type: { es: 'Póster 530-P', en: 'Poster 530-P' },
        title: 'Detección de KPC por MALDI-TOF MS: desde los modelos experimentales a la aplicación clínica',
        authors: 'Costa A, Figueroa Espinosa RA, Martínez A, Vay C, Fernández Canigia L, Gutkind G, Di Conza J.',
      },
    ],
  },
  {
    key: 'sadi2021',
    name: 'XXI Congreso SADI 2021',
    full: { es: 'XXI Congreso de la Sociedad Argentina de Infectología', en: '21st Congress of the Argentine Society of Infectious Diseases' },
    date: { es: '2021', en: '2021' },
    place: '',
    items: [
      {
        type: { es: 'Póster 398-P', en: 'Poster 398-P' },
        title: 'Detección de CTX-M y KPC en enterobacterias mediante MALDI-TOF MS a partir de botellas de hemocultivo positivizadas',
        authors: 'Costa A, Figueroa Espinosa RA, Vay C, Fernández Canigia L, Di Conza J, Gutkind G.',
      },
      {
        type: { es: 'Póster 493-P', en: 'Poster 493-P' },
        title: 'Ensayo preliminar para la detección de variantes de KPC (KPC-2, KPC-3, KPC-8 y KPC-31) por espectrometría de masas MALDI-TOF a partir de aislamientos clínicos',
        authors: 'Figueroa Espinosa RA, Costa A, Cejas D, Magariños F, Nicola F, Rodríguez C, Vay C, Radice M, Gutkind G, Di Conza J.',
      },
    ],
  },
];

// Reconocimientos, del más reciente al más antiguo. Fuente de cada uno en «source».
const MT_AWARDS = [
  {
    date: { es: 'Noviembre de 2026', en: 'November 2026' },
    es: { t: 'Premio a la mejor presentación oral', by: 'Sociedad Americana de Microbiología (ASM) · IX Congreso SADEBAC 2026' },
    en: { t: 'Best Oral Presentation Award', by: 'American Society for Microbiology (ASM) · 9th SADEBAC Congress 2026' },
    work: 'Evaluación multicéntrica de una herramienta web basada en EM MALDI-TOF para la detección rápida de mcr-1 asociado a plásmidos IncI2',
    people: 'Figueroa-Espinosa R, Nuske E, Martínez-Lozano J, Barraza L, Gonzáles Escalante E, Massa R, Relloso S, Schijman M, Vay C, Gutkind G, Di Conza J.',
    source: null, // certificado del congreso
  },
  {
    date: { es: 'Abril de 2026', en: 'April 2026' },
    es: { t: 'Premio «Iniciación en la Investigación Científica» 2025 · Categoría A (Estudiantes)', by: 'Facultad de Farmacia y Bioquímica, Universidad de Buenos Aires' },
    en: { t: '«Introduction to Scientific Research» Award 2025 · Category A (Students)', by: 'School of Pharmacy and Biochemistry, University of Buenos Aires' },
    work: 'Evaluación de biomarcadores predictivos de Klebsiella pneumoniae productora de carbapenemasas mediante EM MALDI-TOF VITEK MS PRIME',
    people: 'Lautaro Antonio Barraza',
    source: { label: 'RESCD-2026-170-E-UBA-DCT_FFYB', href: 'https://www.ffyb.uba.ar/wp-content/uploads/2026/04/RESCD-2026-0170-E-UBA-DCT_FFYB.pdf' },
  },
];

const MT_NEWS = [
  {
    date: '2026-12-18',
    es: { t: 'MALDI-ONE y MALDI-ONE web, abiertas y de uso libre', d: 'Las dos herramientas ya son de acceso abierto y uso público. MALDI-ONE web se usa directamente en el navegador, sin instalar nada, y MALDI-ONE (escritorio) se descarga para macOS y Windows desde la sección Herramientas: es gratuita y se activa con un código que se pide a equipomaldiffyb@gmail.com. El código fuente de ambas está publicado con licencia Apache 2.0.' },
    en: { t: 'MALDI-ONE and MALDI-ONE web, open and free to use', d: 'Both tools are now open access and free for public use. MALDI-ONE web runs directly in the browser with nothing to install, and MALDI-ONE (desktop) can be downloaded for macOS and Windows from the Tools section: it is free and is activated with a code requested from equipomaldiffyb@gmail.com. The source code of both is published under the Apache 2.0 license.' },
    tag: 'Software',
  },
  {
    date: '2026-11-29',
    es: { t: 'MALDI-ONE y MALDI-ONE web, en Zenodo', d: 'Se publicó la versión 1.0-beta de ambas herramientas, con DOI 10.5281/zenodo.24650852 (escritorio) y 10.5281/zenodo.24651427 (navegador).' },
    en: { t: 'MALDI-ONE and MALDI-ONE web on Zenodo', d: 'Version 1.0-beta of both tools was released, with DOIs 10.5281/zenodo.24650852 (desktop) and 10.5281/zenodo.24651427 (browser).' },
    tag: 'Software',
  },
  {
    date: '2026-11-06',
    es: { t: 'Premio en SADEBAC 2026', d: 'La comunicación oral sobre la detección de mcr-1 asociado a plásmidos IncI2 con una herramienta web basada en MALDI-TOF recibió el premio a la mejor presentación oral de la ASM. El grupo presentó además tres pósteres.' },
    en: { t: 'Award at SADEBAC 2026', d: 'The oral presentation on detecting IncI2 plasmid-borne mcr-1 with a MALDI-TOF-based web tool received the ASM Best Oral Presentation Award. The group also presented three posters.' },
    tag: 'Congreso',
  },
  {
    date: '2026-10-29',
    es: { t: 'MALDI-TAG v1.0.0', d: 'Publicamos MALDI-TAG, la página para nombrar y ordenar espectros VITEK MS (licencia MIT, DOI 10.5281/zenodo.23770115).' },
    en: { t: 'MALDI-TAG v1.0.0', d: 'We released MALDI-TAG, a web page to name and sort VITEK MS spectra (MIT license, DOI 10.5281/zenodo.23770115).' },
    tag: 'Software',
  },
  {
    date: '2026-10-13',
    es: { t: 'pyMALDI v0.2.0', d: 'Primera versión pública de pyMALDI, biblioteca de Python para leer y preprocesar espectros MALDI-TOF (licencia MIT, DOI 10.5281/zenodo.23349846).' },
    en: { t: 'pyMALDI v0.2.0', d: 'First public release of pyMALDI, a Python library to read and preprocess MALDI-TOF spectra (MIT license, DOI 10.5281/zenodo.23349846).' },
    tag: 'Software',
  },
  {
    date: '2026-09-02',
    es: { t: 'Artículo en Antimicrobial Agents and Chemotherapy', d: 'PER-14, una variante de β-lactamasa con menor sensibilidad a avibactam y relebactam.' },
    en: { t: 'Paper in Antimicrobial Agents and Chemotherapy', d: 'PER-14, a β-lactamase variant with reduced sensitivity to avibactam and relebactam.' },
    tag: 'Publicación',
  },
  {
    date: '2026-04-02',
    es: { t: 'Premio «Iniciación en la Investigación Científica» 2025', d: 'La FFyB-UBA premió en la Categoría A (Estudiantes) el trabajo de Lautaro Barraza «Evaluación de biomarcadores predictivos de Klebsiella pneumoniae productora de carbapenemasas mediante EM MALDI-TOF VITEK MS PRIME».' },
    en: { t: '«Introduction to Scientific Research» Award 2025', d: 'FFyB-UBA awarded, in Category A (Students), Lautaro Barraza’s work on predictive biomarkers of carbapenemase-producing Klebsiella pneumoniae by MALDI-TOF VITEK MS PRIME.' },
    tag: 'Premio',
  },
  {
    date: '2026-03-06',
    es: { t: 'Artículo en Antibiotics', d: 'Epidemiología de Enterobacterales resistentes a carbapenemes durante la pandemia de COVID-19 en Buenos Aires.' },
    en: { t: 'Paper in Antibiotics', d: 'Epidemiology of carbapenem-resistant Enterobacterales during the COVID-19 pandemic in Buenos Aires.' },
    tag: 'Publicación',
  },
];

const MT_THESES = [
  {
    year: { es: 'En curso', en: 'Ongoing' },
    es: 'MALDI-TOF y Machine Learning para la detección rápida de resistencia antimicrobiana en K. pneumoniae y otras enterobacterias de relevancia clínica',
    en: 'MALDI-TOF and machine learning for rapid detection of antimicrobial resistance in K. pneumoniae and other clinically relevant Enterobacterales',
    student: 'J. A. Martínez Lozano',
    level: { es: 'Doctorado · UBA', en: 'PhD · UBA' },
  },
  {
    year: { es: '2025', en: '2025' },
    es: 'Caracterización de resistencia a quinolonas en aislamientos de Enterobacterales provenientes de animales de compañía',
    en: 'Characterization of quinolone resistance in Enterobacterales isolates from companion animals',
    student: 'E. O. Nuske · ' + 'Dir.: J. A. Di Conza; dir. adj.: M. V. Rumi',
    level: { es: 'Maestría en Biología Molecular Médica · UBA', en: 'MSc in Medical Molecular Biology · UBA' },
  },
  {
    year: { es: '2023', en: '2023' },
    es: 'Detección y caracterización rápida de β-lactamasas de relevancia clínica en bacilos gram negativos',
    en: 'Rapid detection and characterization of clinically relevant β-lactamases in Gram-negative bacilli',
    student: 'R. A. Figueroa Espinosa · Dir.: J. A. Di Conza',
    level: { es: 'Doctorado · UBA', en: 'PhD · UBA' },
  },
  {
    year: { es: '2023', en: '2023' },
    es: 'Detección de β-lactamasas en Enterobacterales empleando espectrometría de masas MALDI-TOF',
    en: 'Detection of β-lactamases in Enterobacterales using MALDI-TOF mass spectrometry',
    student: 'A. Costa · Dir.: G. Gutkind; dir. adj.: J. A. Di Conza',
    level: { es: 'Doctorado · UBA', en: 'PhD · UBA' },
  },
];

Object.assign(window, { MT_CONTACT, MT_EMAILS, MT_PEOPLE, MT_LINES, MT_PUBS, MT_TOOLS, MT_RENAEM, MT_EVENTS, MT_AWARDS, MT_NEWS, MT_THESES });
