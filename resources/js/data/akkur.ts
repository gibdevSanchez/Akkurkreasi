export interface HeroPaperCard {
    id: string;
    title: string;
    image: string;
    aspect: number;
    anchorX: number;
    anchorY: number;
    anchorZ: number;
    rotZ: number;
    depthFactor: number;
}

export interface FocusServiceItem {
    index: string;
    title: string;
    description: string;
    image: string;
}

export interface HomeSolutionItem {
    index: string;
    title: string;
    description: string;
}

export interface AboutBusinessGroup {
    index: string;
    title: string;
    items: string[];
}

export interface ServiceBusinessItem {
    index: string;
    title: string;
    description: string;
}

export interface TrainingProgram {
    id: string;
    index: string;
    title: string;
    image: string;
}

export interface CompanyValue {
    letter: string;
    word: string;
    description: string;
}

export interface AdvantageItem {
    index: string;
    title: string;
    description: string;
}

export interface GalleryPhoto {
    id: string;
    title: string;
    image: string;
    alt: string;
}

export const GLOBAL_COPY = {
    companyLegal: 'PT. Akkur Kreasi Indonesia',
    companyName: 'Akkur Kreasi Indonesia',
    footerTagline: 'Integrated Technology and Human Resources Solutions',
    footerCompanyHeading: 'Company',
    footerContactHeading: 'Hubungi kami',
    footerAddress:
        'Gedung Arva, Lt. 3, Jl. R.P. Soeroso No. 40 BC, RT.2/RW.2, Gondangdia, Kec. Menteng, Kota Jakarta Pusat, Daerah Khusus Ibukota Jakarta 10350',
    contactPageAddress:
        'Gedung Arva, Lt. 3, Jl. R.P. Soeroso No. 40 BC, RT.2/RW.2, Gondangdia, Kec. Menteng, Kota Jakarta Pusat, Daerah Khusus Ibukota Jakarta 10350',
    emailDisplay: 'akkur.kreasi@gmail.com',
    emailMailto:
        'mailto:kreasiindonesia@akkurkreasi.com?subject=Konsultasi%20Layanan%20Akkur%20Kreasi%20Indonesia',
    phoneOffice: '021 390 5967',
    phoneMobile: '0812 9881 9679',
    whatsappUrl:
        'https://wa.me/6281298819679?text=Halo%20Akkur%20Kreasi%20Indonesia,%20saya%20ingin%20menanyakan%20layanan.',
    copyright:
        'Copyright © 2026 Akkur Kreasi Indonesia | Powered by Akkur Kreasi Indonesia',
} as const;

export const CTA_BANNER_COPY = {
    heading: 'Mulai Konsultasi dengan Kami',
    description:
        'Kami siap membantu organisasi Anda dalam pengembangan teknologi informasi dan peningkatan kompetensi SDM. Hubungi kami untuk berdiskusi mengenai kebutuhan dan solusi yang tepat.',
    buttonLabel: 'Hubungi kami',
} as const;

export const HOME_COPY = {
    seoTitle: 'Konsultan IT dan Pengembangan SDM - Akkur Kreasi Indonesia',
    heroEyebrow: 'Mitra Strategis Transformasi Digital',
    heroHeading: 'Solusi Terintegrasi Teknologi dan Pengembangan SDM',
    heroDescription:
        'Menghadirkan layanan konsultasi, pengembangan sistem informasi, dan peningkatan kompetensi SDM yang selaras dengan kebutuhan organisasi, regulasi, serta dinamika transformasi digital yang terus berkembang.',
    heroCta: 'Mulai Konsultasi',
    solutionsHeading: 'Solusi yang Kami Tawarkan',
    solutionsDescription:
        'Kami menyediakan berbagai layanan untuk mendukung pengembangan SDM, pemanfaatan teknologi informasi, serta peningkatan kinerja organisasi.',
    solutionsCta: 'Lihat Semua Layanan →',
    focusHeading: 'Fokus Layanan Kami',
    focusDescription:
        'Kami berfokus pada pengembangan solusi teknologi informasi dan peningkatan kompetensi sumber daya manusia untuk mendukung transformasi digital serta peningkatan kinerja organisasi secara berkelanjutan.',
    focusCta: 'Kenal Kami Lebih Dekat',
    trainingHeading: 'Kegiatan Pelatihan',
    trainingDescription:
        'Dokumentasi kegiatan pelatihan dan program pengembangan kapasitas yang kami selenggarakan untuk mendukung peningkatan kompetensi SDM dan kinerja organisasi.',
} as const;

export const HERO_PAPER_CARDS: HeroPaperCard[] = [
    {
        id: 'hero-1',
        title: 'Transformasi Digital',
        image: '/images/akkur/services/transformasi-digital.jpg',
        aspect: 1.32,
        anchorX: -0.78,
        anchorY: 0.44,
        anchorZ: -0.25,
        rotZ: -0.09,
        depthFactor: 1.05,
    },
    {
        id: 'hero-2',
        title: 'Pengembangan Sistem Informasi',
        image: '/images/akkur/services/sistem-informasi.jpg',
        aspect: 1.32,
        anchorX: 0.78,
        anchorY: 0.42,
        anchorZ: -0.15,
        rotZ: 0.08,
        depthFactor: 1.15,
    },
    {
        id: 'hero-3',
        title: 'Penguatan Tata Kelola Organisasi',
        image: '/images/akkur/services/tata-kelola.jpg',
        aspect: 1.32,
        anchorX: -0.84,
        anchorY: -0.34,
        anchorZ: 0.1,
        rotZ: 0.07,
        depthFactor: 1.25,
    },
    {
        id: 'hero-4',
        title: 'Pengembangan Kompetensi SDM',
        image: '/images/akkur/services/kompetensi-sdm.jpg',
        aspect: 1.32,
        anchorX: 0.84,
        anchorY: -0.36,
        anchorZ: 0.05,
        rotZ: -0.08,
        depthFactor: 1.18,
    },
    {
        id: 'hero-5',
        title: 'Pelatihan Video AI',
        image: '/images/akkur/gallery/training-1.jpeg',
        aspect: 1.45,
        anchorX: -0.34,
        anchorY: -0.68,
        anchorZ: -0.45,
        rotZ: -0.05,
        depthFactor: 0.9,
    },
    {
        id: 'hero-6',
        title: 'Pelatihan Video AI',
        image: '/images/akkur/gallery/training-2.jpeg',
        aspect: 1.45,
        anchorX: 0.36,
        anchorY: -0.66,
        anchorZ: -0.38,
        rotZ: 0.06,
        depthFactor: 0.95,
    },
];

export const HOME_SOLUTIONS: HomeSolutionItem[] = [
    {
        index: '01',
        title: 'Teknologi Informasi',
        description:
            'Kami menyediakan solusi teknologi informasi yang dirancang untuk membantu organisasi meningkatkan efisiensi operasional, integrasi sistem, serta pengelolaan data yang lebih efektif. Layanan kami mencakup pengembangan sistem, konsultasi teknologi, hingga implementasi dan pemeliharaan sistem untuk mendukung transformasi digital organisasi.',
    },
    {
        index: '02',
        title: 'Pengembangan Sumber Daya Manusia',
        description:
            'Program pengembangan sumber daya manusia yang berfokus pada peningkatan kompetensi, kinerja, dan profesionalitas individu maupun tim. Melalui pelatihan, asesmen kompetensi, serta konsultasi manajemen SDM, kami membantu organisasi membangun SDM yang adaptif, unggul, dan siap menghadapi tantangan bisnis.',
    },
];

export const FOCUS_SERVICES: FocusServiceItem[] = [
    {
        index: '01',
        title: 'Transformasi Digital',
        description:
            'Pendampingan strategis untuk membantu organisasi mengadopsi teknologi digital guna meningkatkan efisiensi, transparansi, dan kualitas layanan.',
        image: '/images/akkur/services/transformasi-digital.jpg',
    },
    {
        index: '02',
        title: 'Pengembangan Sistem Informasi',
        description:
            'Perancangan dan pengembangan sistem informasi yang terintegrasi untuk mendukung pengelolaan data dan proses bisnis organisasi.',
        image: '/images/akkur/services/sistem-informasi.jpg',
    },
    {
        index: '03',
        title: 'Penguatan Tata Kelola Organisasi',
        description:
            'Pendekatan konsultatif untuk membantu organisasi memperkuat tata kelola, proses kerja, serta manajemen kinerja.',
        image: '/images/akkur/services/tata-kelola.jpg',
    },
    {
        index: '04',
        title: 'Pengembangan Kompetensi SDM',
        description:
            'Program pelatihan, asesmen, dan pengembangan kapasitas SDM untuk meningkatkan profesionalitas dan kesiapan menghadapi perubahan.',
        image: '/images/akkur/services/kompetensi-sdm.jpg',
    },
];

export const HOME_TRAINING_PHOTOS: GalleryPhoto[] = [
    {
        id: 'home-training-1',
        title: 'Pelatihan Video AI',
        image: '/images/akkur/gallery/training-1.jpeg',
        alt: 'Pelatihan Video AI 1',
    },
    {
        id: 'home-training-2',
        title: 'Pelatihan Video AI',
        image: '/images/akkur/gallery/training-2.jpeg',
        alt: 'Pelatihan Video AI 2',
    },
    {
        id: 'home-training-3',
        title: 'Pelatihan Video AI',
        image: '/images/akkur/gallery/training-3.jpeg',
        alt: 'Pelatihan Video AI 3',
    },
];

export const ABOUT_COPY = {
    seoTitle: 'About - Akkur Kreasi Indonesia',
    heading: 'Tentang Kami',
    intro: 'PT. Akkur Kreasi Indonesia merupakan perusahaan yang bergerak di bidang Teknologi Informasi dan Pengembangan Sumber Daya Manusia. Kami menghadirkan layanan profesional yang sistematis dan terukur untuk membantu organisasi meningkatkan kinerja dan daya saing secara berkelanjutan.',
    whoWeAreHeading: 'Siapa Kami',
    whoWeAreDescription:
        'Kami adalah perusahaan konsultan yang berkomitmen menghadirkan solusi berbasis teknologi dan penguatan kompetensi SDM. Dengan pendekatan strategis dan berbasis kebutuhan klien, kami memastikan setiap layanan memberikan nilai tambah yang nyata.',
    visionMissionHeading: 'Visi & Misi',
    visionMissionDescription:
        'Menjadi perusahaan terpercaya dalam penyediaan solusi terintegrasi di bidang teknologi informasi dan pengembangan sumber daya manusia yang mendukung peningkatan kinerja organisasi secara berkelanjutan, melalui layanan konsultasi, pengembangan sistem informasi, serta program peningkatan kompetensi SDM yang efektif, adaptif, dan berorientasi pada hasil.',
    businessFieldsHeading: 'Bidang Usaha',
    valuesHeading: 'Nilai Perusahaan',
    advantagesHeading: 'Keunggulan Kami',
    advantagesIntro:
        'Komitmen kami terhadap kualitas, profesionalisme, dan keberlanjutan menjadi dasar dalam setiap layanan yang kami berikan.',
} as const;

export const ABOUT_BUSINESS_GROUPS: AboutBusinessGroup[] = [
    {
        index: '01',
        title: 'Solusi Teknologi Informasi',
        items: [
            'Pengembangan Sistem Informasi',
            'Konsultasi Teknologi Informasi',
            'Implementasi dan Integrasi Sistem',
            'Pemeliharaan dan Dukungan Sistem',
        ],
    },
    {
        index: '02',
        title: 'Pengembangan Sumber Daya Manusia',
        items: [
            'Pelatihan dan Workshop',
            'Asesmen dan Evaluasi Kompetensi',
            'Konsultasi Manajemen SDM',
            'Program Pengembangan Kapasitas',
        ],
    },
];

export const COMPANY_VALUES: CompanyValue[] = [
    {
        letter: 'A',
        word: 'Adaptif',
        description:
            'Mampu menyesuaikan diri dengan dinamika teknologi, regulasi, dan kebutuhan organisasi secara cepat dan tepat.',
    },
    {
        letter: 'K',
        word: 'Kompeten',
        description:
            'Didukung oleh sumber daya manusia yang memiliki keahlian, pengalaman, dan komitmen terhadap kualitas kerja.',
    },
    {
        letter: 'K',
        word: 'Kolaboratif',
        description:
            'Membangun kemitraan yang sinergis dan saling mendukung untuk menghasilkan solusi yang optimal.',
    },
    {
        letter: 'U',
        word: 'Unggul',
        description:
            'Berorientasi pada standar layanan yang tinggi serta hasil kerja yang memberikan nilai tambah nyata.',
    },
    {
        letter: 'R',
        word: 'Responsif',
        description:
            'Tanggap terhadap kebutuhan klien dan perubahan lingkungan kerja dengan solusi yang solutif dan terukur.',
    },
];

export const COMPANY_ADVANTAGES: AdvantageItem[] = [
    {
        index: '01',
        title: 'Pendekatan Terintegrasi',
        description:
            'Mengintegrasikan solusi teknologi informasi dan pengembangan SDM dalam satu strategi yang selaras dan berkelanjutan.',
    },
    {
        index: '02',
        title: 'Berorientasi pada Kebutuhan Organisasi',
        description:
            'Setiap layanan dirancang berdasarkan analisis kebutuhan dan karakteristik klien.',
    },
    {
        index: '03',
        title: 'Tim Profesional & Kompeten',
        description:
            'Didukung oleh tenaga ahli berpengalaman dengan komitmen terhadap kualitas dan hasil kerja.',
    },
    {
        index: '04',
        title: 'Sistematis dan Terukur',
        description:
            'Seluruh tahapan kerja dilaksanakan secara terstruktur dengan indikator kinerja yang jelas.',
    },
    {
        index: '05',
        title: 'Adaptif terhadap Perubahan',
        description:
            'Mampu menyesuaikan diri dengan dinamika teknologi, regulasi, dan kebutuhan industri.',
    },
    {
        index: '06',
        title: 'Komitmen terhadap Kualitas',
        description:
            'Berorientasi pada standar layanan tinggi dan nilai tambah yang berkelanjutan.',
    },
];

export const SERVICES_COPY = {
    seoTitle: 'Services - Akkur Kreasi Indonesia',
    heading: 'Layanan Kami',
    intro: 'Kami menyediakan berbagai solusi profesional untuk mendukung pengembangan organisasi dan sumber daya manusia. Dengan pendekatan praktis, pengalaman industri, dan fasilitas yang mendukung, kami siap membantu meningkatkan kompetensi, produktivitas, serta kualitas kinerja secara berkelanjutan.',
    businessFieldsHeading: 'Bidang Usaha',
    trainingProgramsHeading: 'Program Pelatihan',
    trainingRoomsHeading: 'Ruang Pelatihan',
} as const;

export const SERVICE_BUSINESS_ITEMS: ServiceBusinessItem[] = [
    {
        index: '01',
        title: 'Pelatihan & Workshop',
        description:
            'Kami menyelenggarakan pelatihan berbasis kompetensi di bidang teknologi informasi dan pengembangan SDM dengan pendekatan praktis, interaktif, dan aplikatif sesuai kebutuhan organisasi.',
    },
    {
        index: '02',
        title: 'Asesmen & Evaluasi Kompetensi',
        description:
            'Layanan asesmen dan evaluasi dirancang untuk mengukur tingkat kompetensi individu maupun tim secara objektif, sebagai dasar pengembangan dan peningkatan kinerja.',
    },
    {
        index: '03',
        title: 'Konsultasi Manajemen SDM',
        description:
            'Kami membantu organisasi dalam merancang strategi pengelolaan SDM yang efektif, mulai dari perencanaan, pengembangan, hingga optimalisasi kinerja.',
    },
    {
        index: '04',
        title: 'Pengembangan Kapasitas',
        description:
            'Program pengembangan kapasitas difokuskan pada peningkatan keterampilan, produktivitas, dan daya saing melalui pendekatan yang terstruktur dan berkelanjutan.',
    },
    {
        index: '05',
        title: 'Pengembangan Sistem Informasi',
        description:
            'Kami mengembangkan sistem informasi yang terintegrasi, scalable, dan sesuai kebutuhan bisnis untuk mendukung efisiensi serta transformasi digital organisasi.',
    },
    {
        index: '06',
        title: 'Konsultasi Teknologi Informasi',
        description:
            'Memberikan pendampingan strategis dalam perencanaan dan implementasi solusi teknologi yang tepat guna dan berdampak nyata bagi pertumbuhan bisnis.',
    },
    {
        index: '07',
        title: 'Implementasi & Integrasi Sistem',
        description:
            'Layanan implementasi dan integrasi sistem memastikan seluruh aplikasi dan infrastruktur berjalan selaras, aman, dan optimal dalam satu ekosistem terhubung.',
    },
    {
        index: '08',
        title: 'Pemeliharaan & Dukungan Sistem',
        description:
            'Menyediakan layanan pemeliharaan dan dukungan teknis berkelanjutan untuk menjaga stabilitas, keamanan, dan performa sistem secara maksimal.',
    },
];

export const TRAINING_PROGRAMS: TrainingProgram[] = [
    {
        id: 'operating-system',
        index: '01',
        title: 'Operating system',
        image: '/images/akkur/programs/operating-system.png',
    },
    {
        id: 'networking',
        index: '02',
        title: 'NETWORKING',
        image: '/images/akkur/programs/networking.png',
    },
    {
        id: 'security',
        index: '03',
        title: 'SECURITY',
        image: '/images/akkur/programs/security.png',
    },
    {
        id: 'ec-council',
        index: '04',
        title: 'EC-COUNCIL',
        image: '/images/akkur/programs/ec-council.png',
    },
    {
        id: 'programming',
        index: '05',
        title: 'PROGRAMMING',
        image: '/images/akkur/programs/programming.png',
    },
    {
        id: 'database',
        index: '06',
        title: 'database',
        image: '/images/akkur/programs/database.png',
    },
    {
        id: 'design-multimedia',
        index: '07',
        title: 'DESIGN AND MULTIMEDIA',
        image: '/images/akkur/programs/design-multimedia.png',
    },
    {
        id: 'application',
        index: '08',
        title: 'APPLICATION',
        image: '/images/akkur/programs/application.png',
    },
    {
        id: 'filling-doc',
        index: '09',
        title: 'FILLING AND DOCUMENT MANAGEMENT',
        image: '/images/akkur/programs/filling-doc.png',
    },
    {
        id: 'it-management',
        index: '10',
        title: 'IT MANAGEMENT',
        image: '/images/akkur/programs/it-management.png',
    },
    {
        id: 'iso-training',
        index: '11',
        title: 'ISO TRAINING',
        image: '/images/akkur/programs/iso-training.png',
    },
    {
        id: 'organization-development',
        index: '12',
        title: 'ORGANIZATION AND DEVELOPMENT',
        image: '/images/akkur/programs/organization-development.png',
    },
    {
        id: 'outbound',
        index: '13',
        title: 'OUTBOUND',
        image: '/images/akkur/programs/outbound.png',
    },
    {
        id: 'new-training',
        index: '14',
        title: 'NEW TRAINING',
        image: '/images/akkur/programs/new-training.png',
    },
];

export const TRAINING_ROOM_PHOTOS: GalleryPhoto[] = [
    {
        id: 'room-1',
        title: 'Ruang Pelatihan',
        image: '/images/akkur/gallery/room-1.jpeg',
        alt: 'Ruang Pelatihan 1',
    },
    {
        id: 'room-2',
        title: 'Ruang Pelatihan',
        image: '/images/akkur/gallery/room-2.jpeg',
        alt: 'Ruang Pelatihan 2',
    },
    {
        id: 'room-3',
        title: 'Ruang Pelatihan',
        image: '/images/akkur/gallery/room-3.jpeg',
        alt: 'Ruang Pelatihan 3',
    },
    {
        id: 'room-4',
        title: 'Ruang Pelatihan',
        image: '/images/akkur/gallery/room-4.jpeg',
        alt: 'Ruang Pelatihan 4',
    },
];

export const CONTACT_COPY = {
    seoTitle: 'Contact - Akkur Kreasi Indonesia',
    heading: 'Hubungi Kami',
    intro: 'Tim kami siap membantu Anda dalam merancang solusi teknologi informasi dan pengembangan sumber daya manusia yang terintegrasi, terukur, dan berkelanjutan. Hubungi kami untuk konsultasi awal dan diskusikan kebutuhan organisasi Anda bersama tenaga ahli kami.',
    address:
        'Gedung Arva, Lt. 3, Jl. R.P. Soeroso No. 40 BC, RT.2/RW.2, Gondangdia, Kec. Menteng, Kota Jakarta Pusat, Daerah Khusus Ibukota Jakarta 10350',
    mapTitle: 'Lokasi Gedung Arva — PT. Akkur Kreasi Indonesia di Google Maps',
    mapEmbedUrl:
        'https://maps.google.com/maps?q=Gedung%20Arva%2C%20Jl.%20R.P.%20Soeroso%20No.%2040%20BC%2C%20Gondangdia%2C%20Menteng%2C%20Jakarta%20Pusat%2010350&t=&z=17&ie=UTF8&iwloc=&output=embed',
    mapExternalUrl:
        'https://www.google.com/maps/search/?api=1&query=Gedung+Arva,+Jl.+R.P.+Soeroso+No.+40+BC,+RT.2/RW.2,+Gondangdia,+Kec.+Menteng,+Kota+Jakarta+Pusat,+Daerah+Khusus+Ibukota+Jakarta+10350',
    phone: '0812 9881 9679',
    email: 'akkur.kreasi@gmail.com',
} as const;
