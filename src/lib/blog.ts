import { Language } from "./translations";

export type BlogPost = {
    id: string;
    slug: string;
    title: { en: string; my: string };
    date: string;
    tags: { en: string[]; my: string[] };
    excerpt: { en: string; my: string };
    content: { en: string; my: string };
    image?: string;
    readingTime: number;
};

export const blogPosts: BlogPost[] = [
    {
        id: "01",
        slug: "street-photography-kl",
        title: {
            en: "Street Photography in Kuala Lumpur",
            my: "Fotografi Jalanan di Kuala Lumpur",
        },
        date: "2024.12.15",
        tags: {
            en: ["Photography", "Travel"],
            my: ["Fotografi", "Perjalanan"],
        },
        excerpt: {
            en: "Capturing the raw energy of urban life through my lens. A journey through Bukit Bintang at night.",
            my: "Menangkap tenaga mentah kehidupan bandar melalui lensa saya. Perjalanan melalui Bukit Bintang pada waktu malam.",
        },
        content: {
            en: `## The Night Comes Alive

There's something magical about Kuala Lumpur after dark. The neon lights reflect off wet pavement, street vendors set up their stalls, and the city transforms into a completely different world.

### My Setup

For this shoot, I kept it minimal:
- Sony A7III with a 35mm f/1.4 lens
- No flash - just available light
- Shooting in RAW for maximum flexibility

### Finding the Story

The key to street photography isn't just technical skill - it's about patience. I spent three hours walking through Bukit Bintang, waiting for those decisive moments.

The best shots came when I stopped looking for them. A vendor counting his earnings, a couple sharing a laugh, a lone figure silhouetted against a bright storefront.

### Post-Processing

I keep my edits minimal. A slight bump in contrast, some color grading to enhance the neon tones, and careful attention to shadows. The goal is to enhance what's already there, not to create something artificial.

### Final Thoughts

Street photography in KL is a constant reminder of why I love this craft. Every corner holds a potential story, and every night brings new opportunities.

---

*This post is a placeholder. Feel free to replace it with your own content by editing \`src/lib/blog.ts\`.*`,
            my: `## Malam Menghidupkan Segalanya

Ada sesuatu yang ajaib tentang Kuala Lumpur selepas gelap. Lampu neon memantul dari turapan basah, penjaja jalanan menyediakan gerai mereka, dan bandar berubah menjadi dunia yang berbeza sepenuhnya.

### Peralatan Saya

Untuk sesi ini, saya menggunakan peralatan minimum:
- Sony A7III dengan lensa 35mm f/1.4
- Tiada denyar - hanya cahaya sedia ada
- Mengambil gambar dalam RAW untuk fleksibiliti maksimum

### Mencari Cerita

Kunci kepada fotografi jalanan bukan hanya kemahiran teknikal - ia tentang kesabaran. Saya menghabiskan tiga jam berjalan melalui Bukit Bintang, menunggu detik-detik yang menentukan.

Gambar terbaik datang apabila saya berhenti mencarinya. Seorang penjaja mengira pendapatannya, sepasang kekasih berkongsi tawa, seorang figure bersendirian bersilhouette dengan kedai terang.

### Pasca-Pemprosesan

Saya mengekalkan suntingan saya minimum. Sedikit peningkatan kontras, beberapa penggredan warna untuk meningkatkan nada neon, dan perhatian teliti kepada bayang-bayang.

### Pemikiran Akhir

Fotografi jalanan di KL adalah peringatan berterusan mengapa saya menyukai seni ini. Setiap sudut menyimpan potensi cerita, dan setiap malam membawa peluang baru.

---

*Post ini adalah placeholder. Sila gantikan dengan kandungan anda sendiri dengan mengedit \`src/lib/blog.ts\`.*`,
        },
        image: "https://images.unsplash.com/photo-1542332213-31f87348057f?q=80&w=1470&auto=format&fit=crop",
        readingTime: 4,
    },
    {
        id: "02",
        slug: "minimalist-video-editing",
        title: {
            en: "Minimalist Video Editing Workflow",
            my: "Aliran Kerja Penyuntingan Video Minimalis",
        },
        date: "2024.11.20",
        tags: {
            en: ["Videography", "Workflow"],
            my: ["Videografi", "Aliran Kerja"],
        },
        excerpt: {
            en: "How I use DaVinci Resolve to create cinematic experiences with maximum efficiency.",
            my: "Bagaimana saya menggunakan DaVinci Resolve untuk mencipta pengalaman sinematik dengan kecekapan maksimum.",
        },
        content: {
            en: `## Less Is More

When I first started video editing, I thought more effects meant better videos. I was wrong. The best edits are often the ones you don't notice.

### My Workflow

1. **Import & Organize** - Everything goes into bins by type
2. **Assembly Cut** - Just get the story down, no effects
3. **Rough Cut** - Timing and pacing
4. **Fine Cut** - Polish the transitions
5. **Color & Sound** - Final touches

### Tools I Use

- **DaVinci Resolve** - Free and incredibly powerful
- **Keyboard shortcuts** - Speed is everything
- **Dual monitors** - Timeline on one, preview on another

### The 24-Hour Rule

I never export a final video the same day I finish editing. Fresh eyes catch mistakes that tired eyes miss. Take a break, come back, and you'll see things you didn't before.

### Color Grading Tips

Keep it subtle. A good grade enhances the mood without screaming "look at me!" I use LUTs as starting points, never as final looks.

---

*This post is a placeholder. Feel free to replace it with your own content by editing \`src/lib/blog.ts\`.*`,
            my: `## Kurang Adalah Lebih

Ketika saya mula mengedit video, saya fikir lebih banyak kesan bermakna video yang lebih baik. Saya salah. Suntingan terbaik selalunya adalah yang tidak anda perasan.

### Aliran Kerja Saya

1. **Import & Susun** - Semuanya masuk ke dalam bin mengikut jenis
2. **Assembly Cut** - Hanya letakkan cerita, tiada kesan
3. **Rough Cut** - Masa dan rentak
4. **Fine Cut** - Poles transisi
5. **Warna & Bunyi** - Sentuhan akhir

### Alat Yang Saya Gunakan

- **DaVinci Resolve** - Percuma dan sangat berkuasa
- **Pintasan papan kekunci** - Kelajuan adalah segalanya
- **Dwi monitor** - Timeline pada satu, pratonton pada yang lain

### Peraturan 24-Jam

Saya tidak pernah eksport video akhir pada hari yang sama saya selesai mengedit. Mata segar menangkap kesilapan yang mata penat terlepas.

### Tips Penggredan Warna

Kekalkan ia halus. Gred yang baik meningkatkan mood tanpa menjerit "lihat saya!"

---

*Post ini adalah placeholder. Sila gantikan dengan kandungan anda sendiri dengan mengedit \`src/lib/blog.ts\`.*`,
        },
        image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?q=80&w=1470&auto=format&fit=crop",
        readingTime: 3,
    },
    {
        id: "03",
        slug: "chasing-shadows-tokyo",
        title: {
            en: "Chasing Shadows in Tokyo",
            my: "Mengejar Bayang di Tokyo",
        },
        date: "2024.10.05",
        tags: {
            en: ["Photography", "Travel", "Life"],
            my: ["Fotografi", "Perjalanan", "Kehidupan"],
        },
        excerpt: {
            en: "The silence between the crowds. Finding peace in the world's busiest metropolis.",
            my: "Kesunyian di antara orang ramai. Mencari ketenangan di metropolis tersibuk di dunia.",
        },
        content: {
            en: `## 4AM in Shibuya

The crossing is empty. Just me, my camera, and the glow of a thousand screens. This is the Tokyo they don't show you in travel guides.

### Why I Travel Alone

Solo travel forces you to be present. No conversations to distract you, no compromises on where to go next. Just you and the city, having a silent dialogue.

### The Golden Hours

In Tokyo, I discovered two golden hours:
- **4-6 AM** - The city between sleep and wake
- **11 PM - 1 AM** - When the salarymen go home and the night owls emerge

### What I Learned

Tokyo taught me that stillness exists even in chaos. You just have to know where to look. A quiet shrine hidden between skyscrapers, an elderly couple sharing a bench in a busy station, a cat sleeping on a vending machine.

### Camera Settings

For night shots in Tokyo:
- ISO 3200-6400 (modern cameras handle this well)
- f/1.4 to f/2.0 for that dreamy bokeh
- 1/60s minimum to freeze movement

### The Photo That Got Away

There's always one. For me, it was a silhouette of a woman with a traditional umbrella, framed perfectly against a neon backdrop. I hesitated for one second. She was gone.

That's street photography. You win some, you lose some.

---

*This post is a placeholder. Feel free to replace it with your own content by editing \`src/lib/blog.ts\`.*`,
            my: `## 4 Pagi di Shibuya

Persimpangan kosong. Hanya saya, kamera saya, dan cahaya seribu skrin. Inilah Tokyo yang mereka tidak tunjukkan dalam panduan perjalanan.

### Mengapa Saya Bermusafir Sendiri

Perjalanan solo memaksa anda untuk hadir sepenuhnya. Tiada perbualan untuk mengalih perhatian anda, tiada kompromi tentang ke mana hendak pergi seterusnya. Hanya anda dan bandar, berdialog senyap.

### Waktu Emas

Di Tokyo, saya menemui dua waktu emas:
- **4-6 pagi** - Bandar antara tidur dan bangun
- **11 malam - 1 pagi** - Apabila pekerja gaji pulang dan burung hantu malam muncul

### Apa Yang Saya Pelajari

Tokyo mengajar saya bahawa ketenangan wujud walaupun dalam kekacauan. Anda hanya perlu tahu di mana hendak mencari. Kuil senyap tersembunyi antara pencakar langit, pasangan warga emas berkongsi bangku di stesen sibuk, kucing tidur di atas mesin layan diri.

### Tetapan Kamera

Untuk gambar malam di Tokyo:
- ISO 3200-6400
- f/1.4 hingga f/2.0 untuk bokeh yang indah
- 1/60s minimum untuk membekukan pergerakan

### Foto Yang Terlepas

Sentiasa ada satu. Bagi saya, ia adalah siluet seorang wanita dengan payung tradisional, dibingkai sempurna dengan latar belakang neon. Saya ragu-ragu selama satu saat. Dia hilang.

Itulah fotografi jalanan. Kadang menang, kadang kalah.

---

*Post ini adalah placeholder. Sila gantikan dengan kandungan anda sendiri dengan mengedit \`src/lib/blog.ts\`.*`,
        },
        image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?q=80&w=1494&auto=format&fit=crop",
        readingTime: 5,
    },
];

// Helper to get localized blog post
export function getLocalizedBlogPost(post: BlogPost, language: Language) {
    return {
        id: post.id,
        slug: post.slug,
        title: post.title[language],
        date: post.date,
        tags: post.tags[language],
        excerpt: post.excerpt[language],
        content: post.content[language],
        image: post.image,
        readingTime: post.readingTime,
    };
}

// Helper to find post by slug
export function getPostBySlug(slug: string): BlogPost | undefined {
    return blogPosts.find(post => post.slug === slug);
}
