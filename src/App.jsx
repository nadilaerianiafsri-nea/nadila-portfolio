import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import TechnologyMark from './TechnologyMark.jsx';

gsap.registerPlugin(ScrollTrigger);

const BASE = import.meta.env.BASE_URL;
const LANGUAGE_KEY = 'nadila-portfolio-language';
function readLanguage() {
  try {
    return window.localStorage.getItem(LANGUAGE_KEY)==='id'?'id':'en';
  } catch {
    return 'en';
  }
}
function saveLanguage(lang) {
  try { window.localStorage.setItem(LANGUAGE_KEY,lang); } catch { /* Storage may be disabled. */ }
}
function swipeDirection(start,end) {
  if(!start||!end)return 0;
  const dx=end.clientX-start.x;
  const dy=end.clientY-start.y;
  return Math.abs(dx)>=48 && Math.abs(dx)>Math.abs(dy)*1.5 ? (dx<0?1:-1) : 0;
}
const IMAGE_ROOT = `${BASE}images/`;
const PROJECT_IMAGE_ROOT = `${IMAGE_ROOT}ProjectFoto/`;
const DOCUMENT_PREVIEW_ROOT = `${BASE}certificate/previews/`;
const LINKEDIN = 'https://www.linkedin.com/in/nadila-eriani-afsri-a661a6403/';
const GITHUB = 'https://github.com/nadilaerianiafsri-nea';
const EMAIL = 'nadilaerianiafsri@gmail.com';
const CONTACT_ENDPOINT = 'https://formspree.io/f/mvkaevye';
// Public CVs: keep the approved language versions in public/cv/.
const CV_FILES = {
  en: 'Nadila_Eriani Afsri_Resume_EN.pdf',
  id: 'nadila-cv.pdf',
};
const WHATSAPP_URL = ''; // Set to an approved https://wa.me/... link.
const INSTAGRAM_URL = ''; // Set to an approved https://www.instagram.com/... link.
const CV_URLS = Object.fromEntries(Object.entries(CV_FILES).map(([language,file])=>[language,`${BASE}cv/${encodeURIComponent(file)}`]));
const SIBAPAK_ARTICLE = 'https://pcr.ac.id/artikel/read/hilirisasi-riset-kampus-pcr-dan-kanwil-kemenkum-riau-luncurkan-si-bapak-untuk-modernisasi-layanan-posbankum';
const SCRATCH_ARTICLE = 'https://pcr.ac.id/artikel/read/pcr-lakukan-pelatihan-game-edukatif-scratch-untuk-siswa-sd-it-al-ittihad-pekanbaru';
const bilingual = (en, id) => ({ en, id });
const PROJECTS = [
  { id:'sibapak', name:'SI BAPAK', year:'2026', image:'sibapak.png', live:'https://sibapak.pocari.id/', article:SIBAPAK_ARTICLE, stack:['React','Vite','Tailwind CSS','Supabase'], role:bilingual('Web Developer · Collaborative project','Web Developer · Proyek kolaborasi'), description:bilingual('Sistem Informasi Posbankum Berdampak, a collaborative web platform supporting legal aid information and services in Riau. Contributed to feature development, maintenance and data management.','Sistem Informasi Posbankum Berdampak, platform web kolaboratif untuk mendukung informasi dan layanan Posbankum di Riau. Berkontribusi pada pengembangan fitur, pemeliharaan, dan pengelolaan data.') },
  { id:'library', name:'e-perpuskum Riau', year:'2026', image:'library.png', live:'https://portalperpusriau.tech/', stack:['Next.js','React','TypeScript','NestJS','REST API','MariaDB','Docker Compose'], role:bilingual('Full-Stack Developer · Internship','Full-Stack Developer · Kerja praktik'), description:bilingual('Digital library portal with book catalogs, membership, reservations and lending. Developed frontend and backend, integrated APIs and deployed using Docker Compose on a Linux VPS.','Portal perpustakaan digital dengan katalog buku, keanggotaan, reservasi, dan peminjaman. Mengembangkan frontend dan backend, mengintegrasikan API, serta melakukan deployment menggunakan Docker Compose pada VPS Linux.') },
  { id:'pasihperda', name:'PASIH PERDA', year:'2026', image:'pasihperda.webp', live:'https://pasihperda.kemenkum.go.id/', stack:[], role:bilingual('Project Contributor · Institutional innovation','Kontributor Proyek · Inovasi instansi'), description:bilingual('Pendampingan Analisis dan Evaluasi Hukum Peraturan Daerah, a public portal presenting regional legal analysis and evaluation results by Kantor Wilayah Kementerian Hukum Riau for public, academic and research use.','Pendampingan Analisis dan Evaluasi Hukum Peraturan Daerah, portal publik yang menyajikan hasil analisis dan evaluasi hukum peraturan daerah oleh Kantor Wilayah Kementerian Hukum Riau untuk masyarakat, akademisi, dan penelitian.') },
  { id:'harmonitas', name:'HARMONITAS', year:'2026', image:'harmonitas.png', live:'https://www.harmonitas-riau.web.id/', stack:[], role:bilingual('Co-Creator · Institutional innovation','Co-Creator · Inovasi instansi'), description:bilingual('Harmonisasi dan Fasilitasi Ranperda dan Ranperkada Tuntas, a digital platform supporting the harmonization and facilitation of draft regional regulations and draft regional head regulations at Kantor Wilayah Kementerian Hukum Riau.','Harmonisasi dan Fasilitasi Ranperda dan Ranperkada Tuntas, platform digital yang mendukung proses harmonisasi dan fasilitasi rancangan peraturan daerah serta rancangan peraturan kepala daerah pada Kantor Wilayah Kementerian Hukum Riau.') },
  { id:'sipmas', repositories:[{url:'https://github.com/nadilaerianiafsri-nea/sipmas-app', label:'GitHub'}], name:'SIPMAS', year:'2025', image:'sipmas.png', gallery:['sipmas.png','sipmas-home.png','sipmas-complaints.png'], stack:['Backend Development','Team Collaboration'], role:bilingual('Backend Developer','Backend Developer'), description:bilingual('Student complaint information system. Responsible for backend development and collaborated with the team to support student complaint and administrative functionality.','Sistem Informasi Pengaduan Mahasiswa. Bertanggung jawab pada pengembangan backend dan berkolaborasi dengan tim untuk mendukung fungsi pengaduan mahasiswa dan administrasi.') },
  { id:'hoax', repositories:[{url:'https://github.com/nadilaerianiafsri-nea/deteksi-hoax', label:bilingual('GitHub · React app','GitHub · Aplikasi React')},{url:'https://github.com/nadilaerianiafsri-nea/deteksi-hoax-web', label:'GitHub · FastAPI'}], name:bilingual('Hoax Detection System','Sistem Deteksi Berita Hoaks'), year:'2026', image:'hoax-detection.png', gallery:['hoax-detection.png','hoax-detection-dashboard.png','hoax-detection-history.png'], stack:['NLP','LSTM','IndoBERT','TF-IDF','PyTorch','FastAPI'], role:bilingual('AI & Web Development','AI & Web Development'), description:bilingual('A web-based hoax detection application using natural language processing. Integrated LSTM, IndoBERT, TF-IDF and PyTorch with a FastAPI backend.','Aplikasi deteksi berita hoaks berbasis web menggunakan NLP. Mengintegrasikan LSTM, IndoBERT, TF-IDF, dan PyTorch dengan backend FastAPI.') },
  { id:'forecast', repositories:[{url:'https://github.com/nadilaerianiafsri-nea/forecasting', label:'GitHub'}], name:bilingual('Vehicle Forecasting','Sistem Peramalan Jumlah Kendaraan'), year:'2026', image:'vehicle-forecasting.png', gallery:['vehicle-forecasting.png','vehicle-forecasting-evaluation.png','vehicle-forecasting-input.png'], stack:['React','Supabase','Forecasting','MAE','RMSE','MAPE'], role:bilingual('Web Development & Data Analytics','Web Development & Data Analytics'), description:bilingual('An interactive web dashboard comparing actual vehicle counts and forecasts, with evaluation metrics including MAE, RMSE and MAPE.','Dashboard web interaktif untuk membandingkan jumlah kendaraan aktual dan hasil peramalan, serta menampilkan evaluasi MAE, RMSE, dan MAPE.') },
  { id:'books', repositories:[{url:'https://github.com/nadilaerianiafsri-nea/PersonalBookManager', label:'GitHub'}], name:'Personal Book Manager', year:'2024–2025', image:'personal-book-manager.png', gallery:['personal-book-manager.png','personal-book-manager-home.png'], stack:['PHP','Laravel','Authentication','CRUD'], role:bilingual('Framework-based Web Development','Pengembangan Aplikasi Berbasis Framework'), description:bilingual('A Laravel application for managing a personal book collection with user authentication, CRUD, genre grouping and reading status.','Aplikasi Laravel untuk mengelola koleksi buku pribadi, dengan autentikasi pengguna, CRUD, pengelompokan genre, dan status membaca.') },
  { id:'gis', repositories:[{url:'https://github.com/nadilaerianiafsri-nea/kualitas-sumur', label:'GitHub'}], name:bilingual('Well Water Quality GIS','SIG Kualitas Air Sumur'), year:'2026', image:'water-quality-gis.png', gallery:['water-quality-gis.png','water-quality-gis-database.png','water-quality-gis-statistics.png','water-quality-gis-charts.png'], stack:['GIS','Web Development','Data Visualization'], role:bilingual('GIS Development','Pengembangan SIG'), description:bilingual('A web GIS visualizing well water quality in three districts of Pekanbaru, including mapped locations, statistics and potential pollution risk information.','SIG berbasis web untuk memvisualisasikan kualitas air sumur di tiga kecamatan di Pekanbaru, meliputi peta lokasi, statistik, dan informasi potensi risiko pencemaran.') },
];
// Case studies expand the existing project summaries without exposing client internals.
const PROJECT_CASES = {
  sibapak: {
    contribution: bilingual('Contributed to feature development, application maintenance and data management in collaboration with the project team.','Berkontribusi pada pengembangan fitur, pemeliharaan aplikasi, dan pengelolaan data bersama tim proyek.'),
    features: bilingual(['Legal aid information and services','Posbankum data management','Digital service support'],['Informasi dan layanan bantuan hukum','Pengelolaan data Posbankum','Dukungan layanan digital']),
    approach: bilingual('The application uses React and Vite for its web interface, Tailwind CSS for styling, and Supabase for data management.','Aplikasi menggunakan React dan Vite untuk antarmuka web, Tailwind CSS untuk penataan tampilan, serta Supabase untuk pengelolaan data.'),
  },
  library: {
    contribution: bilingual('Developed frontend and backend features, integrated REST APIs, and contributed to deployment and troubleshooting using Docker Compose on a Linux VPS.','Mengembangkan fitur frontend dan backend, mengintegrasikan REST API, serta berkontribusi dalam deployment dan troubleshooting menggunakan Docker Compose pada VPS Linux.'),
    features: bilingual(['Book catalog','Membership','Reservations','Book lending'],['Katalog buku','Keanggotaan','Reservasi','Peminjaman buku']),
    approach: bilingual('The portal combines a Next.js and React frontend with a NestJS backend, REST APIs and MariaDB. Docker Compose supports deployment on a Linux VPS.','Portal menggabungkan frontend Next.js dan React dengan backend NestJS, REST API, dan MariaDB. Docker Compose mendukung deployment pada VPS Linux.'),
  },
  pasihperda: {
    contribution: bilingual('Contributed to the development of the PASIH PERDA innovation, as recognized by the institutional award listed in Honors & Awards.','Berkontribusi dalam pengembangan inovasi PASIH PERDA, sebagaimana tercantum dalam penghargaan instansi pada bagian Penghargaan.'),
    features: bilingual(['Regional legal analysis and evaluation results','Public information and news','Institutional information and contact'],['Hasil analisis dan evaluasi hukum peraturan daerah','Informasi dan berita publik','Informasi dan kontak instansi']),
    approach: bilingual('The public-facing portal organizes legal analysis results and news into dedicated navigation sections for straightforward access.','Portal publik mengelompokkan hasil analisis hukum dan berita melalui menu navigasi khusus agar mudah diakses.'),
  },
  harmonitas: {
    contribution: bilingual('Listed as a co-creator of HARMONITAS, a registered computer program (Registration No. 001534461), as documented in the Intellectual Property section.','Tercatat sebagai salah satu pencipta HARMONITAS, program komputer yang telah dicatatkan (Nomor pencatatan 001534461), sebagaimana tercantum pada bagian Kekayaan Intelektual.'),
    features: bilingual(['Harmonization of draft regional regulations (Ranperda)','Facilitation of draft regional head regulations (Ranperkada)','Coordination of regional legal drafting services'],['Harmonisasi rancangan peraturan daerah (Ranperda)','Fasilitasi rancangan peraturan kepala daerah (Ranperkada)','Koordinasi layanan pembentukan produk hukum daerah']),
    approach: bilingual('The platform integrates harmonization and facilitation services in a digital environment to support coordination between the Ministry of Law and regional government institutions.','Platform mengintegrasikan layanan harmonisasi dan fasilitasi dalam lingkungan digital untuk mendukung koordinasi antara Kementerian Hukum dan instansi pemerintah daerah.'),
  },
  sipmas: {
    contribution: bilingual('Worked on backend development and collaborated with the team to support student complaint and administrative functionality.','Mengerjakan pengembangan backend dan berkolaborasi dengan tim untuk mendukung fungsi pengaduan mahasiswa serta administrasi.'),
    features: bilingual(['Student complaints','Administrative functionality'],['Pengaduan mahasiswa','Fungsi administrasi']),
    approach: bilingual('The project separates backend responsibilities from the interface development within a collaborative team workflow.','Pengerjaan proyek membagi tanggung jawab pengembangan backend dan antarmuka dalam alur kerja kolaboratif tim.'),
  },
  hoax: {
    contribution: bilingual('Worked on the integration of natural language processing and deep learning components with the FastAPI-based web application.','Mengerjakan integrasi komponen pemrosesan bahasa alami dan deep learning dengan aplikasi web berbasis FastAPI.'),
    features: bilingual(['News text analysis','Hoax detection','Web-based analysis interface'],['Analisis teks berita','Deteksi berita hoaks','Antarmuka analisis berbasis web']),
    approach: bilingual('The system uses LSTM, IndoBERT, TF-IDF and PyTorch for news analysis, with FastAPI supporting web integration.','Sistem menggunakan LSTM, IndoBERT, TF-IDF, dan PyTorch untuk analisis berita, dengan FastAPI mendukung integrasi web.'),
  },
  forecast: {
    contribution: bilingual('Worked on web development and data analytics for the vehicle forecasting dashboard.','Mengerjakan pengembangan web dan analisis data pada dashboard peramalan jumlah kendaraan.'),
    features: bilingual(['Actual and forecast data comparison','Interactive dashboard','MAE, RMSE and MAPE evaluation'],['Perbandingan data aktual dan prediksi','Dashboard interaktif','Evaluasi MAE, RMSE, dan MAPE']),
    approach: bilingual('React and Supabase support the dashboard. Forecast evaluation uses MAE, RMSE and MAPE to describe prediction errors.','React dan Supabase mendukung dashboard. Evaluasi peramalan menggunakan MAE, RMSE, dan MAPE untuk menggambarkan kesalahan prediksi.'),
  },
  books: {
    contribution: bilingual('Developed a framework-based web application for managing a personal book collection.','Mengembangkan aplikasi web berbasis framework untuk mengelola koleksi buku pribadi.'),
    features: bilingual(['User authentication','Book collection CRUD','Genre grouping','Reading status'],['Autentikasi pengguna','CRUD koleksi buku','Pengelompokan genre','Status membaca']),
    approach: bilingual('The project applies PHP and Laravel to user authentication and book collection management through CRUD operations.','Proyek menerapkan PHP dan Laravel untuk autentikasi pengguna dan pengelolaan koleksi buku melalui operasi CRUD.'),
  },
  gis: {
    contribution: bilingual('Worked on web GIS development and data visualization for well water quality information.','Mengerjakan pengembangan SIG berbasis web dan visualisasi data informasi kualitas air sumur.'),
    features: bilingual(['Well location mapping','Water quality statistics','Potential pollution risk visualization'],['Pemetaan lokasi sumur','Statistik kualitas air','Visualisasi potensi risiko pencemaran']),
    approach: bilingual('The web GIS combines spatial information and statistical visualization to present well water quality across three districts of Pekanbaru.','SIG berbasis web menggabungkan informasi spasial dan visualisasi statistik untuk menyajikan kualitas air sumur di tiga kecamatan di Pekanbaru.'),
  },
};
const CASE_LABELS = {
  en: { title:'PROJECT CASE STUDY', overview:'Project overview', contribution:'My contributions', features:'Key features', approach:'Technical approach', technologies:'Technologies & methods', links:'Project links' },
  id: { title:'STUDI KASUS PROYEK', overview:'Ringkasan proyek', contribution:'Kontribusi saya', features:'Fitur utama', approach:'Pendekatan teknis', technologies:'Teknologi & metode', links:'Tautan proyek' },
};
const FEATURED_PROJECT_IDS = new Set(['sibapak', 'library', 'pasihperda', 'harmonitas']);

const RIGHTS = [
  {id:'harmonitas-rights', documentPreview:{thumbnail:'harmonitas-thumb.webp', pages:['harmonitas-1.webp','harmonitas-2.webp'], label:bilingual('View Copyright Certificate','Lihat Surat Hak Cipta')}, name:'HARMONITAS', subtitle:'Harmonisasi dan Fasilitasi Ranperda dan Ranperkada Tuntas', number:'001534461'},
  {id:'sibapak-rights', documentPreview:{thumbnail:'sibapak-thumb.webp', pages:['sibapak-1.webp','sibapak-2.webp'], label:bilingual('View Copyright Certificate','Lihat Surat Hak Cipta')}, name:'SI BAPAK', subtitle:'Sistem Informasi Posbankum Berdampak', number:'001540866'},
];
const AWARDS = [
  {id:'pasih-award', website:'https://pasihperda.kemenkum.go.id/', documentPreview:{thumbnail:'pasihperda-thumb.webp', pages:['pasihperda-1.webp'], label:bilingual('View Award Document','Lihat Dokumen Penghargaan')}, name:bilingual('PASIH PERDA Innovation Award','Penghargaan Pengembangan Inovasi PASIH PERDA'), issuer:'Kantor Wilayah Kementerian Hukum Riau', year:'2026', description:bilingual('Recognition for contributing to the development of the PASIH PERDA innovation. Decision No. W.4-1452.HN.01.02 Tahun 2026.','Penghargaan atas kontribusi dalam pembangunan inovasi PASIH PERDA. Nomor keputusan: W.4-1452.HN.01.02 Tahun 2026.')},
  {id:'gineco-award', documentPreview:{thumbnail:'gineco-thumb.webp', pages:['gineco-1.webp'], label:bilingual('View Certificate','Lihat Sertifikat')}, name:'Bronze Medal – GINECO 2024', issuer:'Global Innovation and Entrepreneurship Competition', year:'2024', description:bilingual('Team bronze medal in the Innovation (University) category for a technology innovation concept supporting efficiency, sustainability and waste management in agriculture and fisheries.','Meraih medali perunggu bersama tim pada kategori Innovation (University) melalui gagasan inovasi teknologi untuk efisiensi, keberlanjutan, dan pengelolaan limbah di sektor pertanian dan perikanan.')},
];
const COMMUNITY = [
  {id:'sibapak-community', name:bilingual('SI BAPAK Community Service','Pengabdian kepada Masyarakat SI BAPAK'), issuer:'Politeknik Caltex Riau & Kanwil Kementerian Hukum Riau', year:'2026', image:'sibapak.jpeg', article:SIBAPAK_ARTICLE, description:bilingual('Member of a community service team supporting implementation and adoption of the digital Posbankum system.','Anggota tim Pengabdian kepada Masyarakat dalam implementasi dan pendampingan pemanfaatan sistem Posbankum digital.')},
  {id:'scratch-community', name:bilingual('Scratch Programming Workshop','Pelatihan Game Edukatif Scratch'), issuer:'Politeknik Caltex Riau · SD IT Al-Ittihad Pekanbaru', year:'2025', image:'scratch.jfif', article:SCRATCH_ARTICLE, video:'https://www.instagram.com/reels/DSG7hjZEUI-/', description:bilingual('Participated in a community service workshop introducing visual programming and educational game creation with Scratch.','Berpartisipasi dalam kegiatan Pengabdian kepada Masyarakat berupa pengenalan pemrograman visual dan pembuatan game edukatif menggunakan Scratch.')},
];
const STACK = [
  {name:bilingual('Programming Languages','Bahasa Pemrograman'), items:['JavaScript','TypeScript','PHP','Python','SQL']},
  {name:'Frontend Development', items:['HTML','CSS','React','Next.js','Tailwind CSS','Vite']},
  {name:'Backend Development', items:['NestJS','Laravel','FastAPI','REST API']},
  {name:bilingual('Database Management','Pengelolaan Basis Data'), items:['MySQL','MariaDB','Supabase']},
  {name:'Deployment & Version Control', items:['Docker','Docker Compose','Linux VPS','Git','GitHub','Netlify']},
  {name:'AI & Data Analytics', items:['Machine Learning','Deep Learning','NLP','Forecasting','Data Visualization']},
  {name:'Software Development', items:['Full-Stack Development','API Integration','CRUD','Debugging','Software Testing']},
];
const CONTENT = {
  en: {
    documentTitle:'DOCUMENT PREVIEW', documentFit:'Fit page', documentRead:'Fit width', documentPages:'Page display', documentSelected:'Selected document pages.', documentDescription:'Original document preview.', documentPage:'Page', previousPage:'Previous page', nextPage:'Next page', documentClose:'Close document preview', documentSwipe:'Swipe left or right to browse pages.', navigationLabel:'Main navigation', languageLabel:'Language', homeLabel:'Nadila — home', swipeHint:'Swipe left or right to browse images.',
    nav:{work:'Work',about:'About',experience:'Experience',education:'Education',stack:'Stack',achievements:'Achievements',community:'Community',contact:'Contact'}, contactButton:'Get in touch', greeting:"Hi, I'm Nadila.", heroAccent:'As a Full-Stack Developer, I build.', heroText:'Full-Stack Developer focused on building meaningful web applications, turning data into insights, and creating digital solutions, from user interfaces and backend services to databases and deployment.', explore:'Explore selected work', linkedin:'LinkedIn profile', cv:'Download CV', location:'Based in Pekanbaru, Indonesia', portraitSub:'Full-Stack Developer', workEyebrow:'01 / SELECTED WORK', workTitleA:'Work that', workTitleB:'speaks for itself.', workIntro:'Government information systems and academic projects spanning full-stack development, backend engineering, AI and data analytics.', featuredTitle:'Featured projects', featuredIntro:'Selected projects for public services, developed through internship and institutional collaboration.', academicTitle:'Academic projects', academicIntro:'Coursework spanning web development, backend engineering, AI and data analytics.', website:'Visit website', article:'Official publication', video:'Watch on Instagram', enlarge:'View Project', gallery:'View gallery', previousImage:'Previous image', nextImage:'Next image', imageCount:'Image', evidence:'View documentation', noImage:'Project overview', aboutEyebrow:'02 / ABOUT ME', aboutTitleA:'More than', aboutTitleB:'just the interface.', aboutP1:'I have hands-on experience in software development at Kantor Wilayah Kementerian Hukum Riau, working on digital solutions for public services in collaboration with the team.', aboutP2:'My work spans frontend, backend, REST APIs, databases and deployment. I am also listed as a co-creator of two registered software works and have participated in collaborative technology projects for public services.', aboutSideTitle:'What I focus on', aboutFocus:['Thoughtful user interfaces','Backend integration and data','Practical deployment'], experienceEyebrow:'03 / THE JOURNEY', experienceTitle:'Professional experience', experienceIntro:'Building a stronger foundation through real assignments and continuous learning.', internDate:'Aug — Dec 2026', internTitle:'Full-Stack Developer Intern', internCompany:'Kantor Wilayah Kementerian Hukum Riau', internDesc:'Developed frontend and backend for e-perpuskum Riau; contributed to SI BAPAK feature development, maintenance and data management; worked with Docker Compose, Linux VPS deployment and troubleshooting in collaboration with the team.', eduDate:'Aug 2023 — Present', eduTitle:'D4 – Informatics Engineering', eduCompany:'Politeknik Caltex Riau', eduEyebrow:'04 / EDUCATION', eduHeading:'Academic background.', eduGpa:'GPA', eduAreas:'Areas of study', eduTopics:['Software Engineering','Web Development','Database Systems','Data Analytics'], eduDesc:'Focused on software engineering, web development, database systems and data analytics, with practical experience through academic projects and teamwork.', stackEyebrow:'05 / TOOLS & TECHNOLOGIES', stackTitle:'Tools & Technologies.', stackIntro:'Languages, frameworks and technologies used in my projects.', rightsEyebrow:'06 / INTELLECTUAL PROPERTY', rightsTitle:'Registered software works.',   rightsRole:'Co-Creator · Registered software copyright', registration:'Registration No.', rightsAgency:'Directorate General of Intellectual Property (DJKI) · 2026', awardsEyebrow:'07 / HONORS & AWARDS', awardsTitle:'Recognition & achievements.',  communityEyebrow:'08 / COMMUNITY ENGAGEMENT', communityTitle:'Technology for communities.',  communityRole:'Community Service Team Member', contactEyebrow:'09 / CONTACT', contactA:'Have something', contactB:'in mind?', contactText:'I welcome opportunities in software development and collaboration on meaningful digital projects. Let’s connect.', contactLink:'Connect on LinkedIn', footerNote:'Designed and developed with care.', backTop:'Back to top', imageClose:'Close image preview', imageDescription:'Documentation from the project or activity.', menuOpen:'Open navigation', menuClose:'Close navigation', skip:'Skip to content', photoAlt:'Portrait of Nadila Eriani Afsri', previewTitle:'DOCUMENTATION', imageUnavailable:'Image unavailable.'
  },
  id: {
    documentTitle:'PRATINJAU DOKUMEN', documentFit:'Halaman utuh', documentRead:'Sesuaikan lebar', documentPages:'Tampilan halaman', documentSelected:'Halaman dokumen pilihan.', documentDescription:'Pratinjau dokumen asli.', documentPage:'Halaman', previousPage:'Halaman sebelumnya', nextPage:'Halaman berikutnya', documentClose:'Tutup pratinjau dokumen', documentSwipe:'Geser ke kiri atau kanan untuk melihat halaman.', navigationLabel:'Navigasi utama', languageLabel:'Bahasa', homeLabel:'Nadila — beranda', swipeHint:'Geser ke kiri atau kanan untuk melihat gambar.',
    nav:{work:'Proyek',about:'Tentang',experience:'Pengalaman',education:'Pendidikan',stack:'Teknologi',achievements:'Pencapaian',community:'Pengabdian',contact:'Kontak'}, contactButton:'Hubungi saya', greeting:'Halo, aku Nadila.', heroAccent:'Sebagai Full-Stack Developer, saya berkarya.', heroText:'Full-Stack Developer yang berfokus pada pengembangan aplikasi web, pengolahan data, dan solusi digital yang bermanfaat, mulai dari antarmuka dan layanan backend hingga basis data serta deployment.', explore:'Lihat proyek pilihan', linkedin:'Profil LinkedIn', cv:'Unduh CV', location:'Berdomisili di Pekanbaru, Indonesia', portraitSub:'Full-Stack Developer', workEyebrow:'01 / PROYEK PILIHAN', workTitleA:'Hasil kerja', workTitleB:'yang nyata.', workIntro:'Sistem informasi untuk instansi pemerintahan dan proyek akademik di bidang full-stack, backend, kecerdasan buatan, serta analisis data.', featuredTitle:'Proyek unggulan', featuredIntro:'Proyek pilihan untuk layanan masyarakat, dikembangkan melalui kerja praktik dan kolaborasi instansi.', academicTitle:'Proyek akademik', academicIntro:'Proyek perkuliahan di bidang pengembangan web, backend, kecerdasan buatan, dan analisis data.', website:'Kunjungi website', article:'Publikasi resmi', video:'Tonton di Instagram', enlarge:'Lihat Proyek', gallery:'Lihat galeri', previousImage:'Gambar sebelumnya', nextImage:'Gambar berikutnya', imageCount:'Gambar', evidence:'Lihat dokumentasi', noImage:'Ringkasan proyek', aboutEyebrow:'02 / TENTANG SAYA', aboutTitleA:'Bukan hanya', aboutTitleB:'tampilan.', aboutP1:'Aku memiliki pengalaman langsung dalam pengembangan perangkat lunak di Kantor Wilayah Kementerian Hukum Riau, mengembangkan solusi digital untuk layanan masyarakat bersama tim.', aboutP2:'Pengalamanku meliputi frontend, backend, REST API, basis data dan deployment. Aku juga tercatat sebagai salah satu pencipta dua program komputer serta berpartisipasi dalam proyek teknologi kolaboratif untuk layanan masyarakat.', aboutSideTitle:'Fokus yang terus dikembangkan', aboutFocus:['Antarmuka yang mudah digunakan','Integrasi backend dan data','Deployment yang praktis'], experienceEyebrow:'03 / PERJALANAN', experienceTitle:'Pengalaman profesional', experienceIntro:'Mengembangkan kemampuan melalui tugas nyata dan proses belajar berkelanjutan.', internDate:'Ags — Des 2026', internTitle:'Full-Stack Developer Intern', internCompany:'Kantor Wilayah Kementerian Hukum Riau', internDesc:'Mengembangkan frontend dan backend e-perpuskum Riau; berkontribusi pada pengembangan fitur, pemeliharaan, serta pengelolaan data SI BAPAK; melakukan konfigurasi Docker Compose, deployment ke VPS Linux dan troubleshooting bersama tim.', eduDate:'Ags 2023 — Sekarang', eduTitle:'D4 – Teknik Informatika', eduCompany:'Politeknik Caltex Riau', eduEyebrow:'04 / PENDIDIKAN', eduHeading:'Latar belakang pendidikan.', eduGpa:'IPK', eduAreas:'Bidang pembelajaran', eduTopics:['Rekayasa Perangkat Lunak','Pengembangan Web','Sistem Basis Data','Analisis Data'], eduDesc:'Berfokus pada rekayasa perangkat lunak, pengembangan web, sistem basis data, dan analisis data, dengan pengalaman praktik melalui proyek akademik dan kerja sama tim.', stackEyebrow:'05 / TOOLS & TEKNOLOGI', stackTitle:'Tools & Teknologi.', stackIntro:'Bahasa pemrograman, framework, dan teknologi yang digunakan dalam proyek saya.', rightsEyebrow:'06 / KEKAYAAN INTELEKTUAL', rightsTitle:'Pencatatan hak cipta program komputer.',   rightsRole:'Co-Creator · Pencatatan hak cipta', registration:'Nomor pencatatan', rightsAgency:'Direktorat Jenderal Kekayaan Intelektual (DJKI) · 2026', awardsEyebrow:'07 / PENGHARGAAN', awardsTitle:'Penghargaan dan pencapaian.',  communityEyebrow:'08 / PENGABDIAN MASYARAKAT', communityTitle:'Teknologi untuk masyarakat.',  communityRole:'Anggota Tim Pengabdian kepada Masyarakat', contactEyebrow:'09 / KONTAK', contactA:'Ada ide yang', contactB:'ingin dibahas?', contactText:'Aku terbuka untuk peluang pengembangan perangkat lunak dan kolaborasi dalam proyek digital yang bermanfaat. Mari terhubung.', contactLink:'Terhubung di LinkedIn', footerNote:'Dirancang dan dikembangkan dengan sepenuh hati.', backTop:'Kembali ke atas', imageClose:'Tutup pratinjau gambar', imageDescription:'Dokumentasi proyek atau kegiatan.', menuOpen:'Buka navigasi', menuClose:'Tutup navigasi', skip:'Langsung ke konten', photoAlt:'Foto Nadila Eriani Afsri', previewTitle:'DOKUMENTASI', imageUnavailable:'Gambar tidak tersedia.'
  }
};
const localize = (value, lang) => typeof value === 'string' ? value : value?.[lang] || '';
function Arrow({ diagonal = false, size = 17 }) {
  return <svg className="v4-arrow" aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">{diagonal ? <path d="M6 18 18 6M8 6h10v10"/> : <path d="M2 12h20m-6-5 6 5-6 5"/>}</svg>;
}
function InterfaceIcon({kind,size=20}) {
  return <svg className="v4-interface-icon" aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">{kind==='sun'?<><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M19 5l-1.5 1.5m-11 11L5 19"/></>:kind==='moon'?<path d="M20.8 14.1A9 9 0 0 1 9.9 3.2 9 9 0 1 0 20.8 14.1Z"/>:kind==='send'?<path d="m22 2-7 20-4-9-9-4 20-7ZM22 2 11 13"/>:<path d="M20.5 11.5a8.5 8.5 0 0 1-8.5 8.5 9 9 0 0 1-3.8-.9L3 21l1.8-5.1A8.5 8.5 0 1 1 20.5 11.5Z"/>}</svg>;
}
// Monochrome contact marks; no runtime icon library.
// GitHub and LinkedIn SVG paths: Font Awesome Free Brands (https://fontawesome.com/), icons licensed CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/).
function ContactMark({type}) {
  if (type === 'email') return <svg className="v2-contact-icon" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></svg>;
  if (type === 'github') return <svg className="v2-contact-icon" aria-hidden="true" focusable="false" viewBox="0 0 496 512" fill="currentColor"><path d="M165.9 397.4c0 2-2.3 3.6-5.2 3.6-3.3.3-5.6-1.3-5.6-3.6 0-2 2.3-3.6 5.2-3.6 3-.3 5.6 1.3 5.6 3.6zm-31.1-4.5c-.7 2 1.3 4.3 4.3 4.9 2.6 1 5.6 0 6.2-2s-1.3-4.3-4.3-5.2c-2.6-.7-5.5.3-6.2 2.3zm44.2-1.7c-2.9.7-4.9 2.6-4.6 4.9.3 2 2.9 3.3 5.9 2.6 2.9-.7 4.9-2.6 4.6-4.6-.3-1.9-3-3.2-5.9-2.9zM244.8 8C106.1 8 0 113.3 0 252c0 110.9 69.8 205.8 169.5 239.2 12.8 2.3 17.3-5.6 17.3-12.1 0-6.2-.3-40.4-.3-61.4 0 0-70 15-84.7-29.8 0 0-11.4-29.1-27.8-36.6 0 0-22.9-15.7 1.6-15.4 0 0 24.9 2 38.6 25.8 21.9 38.6 58.6 27.5 72.9 20.9 2.3-16 8.8-27.1 16-33.7-55.9-6.2-112.3-14.3-112.3-110.5 0-27.5 7.6-41.3 23.6-58.9-2.6-6.5-11.1-33.3 2.6-67.9 20.9-6.5 69 27 69 27 20-5.6 41.5-8.5 62.8-8.5s42.8 2.9 62.8 8.5c0 0 48.1-33.6 69-27 13.7 34.7 5.2 61.4 2.6 67.9 16 17.7 25.8 31.5 25.8 58.9 0 96.5-58.9 104.2-114.8 110.5 9.2 7.9 17 22.9 17 46.4 0 33.7-.3 75.4-.3 83.6 0 6.5 4.6 14.4 17.3 12.1C428.2 457.8 496 362.9 496 252 496 113.3 383.5 8 244.8 8zM97.2 352.9c-1.3 1-1 3.3.7 5.2 1.6 1.6 3.9 2.3 5.2 1 1.3-1 1-3.3-.7-5.2-1.6-1.6-3.9-2.3-5.2-1zm-10.8-8.1c-.7 1.3.3 2.9 2.3 3.9 1.6 1 3.6.7 4.3-.7.7-1.3-.3-2.9-2.3-3.9-2-.6-3.6-.3-4.3.7zm32.4 35.6c-1.6 1.3-1 4.3 1.3 6.2 2.3 2.3 5.2 2.6 6.5 1 1.3-1.3.7-4.3-1.3-6.2-2.2-2.3-5.2-2.6-6.5-1zm-11.4-14.7c-1.6 1-1.6 3.6 0 5.9 1.6 2.3 4.3 3.3 5.6 2.3 1.6-1.3 1.6-3.9 0-6.2-1.4-2.3-4-3.3-5.6-2z"/></svg>;
  if (type === 'linkedin') return <svg className="v2-contact-icon" aria-hidden="true" focusable="false" viewBox="0 0 448 512" fill="currentColor"><path d="M416 32H31.9C14.3 32 0 46.5 0 64.3v383.4C0 465.5 14.3 480 31.9 480H416c17.6 0 32-14.5 32-32.3V64.3c0-17.8-14.4-32.3-32-32.3zM135.4 416H69V202.2h66.5V416zm-33.2-243c-21.3 0-38.5-17.3-38.5-38.5S80.9 96 102.2 96c21.2 0 38.5 17.3 38.5 38.5 0 21.3-17.2 38.5-38.5 38.5zm282.1 243h-66.4V312c0-24.8-.5-56.7-34.5-56.7-34.6 0-39.9 27-39.9 54.9V416h-66.4V202.2h63.7v29.2h.9c8.9-16.8 30.6-34.5 62.9-34.5 67.2 0 79.7 44.3 79.7 101.9V416z"/></svg>;
  return null;
}
function SectionMark({children}) { return <div className="section-mark">{children}</div>; }
function External({ href, children, className='project-visit' }) {return href ? <a className={className} href={href} target="_blank" rel="noopener noreferrer">{children}<Arrow diagonal size={15}/></a> : null;}
function EvidenceImage({file,name,t,onPreview,staticImage=false}) {
  const [failed,setFailed] = useState(false);
  const image = `${IMAGE_ROOT}${file}`;
  if (!file || failed) return null;
  if(staticImage)return <div className="v2-evidence-image v31-static-photo"><img src={image} alt={name} loading="lazy" onError={()=>setFailed(true)}/></div>;
  return <button type="button" className="v2-evidence-image" aria-label={`${t.evidence}: ${name}`} onClick={()=>onPreview({name,image})}><img src={image} alt={name} loading="lazy" onError={()=>setFailed(true)}/></button>;
}
function DocumentPreviewCard({documentPreview,name,t,lang,onPreview}) {
  const [failed,setFailed]=useState(false);
  const images=documentPreview.pages.map(file=>`${DOCUMENT_PREVIEW_ROOT}${file}`);
  const label=localize(documentPreview.label,lang);
  const open=()=>onPreview({name,image:images[0],images,document:true,selectedPages:name==='HARMONITAS'});
  return <button type="button" className="project-image-action v2-document-preview" onClick={open} aria-label={`${label}: ${name}`}>
    <div className="v2-document-stage">
      {failed ? <span className="v2-document-fallback">{t.imageUnavailable}</span> : <img src={`${DOCUMENT_PREVIEW_ROOT}${documentPreview.thumbnail}`} alt={name} loading="lazy" decoding="async" onError={()=>setFailed(true)}/>}
    </div>
  </button>;
}
function EvidenceCard({item,t,lang,onPreview,rights=false,community=false}) {
  const name = localize(item.name,lang);
  return <article className="v2-evidence-card">
    {item.documentPreview ? <DocumentPreviewCard documentPreview={item.documentPreview} name={name} t={t} lang={lang} onPreview={onPreview}/> : <EvidenceImage file={item.image} name={name} t={t} onPreview={onPreview} staticImage={community}/>}
    <div className="v2-evidence-body"><div className="v2-card-meta">{rights?'2026':item.year} {rights?' / DJKI':''}</div><h3>{name}<span className="project-dot">.</span></h3>
      {rights ? <><p className="v2-subtitle">{item.subtitle}</p><p>{t.rightsRole}</p><p>{t.rightsAgency}</p><p className="v2-registration">{t.registration}: <strong>{item.number}</strong></p></> : <><p className="v2-subtitle">{item.issuer}</p>{community && <p className="v2-role">{t.communityRole}</p>}<p>{localize(item.description,lang)}</p></>}
      {(item.article || item.video || item.website) && <div className="v2-evidence-links"><External href={item.website}>{t.website}</External><External href={item.article}>{t.article}</External><External href={item.video}>{t.video}</External></div>}
    </div>
  </article>;
}
function EvidenceSection({id,mark,title,items,t,lang,onPreview,rights=false,community=false}) {
  return <section id={id} className={`v2-section ${id==='awards'?'v2-section-tinted':''}`} aria-labelledby={`${id}-title`}><AmbientDots/><div className="shell"><div className="section-heading work-heading"><div><SectionMark>{mark}</SectionMark><SectionTitle id={`${id}-title`} text={title}/></div></div><div className="v2-evidence-grid">{items.map(item=><EvidenceCard key={item.id} item={item} t={t} lang={lang} onPreview={onPreview} rights={rights} community={community}/>)}</div></div></section>;
}
function ProjectCaseStudy({project,t,lang}) {
  const detail=PROJECT_CASES[project.id];
  const labels=CASE_LABELS[lang];
  if(!detail)return null;
  return <div className="v2-case-content">
    <section className="v2-case-section" aria-labelledby="case-overview">
      <h3 id="case-overview">{labels.overview}</h3>
      <p>{localize(project.description,lang)}</p>
    </section>
    <div className="v2-case-grid">
      <section className="v2-case-section" aria-labelledby="case-contribution">
        <h3 id="case-contribution">{labels.contribution}</h3>
        <p>{localize(detail.contribution,lang)}</p>
      </section>
      <section className="v2-case-section" aria-labelledby="case-features">
        <h3 id="case-features">{labels.features}</h3>
        <ul className="v2-case-features">{detail.features[lang].map(feature=><li key={feature}>{feature}</li>)}</ul>
      </section>
    </div>
    <section className="v2-case-section" aria-labelledby="case-approach">
      <h3 id="case-approach">{labels.approach}</h3>
      <p>{localize(detail.approach,lang)}</p>
    </section>
    {project.stack.length>0 && <section className="v2-case-section" aria-labelledby="case-technologies">
      <h3 id="case-technologies">{labels.technologies}</h3>
      <div className="project-stack v2-case-stack">{project.stack.map(item=><span className="v2-tech-chip" key={item}><TechnologyMark name={item}/>{item}</span>)}</div>
    </section>}
    {(project.live || project.article || project.repositories?.length>0) && <section className="v2-case-section" aria-labelledby="case-links">
      <h3 id="case-links">{labels.links}</h3>
      <div className="v2-case-links">
        <External href={project.live}>{t.website}</External>
        <External href={project.article}>{t.article}</External>
        {project.repositories?.map(repo=><External key={repo.url} href={repo.url}>{localize(repo.label,lang)}</External>)}
      </div>
    </section>}
  </div>;
}
function ImagePreview({preview,t,lang,onClose}) {
  const isProject=Boolean(preview.project);
  const isDocument=Boolean(preview.document);
  const closeRef=useRef(null);
  const dialogRef=useRef(null);
  const touchStartRef=useRef(null);
  const documentScrollRef=useRef(null);
  const images=preview.images?.length ? preview.images : [preview.image];
  const count=images.length;
  const isProjectGallery=isProject && count>1;
  const [galleryLoadState,setGalleryLoadState]=useState({});
  const [index,setIndex]=useState(0);
  const [failedImage,setFailedImage]=useState(null);
  const [documentFit,setDocumentFit]=useState(true);
  const [autoPaused,setAutoPaused]=useState(false);
  const [reducedMotion,setReducedMotion]=useState(()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [pageVisible,setPageVisible]=useState(()=>!document.hidden);
  const canAutoPlay=isProjectGallery && !reducedMotion;
  const currentReady=Boolean(galleryLoadState[images[index]]);
  const nextReady=Boolean(galleryLoadState[images[(index+1)%count]]);
  const autoPlaying=canAutoPlay && !autoPaused && pageVisible;
  useEffect(()=>{
    const media=window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotion=()=>setReducedMotion(media.matches);
    const updateVisibility=()=>setPageVisible(!document.hidden);
    media.addEventListener('change',updateMotion);
    document.addEventListener('visibilitychange',updateVisibility);
    return ()=>{media.removeEventListener('change',updateMotion);document.removeEventListener('visibilitychange',updateVisibility);};
  },[]);
  useEffect(()=>{
    if(!autoPlaying || !currentReady || !nextReady)return;
    const timer=window.setTimeout(()=>setIndex(current=>(current+1)%count),1500);
    return ()=>window.clearTimeout(timer);
  },[autoPlaying,count,index,currentReady,nextReady]);
  const image=images[index];
  useEffect(()=>{if(isDocument && documentScrollRef.current)documentScrollRef.current.scrollTo({top:0,left:0,behavior:'instant'});},[index,isDocument,documentFit]);
  const move=useCallback(delta=>{
    setAutoPaused(true);
    setIndex(current=>(current+delta+count)%count);
  },[count]);
  const selectSlide=next=>{
    setAutoPaused(true);
    setIndex(next);
  };
  const startSwipe=event=>{
    setAutoPaused(true);
    const touch=event.touches[0];
    touchStartRef.current=count>1 && event.touches.length===1 ? {id:touch.identifier,x:touch.clientX,y:touch.clientY} : null;
  };
  const trackSwipe=event=>{
    const start=touchStartRef.current;
    if(!start)return;
    const touch=event.touches[0];
    if(event.touches.length!==1 || touch.identifier!==start.id || (Math.abs(touch.clientY-start.y)>12 && Math.abs(touch.clientY-start.y)>Math.abs(touch.clientX-start.x)))touchStartRef.current=null;
  };
  const endSwipe=event=>{
    const start=touchStartRef.current;
    touchStartRef.current=null;
    if(!start || count<2 || event.touches.length!==0)return;
    const end=Array.from(event.changedTouches).find(touch=>touch.identifier===start.id);
    const direction=swipeDirection(start,end);
    if(direction)move(direction);
  };
  useEffect(()=>{
    const previousFocus=document.activeElement;
    const oldOverflow=document.body.style.overflow;
    document.body.style.overflow='hidden'; closeRef.current?.focus({preventScroll:true});
    const onKeyDown=event=>{
      if(event.key==='Escape'){event.preventDefault();onClose();}
      if(count>1 && (event.key==='ArrowLeft'||event.key==='ArrowRight')){event.preventDefault();move(event.key==='ArrowLeft'?-1:1);}
      if(event.key==='Tab'){
        const nodes=Array.from(dialogRef.current?.querySelectorAll('button:not([disabled]), a[href], [tabindex="0"]') || []);
        if(!nodes.length)return;
        event.preventDefault();
        const current=nodes.indexOf(document.activeElement);
        const next=current<0?(event.shiftKey?nodes.length-1:0):(current+(event.shiftKey?-1:1)+nodes.length)%nodes.length;
        nodes[next]?.focus();
      }
    };
    window.addEventListener('keydown',onKeyDown);
    return ()=>{document.body.style.overflow=oldOverflow;window.removeEventListener('keydown',onKeyDown);previousFocus?.focus({preventScroll:true});};
  },[onClose,count,move]);
  const content=<>

      {isDocument && <div className="v2-document-toolbar" role="group" aria-label={t.documentPages}><button type="button" aria-pressed={documentFit} onClick={()=>setDocumentFit(true)}>{t.documentFit}</button><button type="button" aria-pressed={!documentFit} onClick={()=>setDocumentFit(false)}>{t.documentRead}</button></div>}
      <div className={isProject&&count>1?"v2-gallery-frame":"v2-gallery-frame--plain"}>
      <div ref={isDocument?documentScrollRef:undefined} className={`image-dialog-image${count>1?" v2-swipe-area":""}${isProject&&count>1?" v2-auto-gallery":""}${isDocument&&!documentFit?" v2-document-reading":""}`} onTouchStart={startSwipe} onTouchMove={trackSwipe} onTouchEnd={endSwipe} onTouchCancel={()=>{touchStartRef.current=null;}} onClick={()=>setAutoPaused(true)}>{isProjectGallery ? images.map((file,i)=><div key={file} className={`v2-gallery-slide${i===index?' is-active':''}`} aria-hidden={i!==index}>
        {galleryLoadState[file]==='error' ? <p>{t.imageUnavailable}</p> : <img src={file} alt={`${preview.name} — ${t.imageCount} ${i+1}`} loading="eager" decoding="async" onLoad={()=>setGalleryLoadState(current=>current[file]==='ready'?current:{...current,[file]:'ready'})} onError={()=>setGalleryLoadState(current=>({...current,[file]:'error'}))}/>}
      </div>) : failedImage===image?<p>{t.imageUnavailable}</p>:<img key={image} src={image} alt={`${preview.name} — ${isDocument?t.documentPage:t.imageCount} ${index+1}`} onError={()=>setFailedImage(image)}/>}</div>
      {count>1 && <div className="v2-gallery-dots" role="group" aria-label={isDocument?t.documentPage:t.imageCount}>
        {images.map((file,i)=><button key={file} type="button" className="v2-gallery-dot" aria-current={i===index?'true':undefined} aria-label={`${isDocument?t.documentPage:t.imageCount} ${i+1} / ${count}${canAutoPlay ? (lang==='id'?' — pilih dan jeda putar otomatis':' — select and pause autoplay') : ''}`} title={`${isDocument?t.documentPage:t.imageCount} ${i+1} / ${count}`} onFocus={()=>setAutoPaused(true)} onClick={()=>selectSlide(i)}><span aria-hidden="true"/></button>)}
        <span className="v2-gallery-status" aria-live={autoPlaying?'off':'polite'}>{isDocument?t.documentPage:t.imageCount} {index+1} / {count}</span>
      </div>}
      </div>
      {isProjectGallery && <div className="v34-gallery-actions" role="group" aria-label={lang==='id'?'Kontrol galeri':'Gallery controls'}>
        <button type="button" onClick={()=>move(-1)}>{lang==='id'?'Sebelumnya':'Previous'}</button>
        {canAutoPlay&&<button type="button" aria-pressed={!autoPaused} onClick={()=>setAutoPaused(p=>!p)}>{autoPaused?(lang==='id'?'Putar otomatis':'Play slideshow'):(lang==='id'?'Jeda':'Pause slideshow')}</button>}
        <button type="button" onClick={()=>move(1)}>{lang==='id'?'Berikutnya':'Next'}</button>
      </div>}
      {count>1 && !isProject && <p className="v2-swipe-hint">{isDocument?t.documentSwipe:t.swipeHint}</p>}
      <div className="image-dialog-bottom"><p id="preview-desc">{isDocument?(preview.selectedPages?t.documentSelected:t.documentDescription):t.imageDescription}</p>{!isProject && preview.href && <a href={preview.href} target="_blank" rel="noopener noreferrer">{t.website}<Arrow diagonal size={15}/></a>}</div>
      {isProject && <ProjectCaseStudy project={preview.project} t={t} lang={lang}/>}
    </>;
  return <div className={`image-overlay${isProject?' v34-project-overlay':''}`} role="presentation" onMouseDown={e=>{if(e.target===e.currentTarget)onClose();}}>
    <div ref={dialogRef} onWheel={()=>setAutoPaused(true)} className={`image-dialog${isProject ? " v2-case-dialog v34-project-dialog" : ""}${isDocument ? " v2-document-dialog" : ""}`} role="dialog" aria-modal="true" aria-labelledby="preview-title" aria-describedby="preview-desc">
      <div className="image-dialog-header"><div><span className="tiny-label">{isProject?CASE_LABELS[lang].title:isDocument?t.documentTitle:t.previewTitle}</span><h2 id="preview-title">{preview.name}</h2>{isProject && <p className="v2-case-meta">{localize(preview.project.role,lang)} · {preview.project.year}</p>}</div>{isProject?<button ref={closeRef} type="button" className="v34-project-back" onClick={onClose}>{lang==='id'?'Kembali ke proyek':'Back to projects'}</button>:<button ref={closeRef} type="button" className="close-btn" onClick={onClose} aria-label={isDocument?t.documentClose:t.imageClose}>×</button>}</div>
      {isProject?<div className="v34-project-body" tabIndex={0} aria-label={lang==='id'?'Isi studi kasus proyek':'Project case study content'}>{content}</div>:content}
    </div>
  </div>;
}
// Revision 24: natural page flow, with progressive motion enhancements.
function usePortfolioScrollEffects(lang, stackFilter) {
  useLayoutEffect(()=>{
    const media=window.matchMedia('(prefers-reduced-motion: reduce)');
    const selectors=['.v31-work-reveal','.v5-category-nav','.v6-service-card','.v6-workspace-group','.about-text','.v40-capabilities','.stack-row','.v2-evidence-card','.contact-layout > div','.v4-education-card'];
    const nodes=Array.from(document.querySelectorAll(selectors.join(',')));
    const states=new Map(nodes.map(node=>[node,'new']));
    let frame=0;
    const clear=()=>nodes.forEach(node=>node.classList.remove('v31-reveal-pending','v31-reveal-active'));
    const update=()=>{
      frame=0;
      if(media.matches){clear();states.forEach((_,node)=>states.set(node,'new'));return;}
      // The opening sequence may temporarily hide the main page. Do not consume
      // its reveal animations until the hero has completed or been skipped.
      const intro=document.documentElement.dataset.v4Intro;
      if(intro&&intro!=='done')return;
      const vh=window.innerHeight;
      const header=document.querySelector('.site-header');
      const top=Math.max(0,Math.min(vh*.25,header?.getBoundingClientRect().bottom||0));
      const changes=[];
      nodes.forEach(node=>{
        const r=node.getBoundingClientRect(),state=states.get(node);
        if(r.height<=0)return;
        const outside=r.bottom<-28||r.top>vh+28;
        const visible=Math.max(0,Math.min(r.bottom,vh)-Math.max(r.top,top));
        const ready=visible>=Math.min(r.height*.35,(vh-top)*.22) && r.top<vh*.80;
        if(node.contains(document.activeElement)){if(state!=='shown')changes.push([node,'shown',false]);return;}
        if(outside){if(state!=='pending')changes.push([node,'pending',false]);}
        else if(ready&&state!=='shown')changes.push([node,'shown',true]);
      });
      changes.forEach(([node,state,animate])=>{
        states.set(node,state);
        node.classList.toggle('v31-reveal-pending',state==='pending');
        node.classList.toggle('v31-reveal-active',state==='shown'&&animate);
      });
    };
    const queue=()=>{if(!frame)frame=requestAnimationFrame(update);};
    const introObserver=new MutationObserver(queue);
    introObserver.observe(document.documentElement,{attributes:true,attributeFilter:['data-v4-intro']});
    const resizeObserver=typeof ResizeObserver==='undefined'?null:new ResizeObserver(queue);
    const main=document.querySelector('main');if(main)resizeObserver?.observe(main);
    window.addEventListener('scroll',queue,{passive:true});window.addEventListener('resize',queue);document.addEventListener('focusin',queue);media.addEventListener('change',queue);queue();
    return ()=>{cancelAnimationFrame(frame);introObserver.disconnect();resizeObserver?.disconnect();window.removeEventListener('scroll',queue);window.removeEventListener('resize',queue);document.removeEventListener('focusin',queue);media.removeEventListener('change',queue);clear();};
  },[lang,stackFilter]);
}
function useMotionPreference(){
  const [reduced,setReduced]=useState(()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  useEffect(()=>{const media=window.matchMedia('(prefers-reduced-motion: reduce)');const update=()=>setReduced(media.matches);media.addEventListener('change',update);return ()=>media.removeEventListener('change',update);},[]);
  return reduced;
}
// Revisi 25: single cinematic entrance. Text measurements prevent layout shifts.
function readTheme(){
  try {const saved=localStorage.getItem('nadila-portfolio-theme');if(saved==='dark'||saved==='light')return saved;}catch{}
  return window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';
}
function useHeroEntrance(t,lang){
  const reduced=useMotionPreference();
  const [stage,setStage]=useState(()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches||Boolean(window.location.hash&&window.location.hash!=='#top')?'done':'blank');
  const [counts,setCounts]=useState([0,0,0,0,0]);
  const finished=useRef(stage==='done');
  const finish=useCallback(()=>{if(finished.current)return;finished.current=true;setStage('done');},[]);
  const initialLang=useRef(lang);
  useLayoutEffect(()=>{
    if(finished.current)return;
    const previous=window.history.scrollRestoration;
    window.history.scrollRestoration='manual';
    window.scrollTo({top:0,left:0,behavior:'instant'});
    return ()=>{window.history.scrollRestoration=previous;};
  },[]);
  useLayoutEffect(()=>{document.documentElement.dataset.v4Intro=stage;return ()=>{delete document.documentElement.dataset.v4Intro;};},[stage]);
  useEffect(()=>{
    if(finished.current||reduced||lang!==initialLang.current){finish();return;}
    const values=[t.location,t.greeting,t.heroAccent,t.heroText,'Nadila Eriani Afsri'];
    const speeds=[21,48,82,36,22];
    let timer=0,cancelled=false;
    const schedule=(fn,ms)=>{timer=window.setTimeout(()=>{if(!cancelled&&!finished.current)fn();},ms);};
    const type=(field,n)=>{
      if(field===values.length){finish();return;}
      setCounts(previous=>previous.map((count,i)=>i===field?n:count));
      if(n<values[field].length)schedule(()=>type(field,n+1),speeds[field]);
      else schedule(()=>type(field+1,0),100);
    };
    setCounts([0,0,0,0,0]);setStage('blank');
    schedule(()=>{setStage('photo');schedule(()=>{setStage('text');type(0,0);},1900);},650);
    return ()=>{cancelled=true;window.clearTimeout(timer);};
  },[lang,reduced,t,finish]);
  useEffect(()=>{
    if(stage==='done')return;
    const skip=()=>finish();
    const key=e=>{if(['Tab','Escape','PageDown','ArrowDown','End',' '].includes(e.key))skip();};
    const navigate=e=>{if(e.target.closest?.('a[href^="#"]'))skip();};
    window.addEventListener('wheel',skip,{passive:true});window.addEventListener('touchmove',skip,{passive:true});window.addEventListener('keydown',key);document.addEventListener('click',navigate);
    return ()=>{document.removeEventListener('click',navigate);window.removeEventListener('wheel',skip);window.removeEventListener('touchmove',skip);window.removeEventListener('keydown',key);};
  },[stage,finish]);
  // The effect above is cancelled on unmount/language changes; a completed intro never replays.
  return {stage,counts,finish};
}
// Section headings replay when they leave and re-enter the usable viewport.
// The full text stays in the layout; only the visibility of the untyped suffix changes.
function observeSectionTitle(node,total,writeCount){
  const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
  const headingGroup=node.closest('.work-heading,.v6-services-heading,.about-heading,.stack-heading,.v4-education-heading,.v7-journey-heading,.contact-layout > div');
  let phase='initial',timer=0,frame=0,disposed=false;
  const stop=()=>{window.clearTimeout(timer);timer=0;};
  const reset=()=>{
    if(phase==='waiting')return;
    stop();phase='waiting';writeCount(0);
  };
  const start=()=>{
    phase='typing';let n=0;writeCount(0);
    const type=()=>{
      if(disposed||phase!=='typing')return;
      n=Math.min(n+1,total);writeCount(n);
      if(n<total)timer=window.setTimeout(type,60);
      else{timer=0;phase='finished';}
    };
    timer=window.setTimeout(type,240);
  };
  const update=()=>{
    frame=0;if(disposed)return;
    if(motion.matches){
      if(phase!=='static'){stop();phase='static';writeCount(total);}
      return;
    }
    if(phase==='initial'||phase==='static')reset();
    const intro=document.documentElement.dataset.v4Intro;
    if(intro&&intro!=='done'){reset();return;}
    const rect=node.getBoundingClientRect();
    const vh=window.innerHeight;
    const header=document.querySelector('.site-header');
    const top=Math.max(0,Math.min(vh*.25,header?.getBoundingClientRect().bottom||0));
    const visible=Math.max(0,Math.min(rect.bottom,vh)-Math.max(rect.top,top));
    // Rearm only when no part is visible, including behind the fixed header.
    if(rect.height<=0||visible<=0){reset();return;}
    const ready=visible>=Math.min(rect.height*.70,(vh-top)*.35)&&rect.top<vh*.85;
    // The existing section fade may still be pending. Do not spend the typing
    // animation on a hidden heading; the class observer retries on reveal.
    if(phase==='waiting'&&ready&&!node.closest('.v31-reveal-pending'))start();
  };
  const queue=()=>{if(!disposed&&!frame)frame=window.requestAnimationFrame(update);};
  const intersection=typeof IntersectionObserver==='undefined'?null:new IntersectionObserver(queue,{threshold:[0,.35,1]});
  intersection?.observe(node);
  const mutations=new MutationObserver(queue);
  mutations.observe(document.documentElement,{attributes:true,attributeFilter:['data-v4-intro']});
  if(headingGroup)mutations.observe(headingGroup,{attributes:true,attributeFilter:['class']});
  const resize=typeof ResizeObserver==='undefined'?null:new ResizeObserver(queue);
  resize?.observe(node);
  window.addEventListener('scroll',queue,{passive:true});
  window.addEventListener('resize',queue);
  motion.addEventListener('change',queue);
  update();
  return ()=>{
    disposed=true;stop();window.cancelAnimationFrame(frame);
    intersection?.disconnect();mutations.disconnect();resize?.disconnect();
    window.removeEventListener('scroll',queue);window.removeEventListener('resize',queue);
    motion.removeEventListener('change',queue);
  };
}
function SectionTitle({id,text,accent='',lineBreak=false}){
  const root=useRef(null);
  const total=text.length+accent.length;
  const [count,setCount]=useState(total);
  useLayoutEffect(()=>{
    if(!root.current)return;
    return observeSectionTitle(root.current,total,setCount);
  },[text,accent,total]);
  const part=(value,offset)=>{
    const n=Math.max(0,Math.min(value.length,count-offset));
    let offsetInPart=0;
    return value.split(/(\s+)/).map((word,i)=>{
      const start=offsetInPart;offsetInPart+=word.length;
      if(/^\s+$/.test(word))return word;
      return <span className="v34-title-word" key={i}>{Array.from(word).map((char,j)=><span key={j} className={start+j>=n?'v32-title-untyped':undefined}>{char}</span>)}</span>;
    });
  };
  return <h2 ref={root} className="v32-section-title" id={id} aria-label={text+(lineBreak?' ':'')+accent}><span aria-hidden="true">{part(text,0)}{lineBreak&&<br/>}{accent&&<em>{part(accent,text.length)}</em>}</span></h2>;
}
function TypedText({text,count,done}){
  return <span className="v4-typed"><span className="v3-sr-only">{text}</span><span className="v4-typed-measure" aria-hidden="true">{text}</span><span className="v4-typed-visible" aria-hidden="true">{done?text:text.slice(0,count)}</span></span>;
}
const HERO_ROLES=['Full-Stack Developer','Frontend Developer','Backend Developer','Data Analyst'];
function HeroProfession({lang,count,done}){
  const reduced=useMotionPreference();
  const [index,setIndex]=useState(0);
  const [roleCount,setRoleCount]=useState(HERO_ROLES[0].length);
  const [paused,setPaused]=useState(false);
  const [hovered,setHovered]=useState(false);
  const [focused,setFocused]=useState(false);
  const prefix=lang==='id'?'Sebagai ':'As a ';
  const suffix=lang==='id'?', saya berkarya.':', I build.';
  const first=HERO_ROLES[0];
  const visible=(text,offset)=>done?text:text.slice(0,Math.max(0,count-offset));
  useEffect(()=>{
    if(!done||reduced||paused||hovered||focused)return;
    const fullLength=HERO_ROLES[index].length;
    const timer=window.setTimeout(()=>{
      if(roleCount<fullLength)setRoleCount(n=>n+1);
      else{setIndex(i=>(i+1)%HERO_ROLES.length);setRoleCount(0);}
    },roleCount<fullLength?100:2400);
    return ()=>window.clearTimeout(timer);
  },[done,reduced,paused,hovered,focused,index,roleCount]);
  const role=reduced?first:HERO_ROLES[index];
  return <div className="v6-profession" onMouseEnter={()=>setHovered(true)} onMouseLeave={()=>setHovered(false)}>
    <span className="v3-sr-only">{prefix}{HERO_ROLES.join(', ')}{suffix}</span>
    <button type="button" className={`v6-profession-line${done?' is-ready':''}`} disabled={!done||reduced} aria-label={lang==='id'?(paused?'Lanjutkan pergantian profesi':'Jeda pergantian profesi'):(paused?'Resume rotating roles':'Pause rotating roles')} aria-pressed={paused} onFocus={()=>setFocused(true)} onBlur={()=>setFocused(false)} onClick={()=>setPaused(p=>!p)}>
      <span className="v6-profession-prefix" aria-hidden="true"><span className="v6-inline-measure">{prefix}</span><span>{visible(prefix,0)}</span></span>
      <span className="v6-profession-slot" aria-hidden="true"><span className="v6-inline-measure">{done?role:first}</span><strong>{done?(reduced?role:role.slice(0,roleCount)):visible(first,prefix.length)}</strong></span>
      <span className="v6-profession-suffix" aria-hidden="true"><span className="v6-inline-measure">{suffix}</span><span>{visible(suffix,prefix.length+first.length)}</span></span>
    </button>
  </div>;
}
const HERO_CONTACTS=[['whatsapp','WhatsApp',WHATSAPP_URL],['linkedin','LinkedIn',LINKEDIN],['instagram','Instagram',INSTAGRAM_URL],['gmail','Gmail',`mailto:${EMAIL}`],['github','GitHub',GITHUB]];
function GmailMark(){return <svg className="v2-tech-mark v6-gmail-mark" viewBox="0 0 24 24" aria-hidden="true" fill="none" strokeWidth="3.2" strokeLinejoin="round"><path className="v6-gmail-blue" d="M3 19V8"/><path className="v6-gmail-green" d="M21 19V8"/><path className="v6-gmail-red" d="M3 5l9 7 9-7"/><path className="v6-gmail-yellow" d="M21 5v5"/></svg>;}
function HeroContacts({lang}){
  return <div className="v6-hero-socials" aria-label={lang==='id'?'Kontak dan media sosial':'Contact and social profiles'}>{HERO_CONTACTS.filter(([, ,url])=>url).map(([id,label,url])=><a className={`v6-social v6-social--${id}`} key={id} href={url} aria-label={label} title={label} {...(id==='gmail'?{}:{target:'_blank',rel:'noopener noreferrer'})}>{id==='linkedin'?<ContactMark type="linkedin"/>:id==='gmail'?<GmailMark/>:<TechnologyMark name={label}/>}</a>)}</div>;
}
function Hero({t,lang,onContact,cvAvailable,cvUrl}){
  const intro=useHeroEntrance(t,lang);
  const done=intro.stage==='done';
  return <section className="hero shell v4-hero" aria-labelledby="hero-heading"><AmbientDots/><div className="hero-copy"><p className="hero-location"><span className="v4-location-line" aria-hidden="true"/><TypedText text={t.location} count={intro.counts[0]} done={done}/></p><h1 id="hero-heading"><TypedText text={t.greeting} count={intro.counts[1]} done={done}/></h1><HeroProfession lang={lang} count={intro.counts[2]} done={done}/><p className="hero-description"><TypedText text={t.heroText} count={intro.counts[3]} done={done}/></p><div className={`hero-actions${done?' is-ready':''}`} inert={!done}><button type="button" className="primary-action" onClick={onContact}>{lang==='id'?'Hubungi saya':'Hire me'}<Arrow size={23}/></button>{cvAvailable?<a className="v6-cv-action" href={cvUrl} download>{t.cv}<DownloadMark/></a>:<a className="v6-cv-action" href="#work">{t.explore}<Arrow size={20}/></a>}<HeroContacts lang={lang}/></div></div><div className="hero-photo-column"><div className="v46-portrait-stage"><svg className="v46-portrait-arches" viewBox="0 0 400 430" aria-hidden="true" focusable="false"><path className="v46-arch-back" d="M80 420V168a156 156 0 0 1 312 0v252Z"/><path className="v46-arch-front" d="M10 404V214a160 160 0 0 1 320 0v190Z"/><defs><path id="v46-portrait-curve" d="M141.25 73.25 A134 134 0 0 1 365.43 133.32"/></defs><text className="v46-arch-caption"><textPath href="#v46-portrait-curve" startOffset="50%" textAnchor="middle">Full-Stack Developer</textPath></text></svg><div className="hero-photo-frame"><img src={`${IMAGE_ROOT}profile.png`} alt={t.photoAlt} fetchPriority="high"/></div></div><div className="hero-photo-credit"><strong><TypedText text="Nadila Eriani Afsri" count={intro.counts[4]} done={done}/></strong></div></div></section>;
}
function DownloadMark(){return <svg width="19" height="19" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/></svg>;}
const SERVICES=[
 ['Web Development','Pengembangan Web','Web Development','Responsive, functional web applications and user interfaces.','Aplikasi web dan antarmuka yang responsif serta fungsional.'],
 ['Backend & API Development','Pengembangan Backend & API','Backend Development','Backend services, REST APIs, authentication and integrations.','Layanan backend, REST API, autentikasi, dan integrasi sistem.'],
 ['Data Analytics','Analisis Data','Data Visualization','Data exploration, forecasting and visualization.','Eksplorasi data, peramalan, dan visualisasi.'],
 ['AI & Machine Learning','AI & Machine Learning','Machine Learning','Application integration with machine learning and NLP.','Integrasi aplikasi dengan machine learning dan NLP.'],
 ['Database Management','Pengelolaan Basis Data','SQL','Database design and management for application needs.','Perancangan dan pengelolaan basis data untuk kebutuhan aplikasi.'],
 ['Deployment & Maintenance','Deployment & Pemeliharaan','Docker','Application deployment and troubleshooting in Linux environments.','Deployment aplikasi dan troubleshooting pada lingkungan Linux.']
];
// Connected capabilities: a compact, bilingual map of the existing project skills.
const CAPABILITIES=[
  {id:'frontend',icon:'Web Development',en:['Frontend Experience','Responsive, user-centered interfaces.','React and Next.js interfaces for web applications.'],idText:['Antarmuka Frontend','Antarmuka responsif dan berorientasi pengguna.','Antarmuka React dan Next.js untuk aplikasi web.']},
  {id:'backend',icon:'Backend Development',en:['Backend Logic','REST APIs and application logic.','Backend services, authentication and API integration.'],idText:['Logika Backend','REST API dan logika aplikasi.','Layanan backend, autentikasi, dan integrasi API.']},
  {id:'database',icon:'SQL',en:['Database Design','Structured data and database management.','Database design and data management for applications.'],idText:['Desain Basis Data','Data terstruktur dan pengelolaan basis data.','Perancangan basis data untuk kebutuhan aplikasi.']},
  {id:'deployment',icon:'Docker',en:['Deployment','Application deployment and maintenance.','Docker Compose and Linux VPS deployment.'],idText:['Deployment','Deployment dan pemeliharaan aplikasi.','Deployment dengan Docker Compose dan VPS Linux.']},
  {id:'data',icon:'Data Visualization',en:['AI & Data Support','Data analysis and applied machine learning.','Forecasting, data visualization and NLP projects.'],idText:['AI & Analisis Data','Analisis data dan penerapan machine learning.','Proyek peramalan, visualisasi data, dan NLP.']}
];
function ConnectedCapabilities({lang}){
  const diagramRef=useRef(null);
  const [selected,setSelected]=useState(null);
  const [geometry,setGeometry]=useState({width:1,height:1,paths:[]});
  const id=lang==='id';
  const copy=item=>id?item.idText:item.en;
  const active=CAPABILITIES.find(item=>item.id===selected);
  useLayoutEffect(()=>{
    const diagram=diagramRef.current;if(!diagram)return;
    let frame=0;
    const measure=()=>{
      frame=0;
      const core=diagram.querySelector('.v40-cap-core');
      const width=diagram.clientWidth,height=diagram.clientHeight;
      if(!core||!width||!height)return;
      // offset geometry ignores hover transforms so lines do not jump.
      const rect=el=>({x:el.offsetLeft,y:el.offsetTop,w:el.offsetWidth,h:el.offsetHeight});
      const c=rect(core),cx=c.x+c.w/2,cy=c.y+c.h/2;
      const compact=core.offsetWidth>width*.7;
      const paths=CAPABILITIES.map(item=>{
        const node=diagram.querySelector(`[data-capability="${item.id}"]`);if(!node)return null;
        const r=rect(node),nx=r.x+r.w/2,ny=r.y+r.h/2;
        let x1,y1,x2,y2,d;
        if(compact){
          x1=cx;y1=c.y+c.h;
          if(Math.abs(nx-cx)<r.w*.2){x2=nx;y2=r.y;d=`M${x1} ${y1} V${y2}`;}
          else{x2=nx<cx?r.x+r.w:r.x;y2=ny;d=`M${x1} ${y1} V${y2} H${x2}`;}
        }else if(item.id==='frontend'||item.id==='backend'){
          const left=item.id==='frontend';
          x1=c.x+c.w*(left ? .28 : .72);y1=c.y;x2=left?r.x+r.w:r.x;y2=ny;
          d=`M${x1} ${y1} C${x1} ${y2},${x1} ${y2},${x2} ${y2}`;
        }else if(item.id==='data'){
          x1=cx;y1=c.y+c.h;x2=nx;y2=r.y;d=`M${x1} ${y1} L${x2} ${y2}`;
        }else{
          const left=item.id==='database';x1=left?c.x:c.x+c.w;y1=cy;x2=left?r.x+r.w:r.x;y2=ny;
          d=`M${x1} ${y1} C${(x1+x2)/2} ${y1},${(x1+x2)/2} ${y2},${x2} ${y2}`;
        }
        return {id:item.id,d,x:x2,y:y2};
      }).filter(Boolean);
      setGeometry(old=>old.width===width&&old.height===height&&JSON.stringify(old.paths)===JSON.stringify(paths)?old:{width,height,paths});
    };
    const schedule=()=>{if(!frame)frame=requestAnimationFrame(measure);};
    const observer=typeof ResizeObserver==='undefined'?null:new ResizeObserver(schedule);
    observer?.observe(diagram);Array.from(diagram.children).filter(el=>el.matches('.v40-cap-node,.v40-cap-core')).forEach(el=>observer?.observe(el));
    window.addEventListener('resize',schedule);measure();
    return ()=>{cancelAnimationFrame(frame);observer?.disconnect();window.removeEventListener('resize',schedule);};
  },[lang]);
  return <div className="v40-capabilities" role="group" aria-label={id?'Keterkaitan bidang keahlian':'Connected capabilities'}>
    <div ref={diagramRef} className={`v40-cap-diagram${selected?' has-selection':''}`}>
      <svg className="v40-cap-connectors" viewBox={`0 0 ${geometry.width} ${geometry.height}`} preserveAspectRatio="none" aria-hidden="true" focusable="false">
        {geometry.paths.map((path,i)=><g key={path.id} className={`v40-cap-link v40-link-${path.id}${selected===path.id?' is-selected':''}`} style={{'--v40-delay':`${-i*1.65}s`}}>
          <path className="v40-cap-line" d={path.d}/><path className="v40-cap-pulse" pathLength="100" d={path.d}/><circle className="v40-cap-joint" cx={path.x} cy={path.y} r="2.4"/>
        </g>)}
      </svg>
      <article className="v40-cap-core"><TechnologyMark name="Full-Stack Development"/><h3>{id?'Pengembangan Produk Digital':'Digital Product Development'}</h3><p aria-live="polite">{active?copy(active)[2]:id?'Pengembangan solusi digital dari antarmuka hingga deployment.':'End-to-end digital solutions, from interfaces to deployment.'}</p></article>
      {CAPABILITIES.map((item,i)=><button key={item.id} type="button" data-capability={item.id} aria-pressed={selected===item.id} className={`v40-cap-node${selected===item.id?' is-selected':''}`} onClick={()=>setSelected(value=>value===item.id?null:item.id)} style={{'--v40-enter-delay':`${i*75}ms`}}><span className="v40-cap-node-head"><TechnologyMark name={item.icon}/><span className="v40-cap-title">{copy(item)[0]}</span></span><span className="v40-cap-desc">{copy(item)[1]}</span></button>)}
    </div>
  </div>;
}

function WhatIDo({lang}){return <section id="services" className="v6-services shell section-padding" aria-labelledby="services-title"><AmbientDots/><div className="v6-services-heading"><SectionTitle id="services-title" text={lang==='id'?'Bidang keahlian':'What I do'}/></div><div className="v6-service-grid">{SERVICES.map(([en,id,icon,desc,descId],i)=><article className="v6-service-card" key={en}><div className="v6-service-top"><TechnologyMark name={icon}/><span>{String(i+1).padStart(2,'0')}</span></div><h3>{lang==='id'?id:en}</h3><p>{lang==='id'?descId:desc}</p></article>)}</div></section>;}
const WORKSPACE=[['Development','Pengembangan',['Visual Studio Code','Google Chrome']],['Platforms','Platform',['GitHub','Netlify']],['Design & Prototyping','Desain & Prototipe',['Figma','Canva']],['AI & Productivity','AI & Produktivitas',['ChatGPT','Codex','Gemini','Claude','Figma Make']]];
function ToolTile({name}){return <span className="v6-tool-tile" data-tool={name}><span className="v38-logo-shell"><TechnologyMark name={name}/></span><span className="v6-tool-label">{name}</span></span>;}
function Workspace({lang}){return <section id="workspace" className="v6-workspace shell section-padding" aria-labelledby="workspace-title"><AmbientDots/><div className="v6-services-heading"><SectionMark>{lang==='id'?'APLIKASI & PLATFORM':'MY WORKSPACE'}</SectionMark><SectionTitle id="workspace-title" text={lang==='id'?'Aplikasi yang saya gunakan.':'Tools I use.'}/></div><div className="v6-workspace-grid">{WORKSPACE.map(([en,id,items])=><article className="v6-workspace-group" key={en}><h3>{lang==='id'?id:en}</h3><div className="v6-tool-grid">{items.map(name=><ToolTile key={name} name={name}/>)}</div></article>)}</div></section>;}
// Revision 29: progressive timeline with scroll-driven line and independent reveals.
const JOURNEY = [
  ['2023','Education','Pendidikan','The beginning of my journey','Awal perjalanan','Started D4 Informatics Engineering at Politeknik Caltex Riau.','Memulai pendidikan D4 Teknik Informatika di Politeknik Caltex Riau.'],
  ['2024','Achievement','Pencapaian','GINECO Bronze Medal','Medali Perunggu GINECO','Earned a team bronze medal in the Innovation (University) category at GINECO 2024.','Meraih medali perunggu bersama tim pada kategori Innovation (University) di GINECO 2024.'],
  ['2025','Community','Pengabdian','Sharing knowledge through technology','Berbagi pengetahuan melalui teknologi','Participated in a Scratch educational game workshop.','Berpartisipasi dalam pelatihan pembuatan game edukatif menggunakan Scratch.'],
  ['2026','Institutional Project','Proyek Instansi','Technology for public services','Teknologi untuk layanan publik','Contributed to the development and implementation of SI BAPAK.','Berkontribusi dalam pengembangan dan implementasi SI BAPAK.'],
  ['2026','Professional Experience','Pengalaman Profesional','Completed Full-Stack Developer Internship','Penyelesaian Kerja Praktik Full-Stack Developer','Contributed to e-perpuskum Riau and SI BAPAK at Kantor Wilayah Kementerian Hukum Riau.','Berkontribusi pada e-perpuskum Riau dan SI BAPAK di Kantor Wilayah Kementerian Hukum Riau.'],
  ['2026','Intellectual Property','Hak Kekayaan Intelektual','Recognized software contributions','Kontribusi perangkat lunak yang tercatat','Listed as a co-creator of HARMONITAS and SI BAPAK, two registered software works.','Tercatat sebagai salah satu pencipta HARMONITAS dan SI BAPAK, dua karya perangkat lunak yang tercatat.'],
  ['NOW','Next Chapter','Langkah Berikutnya','Continuing to build and grow','Terus berkembang dan berkarya','Continuing to develop skills and open to professional opportunities.','Terus mengembangkan kemampuan dan terbuka terhadap kesempatan profesional.']
];
function Journey({t,lang}){
  const root=useRef(null);
  const id=lang==='id';
  useLayoutEffect(()=>{
    const mm=gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)',()=>{
      const track=root.current?.querySelector('.v7-journey-track');
      if(!track)return;
      const line=track.querySelector('.v7-journey-progress');
      const events=Array.from(track.querySelectorAll('.v7-journey-event'));
      const driver={progress:0};
      let marks=[];
      const measure=()=>{const rect=track.getBoundingClientRect();marks=events.map(event=>{const marker=event.querySelector('.v7-journey-year').getBoundingClientRect();return (marker.top+marker.height/2-rect.top)/Math.max(rect.height,1);});};
      const render=()=>{
        const progress=driver.progress;
        line.style.transform=`scaleY(${progress})`;
        track.style.setProperty('--v38-trail-progress',`${progress*100}%`);
        track.classList.toggle('v38-trail-visible',progress>0.002);
        events.forEach((event,i)=>event.classList.toggle('v31-reached',progress+0.001>=marks[i]));
      };
      measure();track.classList.add('v31-journey-motion');render();
      gsap.to(driver,{progress:1,ease:'none',onUpdate:render,scrollTrigger:{trigger:track,start:'top 69%',end:'bottom 69%',scrub:.65,onRefresh:()=>{measure();render();}}});
      const resize=typeof ResizeObserver==='undefined'?null:new ResizeObserver(()=>{measure();render();});resize?.observe(track);
      return ()=>{resize?.disconnect();track.classList.remove('v31-journey-motion');line.style.removeProperty('transform');track.style.removeProperty('--v38-trail-progress');track.classList.remove('v38-trail-visible');events.forEach(event=>event.classList.remove('v31-reached'));};
    });
    return ()=>mm.revert();
  },[]);
  return <section ref={root} className="experience-section v7-journey" id="experience" aria-labelledby="experience-title"><AmbientDots/><div className="shell"><div className="v7-journey-heading"><SectionMark>{id?'PERJALANAN SAYA':'MY JOURNEY'}</SectionMark><SectionTitle id="experience-title" text={id?'Perjalanan ':'The journey '} accent={id?'sejauh ini.':'so far.'}/></div><div className="v7-journey-track"><span className="v7-journey-progress" aria-hidden="true"/><span className="v38-journey-tip" aria-hidden="true"/><ol className="v7-journey-list">{JOURNEY.map(([year,category,categoryId,title,titleId,desc,descId],i)=><li className="v7-journey-event" key={i}><span className="v7-journey-year">{year==='NOW'&&id?'KINI':year}</span><article className="v7-journey-card"><span className="v7-journey-category">{id?categoryId:category}</span><h3>{id?titleId:title}</h3><p>{category==='Professional Experience'?t.internDesc:id?descId:desc}</p>{category==='Professional Experience'&&<p className="v7-journey-date">{t.internDate}</p>}</article></li>)}</ol></div></div></section>;
}
function AnimatedGpa({lang}){
  const root=useRef(null);
  const reduced=useMotionPreference();
  const [value,setValue]=useState({whole:0,point:false,decimal:0});
  useEffect(()=>{
    let timer=0,observer=null,started=false,cancelled=false;
    if(reduced){setValue({whole:3,point:true,decimal:92});return;}
    const schedule=(fn,delay)=>{timer=window.setTimeout(()=>{if(!cancelled&&started)fn();},delay);};
    const decimals=n=>{setValue({whole:3,point:true,decimal:n});if(n<92)schedule(()=>decimals(n+1),55);};
    const integer=n=>{setValue({whole:n,point:false,decimal:0});if(n<3)schedule(()=>integer(n+1),450);else schedule(()=>{setValue({whole:3,point:true,decimal:null});schedule(()=>decimals(50),400);},350);};
    const start=()=>{if(started)return;started=true;integer(0);};
    if(typeof IntersectionObserver==='undefined')start();else{
      observer=new IntersectionObserver(entries=>{for(const entry of entries){if(!entry.isIntersecting){started=false;window.clearTimeout(timer);setValue({whole:0,point:false,decimal:0});}else if(entry.intersectionRatio>=.75)start();}},{threshold:[0,.75]});
      if(root.current)observer.observe(root.current);
    }
    return ()=>{cancelled=true;observer?.disconnect();window.clearTimeout(timer);};
  },[reduced]);
  const display=reduced?{whole:3,point:true,decimal:92}:value;
  return <strong ref={root} className="v7-gpa-number"><span className="v3-sr-only">{lang==='id'?'3,92 dari 4,00':'3.92 out of 4.00'}</span><span aria-hidden="true">{display.whole}<span className={display.point?'':'v7-gpa-hidden'}>{lang==='id'?',':'.'}<span className={display.decimal===null?'v7-gpa-hidden':''}>{String(display.decimal??0).padStart(2,'0')}</span></span><span className="v7-gpa-total"> / {lang==='id'?'4,00':'4.00'}</span></span></strong>;
}
// A minimal viewer for every certificate and copyright: only original pages.
function DocumentLightbox({preview,t,lang,onClose}){
  const [back,setBack]=useState(false);
  const dialog=useRef(null),documentButton=useRef(null);
  const [errors,setErrors]=useState({});
  const id=lang==='id',pages=preview.images?.length?preview.images.slice(0,2):[preview.image];
  const flip=pages.length>1;
  useEffect(()=>{
    const previous=document.activeElement,oldOverflow=document.body.style.overflow;
    document.body.style.overflow='hidden';(documentButton.current||dialog.current)?.focus({preventScroll:true});
    const key=e=>{
      if(e.key==='Escape'){e.preventDefault();onClose();}
      else if(e.key==='Tab'){e.preventDefault();(documentButton.current||dialog.current)?.focus({preventScroll:true});}
      else if(flip&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();setBack(v=>!v);}
    };
    window.addEventListener('keydown',key);
    return ()=>{window.removeEventListener('keydown',key);document.body.style.overflow=oldOverflow;previous?.focus({preventScroll:true});};
  },[onClose,flip]);
  const picture=(file,i)=><img src={file} alt={`${preview.name} — ${t.documentPage} ${i+1}`} loading="eager" decoding="async" onError={()=>setErrors(v=>({...v,[file]:true}))}/>;
  return <div className="image-overlay v7-flip-overlay v31-doc-overlay" onClick={e=>{if(!e.target.closest('.v7-flip-document,.v31-document-single'))onClose();}}><div ref={dialog} tabIndex={-1} className="v7-flip-dialog" role="dialog" aria-modal="true" aria-label={`${preview.name}. ${id?'Klik di luar dokumen atau tekan Escape untuk menutup.':'Click outside the document or press Escape to close.'}`}>
    {flip?<button ref={documentButton} type="button" className="v7-flip-document" onClick={()=>setBack(v=>!v)} aria-label={id?`${preview.name}: lihat halaman ${back?1:2}`:`${preview.name}: view page ${back?1:2}`}><span className={`v7-flip-inner${back?' is-flipped':''}`}>{pages.map((file,i)=><span key={file} className={`v7-flip-face${i?' is-back':''}`} aria-hidden={(back?1:0)!==i}>{errors[file]?<span>{t.imageUnavailable}</span>:picture(file,i)}</span>)}</span></button>:<div className="v31-document-single">{errors[pages[0]]?<span>{t.imageUnavailable}</span>:picture(pages[0],0)}</div>}
    {flip&&<span className="v7-flip-count" aria-live="polite">{back?'02':'01'} / 02</span>}
  </div></div>;
}

function Education({t,lang}){
  return <section className="v4-education shell section-padding" id="education" aria-labelledby="education-title"><AmbientDots/><div className="v4-education-heading"><SectionMark>{t.eduEyebrow}</SectionMark><SectionTitle id="education-title" text={t.eduHeading}/></div><article className="v4-education-card"><div className="v4-edu-top"><div><span className="v4-edu-date">{t.eduDate}</span><h3>{t.eduCompany}</h3><p className="v4-edu-degree">{t.eduTitle}</p></div><div className="v4-edu-gpa"><span>{t.eduGpa}</span><AnimatedGpa lang={lang}/></div></div></article></section>;
}
const WORK_FILTERS=[['all','All','Semua'],['institutional','Institutional','Instansi'],['academic','Academic','Akademik']];
function matchesWork(project,filter){
  return filter==='all'||(filter==='institutional'?FEATURED_PROJECT_IDS.has(project.id):!FEATURED_PROJECT_IDS.has(project.id));
}
// Shortest circular distance keeps the neighboring cards on either side.
function circularOffset(index,active,count){
  let offset=index-active;
  if(offset>count/2)offset-=count;
  if(offset<-count/2)offset+=count;
  return offset;
}
function WorkFilters({filter,setFilter,lang}){
  const active=WORK_FILTERS.findIndex(([id])=>id===filter);
  const previous=useRef(active);
  const oldActive=previous.current;
  useLayoutEffect(()=>{previous.current=active;},[active]);
  return <div className="v5-category-nav" role="group" aria-label={lang==='id'?'Kategori proyek':'Project categories'} onKeyDown={event=>{
    if(!['ArrowLeft','ArrowRight'].includes(event.key))return;
    event.preventDefault();const next=(active+(event.key==='ArrowRight'?1:-1)+WORK_FILTERS.length)%WORK_FILTERS.length;
    setFilter(WORK_FILTERS[next][0]);event.currentTarget.querySelectorAll('button')[next]?.focus({preventScroll:true});
  }}>
    {WORK_FILTERS.map(([id,en,ind],index)=><button key={id} type="button" className={`v5-category${Math.abs(circularOffset(index,active,3)-circularOffset(index,oldActive,3))>1?' is-wrap':''}`} style={{'--category-offset':circularOffset(index,active,WORK_FILTERS.length)}} aria-pressed={filter===id} onClick={()=>setFilter(id)}><span>{lang==='id'?ind:en}</span></button>)}
  </div>;
}
function ShowcaseImage({project,name,t}){
  const [failed,setFailed]=useState(false);
  const src=`${project.gallery?PROJECT_IMAGE_ROOT:IMAGE_ROOT}${project.image}`;
  return failed?<span className="v5-image-fallback"><strong>{name}</strong><small>{t.imageUnavailable}</small></span>:<img src={src} alt={name} draggable={false} loading="lazy" decoding="async" onError={()=>setFailed(true)}/>;
}
function ProjectShowcase({projects,t,lang,onPreview}){
  const [active,setActive]=useState(0);
  const gesture=useRef(null),suppressClick=useRef(0);
  const count=projects.length;
  const project=projects[active];
  const name=localize(project.name,lang);
  const move=direction=>setActive(current=>(current+direction+count)%count);
  const open=()=>{const image=`${project.gallery?PROJECT_IMAGE_ROOT:IMAGE_ROOT}${project.image}`;onPreview({name,image,images:project.gallery?.map(file=>`${PROJECT_IMAGE_ROOT}${file}`)||[image],href:project.live,project});};
  const keyNavigation=event=>{
    if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;
    event.preventDefault();if(event.key==='Home')setActive(0);else if(event.key==='End')setActive(count-1);else move(event.key==='ArrowRight'?1:-1);
  };
  return <div className="v5-showcase" role="region" aria-label={lang==='id'?'Galeri proyek pilihan':'Selected project showcase'}>
    <div className="v5-coverflow-stage" tabIndex={0} aria-label={lang==='id'?'Geser atau gunakan tombol panah untuk memilih proyek':'Swipe or use arrow keys to select a project'} onKeyDown={keyNavigation}
      onPointerDown={event=>{if(event.isPrimary&&event.button===0)gesture.current={x:event.clientX,y:event.clientY};}}
      onPointerUp={event=>{const direction=swipeDirection(gesture.current,event);gesture.current=null;if(direction){suppressClick.current=Date.now()+350;move(direction);}}}
      onPointerCancel={()=>{gesture.current=null;}}>
      {projects.map((item,index)=>{
        const offset=circularOffset(index,active,count),distance=Math.abs(offset),visible=distance<=2,selected=index===active;
        const itemName=localize(item.name,lang);
        return <button key={item.id} className={`v5-coverflow-card${selected?' is-active':''}${visible?'':' is-outside'}`} type="button" style={{'--slide-offset':offset,'--slide-scale':distance===0?1:distance===1?.82:.64,'--slide-opacity':distance===0?1:distance===1?.76:.52,zIndex:10-Math.min(distance,5)}} tabIndex={visible?0:-1} aria-hidden={!visible||undefined} aria-current={selected?'true':undefined} aria-label={`${selected?t.enlarge:(lang==='id'?'Pilih proyek':'Select project')}: ${itemName}`} onClick={()=>{if(Date.now()<suppressClick.current)return;if(selected)open();else setActive(index);}}><ShowcaseImage project={item} name={itemName} t={t}/></button>;
      })}
    </div>
    <div className="v5-showcase-details" key={project.id}>
      <p className="v5-project-role">{localize(project.role,lang)} <span aria-hidden="true">/</span> {project.year}</p>
      <h3>{name}<span className="project-dot">.</span></h3>
      <p className="v5-project-summary">{localize(project.description,lang)}</p>
      {project.stack.length>0&&<div className="v5-project-tech" aria-label={t.nav.stack}>{project.stack.map(item=><span className="v2-tech-chip" key={item}><TechnologyMark name={item}/>{item}</span>)}</div>}
      <div className="v5-project-actions"><button type="button" className="v5-view-project" onClick={open}>{t.enlarge}<Arrow size={22}/></button><External href={project.live}>{t.website}</External><External href={project.article}>{t.article}</External>{project.repositories?.map(repo=><External key={repo.url} href={repo.url}>{localize(repo.label,lang)}</External>)}</div>
    </div>
    <div className="v5-showcase-controls">
      <button type="button" className="v5-showcase-arrow is-prev" onClick={()=>move(-1)} disabled={count<2} aria-label={lang==='id'?'Proyek sebelumnya':'Previous project'}><Arrow size={20}/></button>
      <div className="v5-showcase-dots" role="group" aria-label={lang==='id'?'Pilih proyek':'Select project'}>{projects.map((item,index)=><button key={item.id} type="button" className="v5-showcase-dot" aria-pressed={index===active} aria-label={localize(item.name,lang)} onClick={()=>setActive(index)}><span/></button>)}</div>
      <button type="button" className="v5-showcase-arrow" onClick={()=>move(1)} disabled={count<2} aria-label={lang==='id'?'Proyek berikutnya':'Next project'}><Arrow size={20}/></button>
    </div>
    <p className="v5-showcase-counter" aria-live="polite" aria-atomic="true"><span className="v3-sr-only">{name} — </span>{String(active+1).padStart(2,'0')} / {String(count).padStart(2,'0')}</p>
  </div>;
}
function WorkShowcaseTransition({filter,t,lang,onPreview}){
  const reduced=useMotionPreference();
  const [displayed,setDisplayed]=useState(filter);
  const [leaving,setLeaving]=useState(false);
  useEffect(()=>{
    if(reduced||filter===displayed){setDisplayed(filter);setLeaving(false);return;}
    setLeaving(true);
    const timeout=window.setTimeout(()=>{setDisplayed(filter);setLeaving(false);},180);
    return ()=>window.clearTimeout(timeout);
  },[filter,displayed,reduced]);
  const visible=PROJECTS.filter(p=>matchesWork(p,displayed));
  return <div className={`v6-showcase-transition${leaving?' is-leaving':''}`} inert={leaving} aria-busy={leaving}><ProjectShowcase key={displayed} projects={visible} t={t} lang={lang} onPreview={onPreview}/></div>;
}
function usePageProgress(){
  const [active,setActive]=useState('');
  const progressRef=useRef(null);
  useEffect(()=>{
    let frame=0;
    const update=()=>{frame=0;const max=document.documentElement.scrollHeight-window.innerHeight;progressRef.current?.style.setProperty('--v3-progress',String(max>0?Math.min(1,Math.max(0,window.scrollY/max)):0));let current='';for(const id of ['work','about','experience','education','stack','achievements','awards','community','contact']){const section=document.getElementById(id);if(section&&section.getBoundingClientRect().top<=Math.min(180,window.innerHeight*.32))current=id;}setActive(current==='awards'?'achievements':current);};
    const queue=()=>{if(!frame)frame=requestAnimationFrame(update);};
    window.addEventListener('scroll',queue,{passive:true});window.addEventListener('resize',queue);const observer=typeof ResizeObserver!=='undefined'?new ResizeObserver(queue):null;observer?.observe(document.body);queue();
    return ()=>{cancelAnimationFrame(frame);observer?.disconnect();window.removeEventListener('scroll',queue);window.removeEventListener('resize',queue);};
  },[]);
  return {active,progressRef};
}
function ContactForm({lang,onSuccess}){
  const id=lang==='id';
  const [status,setStatus]=useState('idle');
  const busy=useRef(false),controller=useRef(null),requestTimer=useRef(0);
  useEffect(()=>()=>{controller.current?.abort();window.clearTimeout(requestTimer.current);},[]);
  useEffect(()=>{if(status!=='success')return;const timer=window.setTimeout(onSuccess,2000);return ()=>window.clearTimeout(timer);},[status,onSuccess]);
  const submit=async event=>{
    event.preventDefault();if(busy.current||status==='success')return;
    const form=event.currentTarget;
    if(!form.reportValidity())return;
    busy.current=true;setStatus('sending');
    const request=new AbortController();controller.current=request;
    requestTimer.current=window.setTimeout(()=>request.abort(),20000);
    try{
      // Formspree uses subject for the notification title and email for Reply-To.
      const payload=new FormData(form);
      const topics={'Career opportunity':'Career Opportunity','Project collaboration':'Project Collaboration','General inquiry':'General Inquiry'};
      const topic=topics[String(payload.get('subject')||'')]||'General Inquiry';
      const sender=String(payload.get('name')||'').replace(/[\u0000-\u001f\u007f{}]+/g,' ').replace(/\s+/g,' ').trim().slice(0,100)||'Portfolio Visitor';
      payload.set('subject',`[PORTFOLIO] ${topic} — ${sender}`);
      payload.set('topic',topic);
      payload.set('source',window.location.origin);
      const response=await fetch(CONTACT_ENDPOINT,{
        method:'POST',
        headers:{Accept:'application/json'},
        body:payload,
        signal:request.signal,
      });
      if(response.status===429){setStatus('rate-limit');return;}
      if(!response.ok)throw new Error(`Submission HTTP ${response.status}`);
      const result=await response.json();
      if(result?.ok!==true)throw new Error('Formspree did not confirm submission');
      if(!request.signal.aborted){form.reset();setStatus('success');}
    }catch(error){console.warn('Portfolio contact:',error.message);setStatus('error');}finally{window.clearTimeout(requestTimer.current);busy.current=false;}
  };
  return <form className="v3-contact-form" name="portfolio-contact" action={CONTACT_ENDPOINT} method="POST" aria-busy={status==='sending'} onSubmit={submit}>
    <div hidden><label>Leave blank<input name="_gotcha" tabIndex={-1} autoComplete="off"/></label></div>
    <div className="v3-form-heading"><h3>{id?'Kirim pesan.':'Send a message.'}</h3><p>{id?'Ceritakan kesempatan atau ide kolaborasi yang ingin dibahas.':'Tell me about an opportunity or an idea for collaboration.'}</p></div>
    <div className="v3-form-pair"><label>{id?'Nama':'Name'}<input name="name" autoComplete="name" required maxLength={100} placeholder={id?'Nama lengkap':'Your name'}/></label><label>Email<input name="email" type="email" autoComplete="email" required maxLength={254} placeholder="you@example.com"/></label></div>
    <label>{id?'Subjek':'Subject'}<select name="subject" required defaultValue=""><option value="" disabled>{id?'Pilih topik':'Choose a topic'}</option><option value="Career opportunity">{id?'Kesempatan karier':'Career opportunity'}</option><option value="Project collaboration">{id?'Kolaborasi proyek':'Project collaboration'}</option><option value="General inquiry">{id?'Pertanyaan umum':'General inquiry'}</option></select></label>
    <label>{id?'Pesan':'Message'}<textarea name="message" rows={5} required maxLength={3000} placeholder={id?'Tuliskan pesan di sini...':'Write your message here...'}/></label>
    <button className={`primary-action v3-send${status==='success'?' is-success':''}`} type="submit" disabled={status==='sending'||status==='success'}>{status==='sending'?(id?'Mengirim…':'Sending…'):status==='success'?(id?'Pesan terkirim':'Message sent'):(id?'Kirim pesan':'Send message')}{status==='sending'?<span className="v5-send-spinner" aria-hidden="true"/>:status==='success'?<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 4 4L19 6"/></svg>:<InterfaceIcon kind="send"/>}</button>
    <span className="v3-sr-only" role="status">{status==='success'?(id?'Pesan diterima. Form akan ditutup.':'Message accepted. The form will close.'):status==='sending'?(id?'Sedang mengirim':'Sending message'):''}</span>
    {(status==='error'||status==='rate-limit')&&<div className="v3-form-status v5-form-error" role="alert">{status==='rate-limit'?(id?'Batas pengiriman tercapai. Silakan coba lagi nanti.':'Submission limit reached. Please try again later.'):(id?'Pengiriman gagal. Coba lagi atau hubungi lewat email.':'Could not send. Please try again or contact me by email.')}</div>}

  </form>;
}
function ContactSheet({lang,onClose}){
  const dialogRef=useRef(null),handleRef=useRef(null),bodyRef=useRef(null);
  const [mobile,setMobile]=useState(()=>window.matchMedia('(max-width: 720px), (pointer: coarse) and (max-width: 1100px)').matches);
  const [expanded,setExpanded]=useState(false);
  const [closing,setClosing]=useState(false);
  const closeTimer=useRef(0),gesture=useRef(null),suppressClick=useRef(false),closingRef=useRef(false);
  const id=lang==='id';
  const requestClose=useCallback(()=>{
    if(closingRef.current)return;
    closingRef.current=true;
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){onClose();return;}
    setClosing(true);closeTimer.current=window.setTimeout(onClose,400);
  },[onClose]);
  useLayoutEffect(()=>{
    const dialog=dialogRef.current;
    const previous=document.activeElement,overflow=document.body.style.overflow;
    dialog.showModal();document.body.style.overflow='hidden';
    // Focus the handle on mobile, never an input (which opens the keyboard).
    if(window.matchMedia('(max-width: 720px), (pointer: coarse) and (max-width: 1100px)').matches)handleRef.current?.focus({preventScroll:true});
    return ()=>{window.clearTimeout(closeTimer.current);if(dialog.open)dialog.close();document.body.style.overflow=overflow;previous?.focus({preventScroll:true});};
  },[]);
  useEffect(()=>{
    const mq=window.matchMedia('(max-width: 720px), (pointer: coarse) and (max-width: 1100px)');const update=()=>{setMobile(mq.matches);gesture.current=null;dialogRef.current?.classList.remove('v31-dragging');dialogRef.current?.style.removeProperty('--v31-drag-height');dialogRef.current?.style.removeProperty('--v31-drag-shade');};
    mq.addEventListener('change',update);return ()=>mq.removeEventListener('change',update);
  },[]);
  const snap=open=>{if(!open&&bodyRef.current)bodyRef.current.scrollTop=0;setExpanded(open);};
  const pointerStart=e=>{
    if(!mobile||closing||!e.isPrimary||e.button!==0)return;
    suppressClick.current=false;
    gesture.current={id:e.pointerId,y:e.clientY,height:dialogRef.current.getBoundingClientRect().height,moved:false};
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const pointerMove=e=>{
    const start=gesture.current,dialog=dialogRef.current;if(!start||start.id!==e.pointerId||!dialog)return;
    const delta=start.y-e.clientY;if(Math.abs(delta)>5)start.moved=true;
    if(!start.moved)return;
    const vh=window.innerHeight,peek=vh*.25,max=vh*.92;
    const height=Math.max(vh*.10,Math.min(max,start.height+delta));
    dialog.classList.add('v31-dragging');dialog.style.setProperty('--v31-drag-height',`${height}px`);dialog.style.setProperty('--v31-drag-shade',String(Math.max(0,Math.min(.66,(height-peek)/(max-peek)*.66))));
  };
  const pointerEnd=(e,cancelled=false)=>{
    const start=gesture.current,dialog=dialogRef.current;if(!start||start.id!==e.pointerId)return;
    gesture.current=null;
    if(e.currentTarget.hasPointerCapture(e.pointerId))e.currentTarget.releasePointerCapture(e.pointerId);
    const height=dialog.getBoundingClientRect().height,delta=start.y-e.clientY;
    dialog.classList.remove('v31-dragging');dialog.style.removeProperty('--v31-drag-height');dialog.style.removeProperty('--v31-drag-shade');
    if(start.moved){suppressClick.current=true;if(!cancelled){if(!expanded&&delta< -45){requestClose();}else if(delta>35){snap(true);}else if(delta< -35){snap(false);}else snap(height>window.innerHeight*.58);}}
  };
  return <dialog ref={dialogRef} className={`v4-contact-sheet${mobile?' v31-mobile-sheet':''}${expanded?' is-expanded':''}${closing?' is-closing':''}`} aria-labelledby="contact-sheet-title" onCancel={e=>{e.preventDefault();requestClose();}} onClick={e=>{if(e.target===e.currentTarget){const r=e.currentTarget.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)requestClose();}}}>
    <div className="v4-sheet-bar">{mobile?<button ref={handleRef} type="button" className="v31-sheet-grip" aria-expanded={expanded} aria-label={id?(expanded?'Kecilkan form kontak':'Buka form kontak'):(expanded?'Collapse contact form':'Expand contact form')} onPointerDown={pointerStart} onPointerMove={pointerMove} onPointerUp={e=>pointerEnd(e)} onPointerCancel={e=>pointerEnd(e,true)} onClick={()=>{if(suppressClick.current){suppressClick.current=false;return;}snap(!expanded);}} onKeyDown={e=>{if(e.key==='ArrowUp'||e.key==='ArrowDown'){e.preventDefault();if(e.key==='ArrowUp')snap(true);else if(expanded)snap(false);else requestClose();}}}><span className="v4-sheet-handle" aria-hidden="true"/></button>:<><span className="v4-sheet-handle" aria-hidden="true"/><button type="button" autoFocus className="close-btn" aria-label={id?'Tutup form kontak':'Close contact form'} onClick={requestClose}>×</button></>}</div>
    <h2 id="contact-sheet-title" className="v3-sr-only">{id?'Form kontak':'Contact form'}</h2>
    <div className="v31-sheet-content" ref={bodyRef} inert={mobile&&!expanded}><ContactForm lang={lang} onSuccess={requestClose}/></div>
    {mobile&&!expanded&&<button type="button" className="v31-peek-expand" aria-label={id?'Buka form kontak':'Expand contact form'} onClick={()=>snap(true)}/>}
  </dialog>;
}
// Keep the origami cursor through text selection, dragging and in-page overlays.
function bindOrigamiPointer(host,marker){
  const media=window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
  const root=document.documentElement;
  let target=null,frame=0,settle=0,active=false,pressed=false,dragging=false,canDrag=false;
  let x=0,y=0,previousX=0,previousY=0,startX=0,startY=0,tilt=0,modal=null;
  const actionSelector='a[href],button:not(:disabled),[role="button"]:not([aria-disabled="true"]),summary,label[for],input,textarea,select,[contenteditable="true"]';
  // A native modal is above ordinary fixed elements. Use a non-interactive
  // manual popover for the cursor only while a modal is open.
  const popoverOpen=()=>typeof host.showPopover==='function'&&host.matches(':popover-open');
  const syncLayer=()=>{
    const current=document.querySelector('dialog[open]');
    if(current===modal&&(!current||popoverOpen()))return;
    if(host.hasAttribute('popover')){
      if(popoverOpen())host.hidePopover();
      host.removeAttribute('popover');
    }
    modal=current;
    if(current&&typeof host.showPopover==='function'){
      host.setAttribute('popover','manual');
      try{host.showPopover();}catch{host.removeAttribute('popover');}
    }
    const fallback=!!current&&!popoverOpen();
    root.classList.toggle('v37-origami-native',active&&fallback);
    root.classList.toggle('v37-origami-active',active&&!fallback);
    host.classList.toggle('is-visible',active&&!fallback);
  };
  const setState=()=>{
    host.classList.toggle('is-hover',!!target?.closest(actionSelector));
    host.classList.toggle('is-pressed',pressed);
    host.classList.toggle('is-dragging',dragging);
  };
  const hide=()=>{
    active=false;pressed=false;dragging=false;canDrag=false;tilt=0;target=null;
    cancelAnimationFrame(frame);frame=0;window.clearTimeout(settle);
    root.classList.remove('v37-origami-active','v37-origami-native');
    host.classList.remove('is-visible','is-hover','is-pressed','is-dragging');
    marker.style.removeProperty('--v36-tilt');
    if(host.hasAttribute('popover')){
      if(popoverOpen())host.hidePopover();
      host.removeAttribute('popover');
    }
    modal=null;
  };
  const draw=()=>{
    frame=0;if(!active)return;
    marker.style.transform=`translate3d(${x}px,${y}px,0)`;
    marker.style.setProperty('--v36-tilt',`${pressed?0:tilt}deg`);
  };
  const queue=()=>{if(!frame)frame=requestAnimationFrame(draw);};
  const update=e=>{
    if(!media.matches||e.pointerType!=='mouse'||document.hidden){hide();return;}
    const hit=document.elementFromPoint(e.clientX,e.clientY);
    if(!(hit instanceof Element)||hit.closest('iframe')){hide();return;}
    target=hit;
    x=e.clientX;y=e.clientY;
    if(!active){active=true;previousX=x;previousY=y;tilt=0;draw();}
    else {tilt=Math.max(-13,Math.min(13,(x-previousX)*.7+(y-previousY)*.2));previousX=x;previousY=y;}
    if(pressed&&canDrag&&Math.hypot(x-startX,y-startY)>7)dragging=true;
    // Selection is deliberately left to the browser; no preventDefault or
    // user-select override. The global cursor class also covers text nodes.
    syncLayer();
    const fallback=!!modal&&!popoverOpen();
    root.classList.toggle('v37-origami-native',fallback);
    root.classList.toggle('v37-origami-active',!fallback);
    host.classList.toggle('is-visible',!fallback);
    setState();queue();window.clearTimeout(settle);
    settle=window.setTimeout(()=>{tilt=0;queue();},75);
  };
  const refresh=()=>{
    if(active)update({clientX:x,clientY:y,pointerType:'mouse'});
  };
  const down=e=>{
    if(e.button!==0||e.pointerType!=='mouse')return;
    update(e);if(!active)return;
    pressed=true;dragging=false;startX=x;startY=y;
    canDrag=!!target?.closest('.v5-coverflow-stage,.v2-swipe-area');
    setState();queue();
  };
  const up=e=>{
    if(e.pointerType!=='mouse'||e.button!==0)return;
    pressed=false;dragging=false;canDrag=false;update(e);
  };
  const leave=e=>{if(!e.relatedTarget)hide();};
  const cancel=()=>{pressed=false;dragging=false;canDrag=false;setState();refresh();};
  const blur=e=>{if(e.target===window)hide();};
  const change=()=>{hide();};
  const listeners=[
    [window,'pointermove',update],[window,'pointerover',update],
    [window,'pointerdown',down],[window,'pointerup',up],
    [window,'pointercancel',cancel],[window,'blur',blur],
    [window,'scroll',refresh],[window,'resize',refresh],
    [document,'pointerout',leave],[document,'visibilitychange',hide],
    [document,'selectionchange',refresh],[document,'dragend',cancel]
  ];
  listeners.forEach(([node,name,fn])=>node.addEventListener(name,fn,{passive:true,capture:true}));
  // Only react to actual dialog changes, not ordinary animations or typing.
  const observer=new MutationObserver(records=>{
    if(records.some(record=>record.type==='attributes'?record.target.matches('dialog'):Array.from(record.addedNodes).concat(Array.from(record.removedNodes)).some(node=>node instanceof Element&&(node.matches('dialog')||node.querySelector('dialog')))))refresh();
  });
  observer.observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['open']});
  media.addEventListener('change',change);
  return ()=>{observer.disconnect();hide();listeners.forEach(([node,name,fn])=>node.removeEventListener(name,fn,true));media.removeEventListener('change',change);};
}
function CursorEffect(){
  const layer=useRef(null),pointer=useRef(null);
  useEffect(()=>{
    if(!layer.current||!pointer.current)return;
    return bindOrigamiPointer(layer.current,pointer.current);
  },[]);
  return <div ref={layer} className="v36-origami-layer" aria-hidden="true"><span ref={pointer} className="v36-origami-position"><svg className="v36-origami-shape" viewBox="0 0 32 32" focusable="false" aria-hidden="true"><g className="v36-origami-fold"><path className="v36-origami-outline" d="M2 2 27 13 15 17 10 28Z"/><path className="v36-origami-wing" d="M2 2 27 13 15 17Z"/><path className="v36-origami-base" d="M2 2 15 17 10 28Z"/><path className="v36-origami-crease" d="M2 2 15 17"/></g></svg></span></div>;
}

// Decorative motion only: never changes existing navigation, cursor hit testing or scroll effects.
function AmbientDots(){
  return <span className="v38-ambient" aria-hidden="true"><span className="v38-dot-static"/><span className="v38-dot-flicker v38-dot-a"/><span className="v38-dot-flicker v38-dot-b"/><span className="v38-dot-flicker v38-dot-c"/></span>;
}
function readAmbientPause(){
  try{return localStorage.getItem('nadila-decorative-motion')==='paused';}catch{return false;}
}
function DecorativeMotionControl({lang}){
  const [paused,setPaused]=useState(readAmbientPause);
  const reduced=useMotionPreference();
  useEffect(()=>{
    const html=document.documentElement;
    html.classList.toggle('v38-motion-paused',paused);
    try{localStorage.setItem('nadila-decorative-motion',paused?'paused':'playing');}catch{}
    return ()=>html.classList.remove('v38-motion-paused');
  },[paused]);
  useEffect(()=>{
    const html=document.documentElement,main=document.querySelector('main#content');
    if(!main)return;
    const sections=Array.from(main.children).filter(node=>node.matches('section'));
    const observer=typeof IntersectionObserver==='undefined'?null:new IntersectionObserver(entries=>{
      entries.forEach(entry=>entry.target.classList.toggle('v38-in-view',entry.isIntersecting));
    },{threshold:0});
    sections.forEach(section=>{if(observer)observer.observe(section);else section.classList.add('v38-in-view');});
    const visibility=()=>html.classList.toggle('v38-page-hidden',document.hidden);
    document.addEventListener('visibilitychange',visibility);visibility();
    return ()=>{observer?.disconnect();sections.forEach(section=>section.classList.remove('v38-in-view'));document.removeEventListener('visibilitychange',visibility);html.classList.remove('v38-page-hidden');};
  },[]);
  useEffect(()=>{
    if(paused||reduced)return;
    const main=document.querySelector('main#content');if(!main)return;
    const media=window.matchMedia('(hover:hover) and (pointer:fine)');
    const selector='.v6-service-card,.v6-workspace-group,.v7-journey-card,.v4-education-card';
    let target=null,frame=0,x=0,y=0;
    const clear=()=>{cancelAnimationFrame(frame);frame=0;target?.classList.remove('v38-spotlight-active');target=null;};
    const paint=()=>{
      frame=0;if(!target?.isConnected){clear();return;}
      const rect=target.getBoundingClientRect();
      target.style.setProperty('--v38-spot-x',`${Math.max(0,Math.min(rect.width,x-rect.left))}px`);
      target.style.setProperty('--v38-spot-y',`${Math.max(0,Math.min(rect.height,y-rect.top))}px`);
      target.classList.add('v38-spotlight-active');
    };
    const move=event=>{
      if(!media.matches||event.pointerType!=='mouse'){clear();return;}
      const next=event.target.closest?.(selector)||null;
      if(next!==target){clear();target=next;}
      if(!target)return;x=event.clientX;y=event.clientY;
      if(!frame)frame=requestAnimationFrame(paint);
    };
    const out=event=>{if(target&&!target.contains(event.relatedTarget instanceof Node?event.relatedTarget:null))clear();};
    main.addEventListener('pointermove',move,{passive:true});main.addEventListener('pointerout',out,{passive:true});main.addEventListener('pointerleave',clear);main.addEventListener('pointercancel',clear);window.addEventListener('blur',clear);window.addEventListener('scroll',clear,{passive:true});media.addEventListener('change',clear);
    return ()=>{clear();main.removeEventListener('pointermove',move);main.removeEventListener('pointerout',out);main.removeEventListener('pointerleave',clear);main.removeEventListener('pointercancel',clear);window.removeEventListener('blur',clear);window.removeEventListener('scroll',clear);media.removeEventListener('change',clear);};
  },[paused,reduced]);
  if(reduced)return null;
  return <button type="button" className="v38-motion-toggle" onClick={()=>setPaused(value=>!value)}>{lang==='id'?(paused?'Lanjutkan efek dekoratif':'Jeda efek dekoratif'):(paused?'Resume decorative effects':'Pause decorative effects')}</button>;
}

export default function App(){
  const [lang,setLang]=useState(readLanguage);
  const [theme,setTheme]=useState(readTheme);
  const [contactOpen,setContactOpen]=useState(false);
  const [cvAvailability,setCvAvailability]=useState({en:false,id:false});
  const cvUrl=CV_URLS[lang];
  const cvAvailable=Boolean(cvAvailability[lang]);
  useEffect(()=>{
    const controller=new AbortController();
    Object.entries(CV_URLS).forEach(([language,url])=>{
      fetch(url,{method:'HEAD',signal:controller.signal}).then(response=>{
        if(!controller.signal.aborted){
          const available=response.ok&&/application\/pdf/i.test(response.headers.get('content-type')||'');
          setCvAvailability(current=>({...current,[language]:available}));
        }
      }).catch(()=>{});
    });
    return ()=>controller.abort();
  },[]);
  const closeContact=useCallback(()=>setContactOpen(false),[]);
  useLayoutEffect(()=>{document.documentElement.dataset.theme=theme;document.querySelector('meta[name="theme-color"]')?.setAttribute('content',theme==='dark'?'#242721':'#f7f5f0');try{localStorage.setItem('nadila-portfolio-theme',theme);}catch{}},[theme]);
  const [filter,setFilter]=useState('all');
  const [stackFilter,setStackFilter]=useState(-1);
  const {active,progressRef}=usePageProgress();
  usePortfolioScrollEffects(lang,stackFilter);
  const [menuOpen,setMenuOpen]=useState(false);
  const navRef=useRef(null);
  const menuToggleRef=useRef(null);
  const [preview,setPreview]=useState(null);
  const t=CONTENT[lang];
  const closePreview=useCallback(()=>setPreview(null),[]);
  useEffect(()=>{document.documentElement.lang=lang;saveLanguage(lang);},[lang]);
  useEffect(()=>{document.body.classList.toggle('menu-open',menuOpen);return ()=>document.body.classList.remove('menu-open');},[menuOpen]);
  useEffect(()=>{
    if(!menuOpen)return;
    const media=window.matchMedia('(max-width:1100px)');
    const key=event=>{
      if(event.key==='Escape'){
        event.preventDefault();
        setMenuOpen(false);
        menuToggleRef.current?.focus();
      }
    };
    const outside=event=>{
      if(!navRef.current?.contains(event.target) && !menuToggleRef.current?.contains(event.target))setMenuOpen(false);
    };
    const resize=()=>{if(!media.matches)setMenuOpen(false);};
    window.addEventListener('keydown',key);
    window.addEventListener('resize',resize);
    document.addEventListener('pointerdown',outside);
    navRef.current?.querySelector('a[href]')?.focus();
    return()=>{
      window.removeEventListener('keydown',key);
      window.removeEventListener('resize',resize);
      document.removeEventListener('pointerdown',outside);
    };
  },[menuOpen]);
  const navLinks=[['#work',t.nav.work],['#about',t.nav.about],['#experience',lang==='id'?'Perjalanan':'Journey'],['#education',t.nav.education],['#stack',t.nav.stack],['#achievements',t.nav.achievements],['#community',t.nav.community]];
  return <>
    <CursorEffect/>
    <div className="v3-scroll-progress" ref={progressRef} aria-hidden="true"/><a className="skip-link" href="#content">{t.skip}</a>
    <header className="site-header" id="top"><div className="shell header-row"><a href="#top" className="brand" onClick={()=>setMenuOpen(false)} aria-label={t.homeLabel}>nadila<span>.</span></a><nav id="main-navigation" ref={navRef} className={`main-nav${menuOpen?' main-nav--open':''}`} aria-label={t.navigationLabel}>{navLinks.map(([href,label])=><a href={href} key={href} aria-current={active===href.slice(1)?'location':undefined} onClick={()=>setMenuOpen(false)}>{label}</a>)}<a className="mobile-contact" href="#contact" onClick={()=>setMenuOpen(false)}>{t.nav.contact}</a></nav><div className="header-controls"><div className="language-control" role="group" aria-label={t.languageLabel}><button type="button" className={lang==='en'?'current':''} onClick={()=>setLang('en')} aria-pressed={lang==='en'}>EN</button><span aria-hidden="true">/</span><button type="button" className={lang==='id'?'current':''} onClick={()=>setLang('id')} aria-pressed={lang==='id'}>ID</button></div><button className="v4-theme-toggle" type="button" onClick={()=>setTheme(v=>v==='dark'?'light':'dark')} aria-pressed={theme==='dark'} aria-label={lang==='id'?'Mode gelap':'Dark mode'} title={lang==='id'?(theme==='dark'?'Tema terang':'Tema gelap'):(theme==='dark'?'Light mode':'Dark mode')}><InterfaceIcon kind={theme==='dark'?'sun':'moon'}/></button><a className="header-contact" href="#contact">{t.contactButton}<Arrow diagonal size={14}/></a><button ref={menuToggleRef} className="mobile-menu-toggle" type="button" aria-controls="main-navigation" aria-expanded={menuOpen} aria-label={menuOpen?t.menuClose:t.menuOpen} onClick={()=>setMenuOpen(v=>!v)}>{menuOpen?'×':<><span/><span/></>}</button></div></div></header>
    <main id="content">
      <Hero t={t} lang={lang} onContact={()=>setContactOpen(true)} cvAvailable={cvAvailable} cvUrl={cvUrl}/>
      <WhatIDo lang={lang}/>
      <section className="work-section v5-work" id="work" aria-labelledby="work-title"><AmbientDots/><div className="shell"><div className="section-heading work-heading"><div><SectionMark>{t.workEyebrow}</SectionMark><SectionTitle id="work-title" text={lang==='id'?'Jelajahi ':'Explore my '} accent={lang==='id'?'karyaku.':'work.'}/></div><p>{t.workIntro}</p></div><WorkFilters filter={filter} setFilter={setFilter} lang={lang}/><div className="v31-work-reveal"><WorkShowcaseTransition filter={filter} t={t} lang={lang} onPreview={setPreview}/></div></div></section>
      <section className="about-section shell section-padding" id="about" aria-labelledby="about-title"><AmbientDots/><div className="about-heading"><SectionMark>{t.aboutEyebrow}</SectionMark><SectionTitle id="about-title" text={t.aboutTitleA} accent={t.aboutTitleB} lineBreak/><ConnectedCapabilities lang={lang}/></div><div className="about-text"><p className="about-lead">{t.aboutP1}</p><p>{t.aboutP2}</p><div className="about-principles"><span>{t.aboutSideTitle}</span>{t.aboutFocus.map((item,i)=><div key={i}><b>0{i+1}</b><span>{item}</span><Arrow diagonal size={14}/></div>)}</div></div></section>
      <Journey t={t} lang={lang}/>
      <Education t={t} lang={lang}/>
      <section className="stack-section shell section-padding" id="stack" aria-labelledby="stack-title"><AmbientDots/><div className="stack-heading"><SectionMark>{t.stackEyebrow}</SectionMark><SectionTitle id="stack-title" text={t.stackTitle}/><p>{t.stackIntro}</p></div><div className="v3-stack-filter"><label htmlFor="stack-filter">{lang==='id'?'Kategori teknologi':'Technology category'}</label><select id="stack-filter" value={stackFilter} onChange={e=>setStackFilter(Number(e.target.value))}><option value={-1}>{lang==='id'?'Semua kategori':'All categories'}</option>{STACK.map((group,i)=><option key={i} value={i}>{localize(group.name,lang)}</option>)}</select></div><div className="stack-list">{STACK.map((group,i)=>(stackFilter===-1||stackFilter===i)&&<div className="stack-row" key={i}><span className="stack-counter">{String(i+1).padStart(2,'0')}</span><h3>{localize(group.name,lang)}</h3><div className="stack-tools">{group.items.map(item=><ToolTile key={item} name={item}/>)}</div></div>)}</div></section>
      <Workspace lang={lang}/>
      <EvidenceSection id="achievements" mark={t.rightsEyebrow} title={t.rightsTitle} items={RIGHTS} t={t} lang={lang} onPreview={setPreview} rights/>
      <EvidenceSection id="awards" mark={t.awardsEyebrow} title={t.awardsTitle} items={AWARDS} t={t} lang={lang} onPreview={setPreview}/>
      <EvidenceSection id="community" mark={t.communityEyebrow} title={t.communityTitle} items={COMMUNITY} t={t} lang={lang} onPreview={setPreview} community/>
      <section className="contact-section" id="contact" aria-labelledby="contact-title"><AmbientDots/><div className="shell contact-layout"><div><SectionMark>{t.contactEyebrow}</SectionMark><h2 id="contact-title">{t.contactA}<br/><em>{t.contactB}</em></h2><p className="v4-contact-intro">{t.contactText}</p><button type="button" className="primary-action v4-contact-cta" onClick={()=>setContactOpen(true)}>{lang==='id'?'Kirim pesan':'Send me a message'}<InterfaceIcon kind="message"/></button></div><div className="contact-right"><External href={LINKEDIN} className="contact-big-link v2-contact-link"><span className="v2-contact-label"><ContactMark type="linkedin"/><span>{t.contactLink}</span></span></External><External href={GITHUB} className="contact-big-link v2-contact-link"><span className="v2-contact-label"><ContactMark type="github"/><span>GitHub</span></span></External><a href={`mailto:${EMAIL}`} className="contact-big-link v2-email v2-contact-link"><span className="v2-contact-label"><ContactMark type="email"/><span>{EMAIL}</span></span><Arrow diagonal size={22}/></a>{cvAvailable && <a className="contact-big-link" href={cvUrl} download>{t.cv}<Arrow diagonal size={22}/></a>}</div></div></section>
    </main><footer className="footer shell"><span>© {new Date().getFullYear()} Nadila Eriani Afsri</span><span>{t.footerNote}</span><DecorativeMotionControl lang={lang}/><a href="#top">{t.backTop}<Arrow diagonal size={13}/></a></footer>
    {contactOpen && <ContactSheet lang={lang} onClose={closeContact}/>}
    {preview && (preview.document?<DocumentLightbox key={preview.image} preview={preview} t={t} lang={lang} onClose={closePreview}/>:<ImagePreview key={preview.image} preview={preview} t={t} lang={lang} onClose={closePreview}/>)}
  </>;
}
