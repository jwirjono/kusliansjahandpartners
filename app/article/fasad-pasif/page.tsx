import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { title, summary, cover, alt } from '../feature';

export const metadata = {
  title: title + ' | Kusliansjah and Partners',
  description: summary,
  openGraph: { type: 'article', title, description: summary },
};

const costs = [
  ['Investasi tambahan', 'Rp0', 'Rp40.000.000', 'Tambah Rp40.000.000'],
  ['Listrik AC per bulan', '720 kWh', '420 kWh', 'Hemat 300 kWh'],
  ['Tagihan AC per bulan', 'Rp1.152.000', 'Rp672.000', 'Hemat Rp480.000'],
  ['Tagihan AC per tahun', 'Rp13.824.000', 'Rp8.064.000', 'Hemat Rp5.760.000'],
  ['Servis AC per tahun', 'Rp1.800.000', 'Rp1.200.000', 'Hemat Rp600.000'],
  ['10 tahun, biaya tetap', 'Rp156.240.000', 'Rp132.640.000', 'Hemat Rp23.600.000'],
  ['10 tahun, kenaikan 3% per tahun', '≈ Rp179.112.000', '≈ Rp146.201.000', 'Hemat ≈ Rp32.910.000'],
  ['Titik impas', '—', 'Sekitar 6 tahun', '6,3 tahun jika biaya tetap'],
];

export default function Article() {
  return (
    <article lang="id" className="mx-auto max-w-6xl px-6 pt-32 pb-24 md:px-12">
      <header className="max-w-4xl">
        <Link href="/article" className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-primary hover:underline">
          <ArrowLeft size={16} /> ARTICLE
        </Link>
        <h1 className="mt-8 text-4xl font-bold tracking-tighter text-balance md:text-7xl">{title}</h1>
        <p className="mt-6 max-w-3xl text-xl leading-relaxed text-slate-600">{summary}</p>
        <p className="mt-6 text-sm font-semibold text-primary">Kusliansjah and Partners</p>
      </header>
      <figure className="mt-10">
        <Image src={cover} alt={alt} className="w-full" />
        <figcaption className="mt-3 text-sm text-slate-600">BP House, Dago Asri · Ilustrasi proyek. Simulasi biaya di bawah menggunakan rumah hipotetis.</figcaption>
      </figure>

      <div className="mt-14 text-lg leading-[1.85] text-slate-800 [&>p]:mx-auto [&>p]:mb-6 [&>p]:max-w-3xl [&>h2]:mx-auto [&>h2]:mt-14 [&>h2]:mb-5 [&>h2]:max-w-3xl [&>h2]:text-3xl [&>h2]:font-bold [&>h2]:tracking-tight [&>h2]:text-balance [&>h2]:text-black">
        <h2>Mengapa rumah masih panas setelah matahari terbenam?</h2>
        <p>Pukul lima sore, matahari sudah menghilang di balik rumah tetangga. Namun, dinding kamar yang menghadap barat masih hangat saat disentuh. Panas yang diserap dinding sepanjang sore perlahan mengalir ke dalam kamar, tepat ketika keluarga pulang dan ingin beristirahat.</p>
        <p>Di permukiman padat, aspal, beton, dan atap menyerap lalu melepaskan kembali panas matahari. Sedikitnya pohon mengurangi tempat berteduh dan pendinginan melalui penguapan. Fenomena <a className="text-primary underline" href="https://www.epa.gov/heatislands/what-are-heat-islands">pulau bahang perkotaan</a> ini dapat membuat lingkungan sekitar rumah tetap hangat hingga malam.</p>
        <p>Di rumah dengan kaca lebar tanpa peneduh, sinar matahari sore juga langsung mengenai lantai dan perabot. Menutup jendela dan menyalakan AC memang membantu mendinginkan ruangan, tetapi AC harus membuang panas yang sudah telanjur masuk. Desain fasad memberi kita kesempatan untuk mencegat sebagian panas itu di luar.</p>

        <h2>Ke mana udara di kamar tertutup pergi?</h2>
        <p>AC <em>split</em> rumah tangga umumnya mendinginkan dan mengedarkan kembali udara di dalam kamar. Ketika dua orang tidur semalaman di kamar tertutup dengan sedikit pertukaran udara, kadar CO₂ dari pernapasan mereka dapat meningkat. Senyawa yang dilepaskan perabot dan produk pembersih juga bisa terakumulasi meski suhu kamar terasa nyaman.</p>
        <p>Untuk menjaga <a className="text-primary underline" href="https://www.epa.gov/indoor-air-quality-iaq/improving-indoor-air-quality">kualitas udara dalam ruang</a>, kurangi sumber polutan dan sediakan jalur pertukaran udara. Manfaatkan pagi yang sejuk untuk membuka jendela jika udara luar bersih. Bila jalan di depan rumah sedang penuh asap kendaraan, pertimbangkan bukaan ke sisi yang lebih bersih atau ventilasi mekanis dengan penyaringan yang sesuai. Periksa juga sumber kelembapan dan rawat filter AC secara berkala.</p>

        <h2>Tiga cara mengurangi panas di kavling sempit</h2>
        <p><strong>1. Bayangi kaca sebelum matahari mengenainya.</strong> Perhatikan batas bayangan di jendela pada pukul tiga dan lima sore. Saat matahari rendah di barat, sinarnya bisa lewat di bawah tritisan horizontal. Kisi vertikal yang dimiringkan mengikuti arah datangnya sinar atau lapisan kedua berupa roster terakota dapat melindungi kaca sambil tetap meneruskan cahaya tidak langsung. Uji sudut dan jarak kisi agar pandangan dari dalam tetap leluasa.</p>
        <p><strong>2. Periksa ruang di atas plafon.</strong> Jika kamar lantai dua lebih gerah daripada ruang di bawahnya, periksa susunan atap. Permukaan luar yang memantulkan lebih banyak sinar matahari mengurangi panas yang diserap. Insulasi memperlambat perpindahan panas ke plafon. Pada atap dengan rongga berventilasi, rencanakan jalur udara dari tepi bawah hingga dekat bubungan dan lindungi bukaannya dari tampias.</p>
        <p><strong>3. Beri udara jalan keluar.</strong> Pada kavling yang diapit dua rumah, teras teduh dan taman dalam bisa menjadi dua ujung jalur ventilasi silang. Telusuri jalur itu di denah. Apakah aliran udara masih bisa melewati ruang duduk ketika pintu kamar ditutup?</p>
        <p>Bukaan tinggi di atas tangga dapat membantu udara hangat keluar ketika udara dalam lebih panas daripada udara luar. Bukaan rendah memasok udara pengganti. Kekuatan efek cerobong ini bergantung pada beda suhu dan ketinggian bukaan. Saat udara luar panas dan lembap, kipas atau AC mungkin tetap diperlukan.</p>

        <h2>Berapa biaya yang bisa dihemat dalam sepuluh tahun?</h2>
        <p>Ketika anggaran konstruksi mengetat, kisi fasad dan insulasi atap sering menjadi calon penghematan. Untuk menilai konsekuensinya, bandingkan biaya tambahan saat membangun (<em>CapEx</em>) dengan tagihan listrik dan servis AC selama rumah dihuni (<em>OpEx</em>).</p>
        <p>Ambil contoh rumah dua lantai seluas 140 m² yang menghadap barat dan memakai tiga AC. Kita asumsikan biaya tambahan Rp40 juta untuk peneduh, insulasi, dan perbaikan jalur ventilasi. Dengan tarif ilustratif Rp1.600/kWh, bagaimana hasilnya jika pemakaian ketiga AC turun dari 24 menjadi 14 kWh sehari selama 30 hari per bulan?</p>
        <div role="region" aria-label="Perbandingan biaya, geser untuk melihat semua kolom" tabIndex={0} className="my-8 overflow-x-auto">
          <table className="w-full min-w-[800px] text-left text-sm leading-relaxed tabular-nums [&_th]:p-4 [&_td]:p-4">
            <caption className="pb-4 text-left font-semibold">Simulasi biaya AC rumah 140 m² <span className="block font-normal md:hidden">Geser tabel ke samping untuk melihat seluruh kolom.</span></caption>
            <thead className="bg-primary text-white">
              <tr>{['Komponen', 'Minim peneduh dan insulasi', 'Fasad pasif', 'Selisih atau dampak'].map(label => <th key={label} scope="col">{label}</th>)}</tr>
            </thead>
            <tbody>
              {costs.map(([label, base, passive, difference]) => (
                <tr key={label} className="border-b border-slate-200 even:bg-slate-50">
                  <th scope="row">{label}</th><td>{base}</td><td>{passive}</td><td className="font-semibold text-primary">{difference}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm leading-relaxed text-slate-600">Total mencakup investasi tambahan, listrik AC, dan servis. Pada skenario kenaikan 3%, biaya listrik dan servis naik setiap tahun mulai tahun kedua. Angka dibulatkan secara terpisah. Perhitungan ini mengabaikan nilai waktu uang, biaya perawatan fasad, dan penggantian perangkat.</p>
        <p>Dengan biaya tetap, penghematan listrik dan servis mencapai Rp6,36 juta per tahun. Investasi Rp40 juta kembali dalam sekitar 6,3 tahun. Setelah sepuluh tahun, <strong>penghematan bersih mencapai Rp23,6 juta</strong>. Jika kedua biaya naik 3% per tahun, titik impas tercapai menjelang akhir tahun keenam dan penghematan bersih menjadi sekitar Rp32,91 juta.</p>
        <p>Angka yang paling penting untuk diuji adalah penurunan pemakaian AC. Jika penghematannya hanya 150 kWh per bulan dan selisih servis tetap Rp600 ribu per tahun, penghematan tahunan menjadi Rp3,48 juta. Dengan tarif tetap, waktu pengembalian memanjang menjadi sekitar 11,5 tahun. Gunakan tarif pada tagihan Anda dan sesuaikan jam penggunaan AC, efisiensi unit, serta harga material setempat.</p>

        <h2>Mulai dari bayangan di jendela</h2>
        <p>Di Kusliansjah and Partners, kami memulai pembahasan fasad dengan melihat bagaimana penghuni memakai ruang sepanjang hari. Jika ruang keluarga paling sering dipakai selepas pukul empat, periksa dulu apakah sinar sore jatuh tepat di sofa. Dari situ, arsitek dapat menguji kedalaman tritisan, sudut kisi, dan posisi bukaan sejak tahap sketsa.</p>
        <p>Sebelum menyetujui tampak depan, mintalah gambar bayangan pada jam terpanas dan potongan yang memperlihatkan jalur udara dari teras hingga atap. Dua gambar ini membantu keluarga memutuskan bagian mana yang layak dipertahankan ketika anggaran harus dikurangi.</p>
      </div>
    </article>
  );
}
