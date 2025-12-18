'use client'

import { FileText, AlertCircle, CheckCircle, Scale } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import Link from 'next/link'

export default function TermsAndConditions() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50">
      {/* Header */}
      <header className="bg-white shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <img 
                src="/logo.png" 
                alt="KISWANTI Logo" 
                className="w-10 h-10 rounded-lg object-cover"
              />
              <div>
                <h1 className="text-xl font-bold text-orange-600">KISWANTI</h1>
                <p className="text-sm text-gray-600">Syarat & Ketentuan</p>
              </div>
            </div>
            <nav className="flex space-x-4">
              <Link href="/" className="text-gray-700 hover:text-orange-600 transition-colors">Beranda</Link>
              <Link href="/privacy" className="text-gray-700 hover:text-orange-600 transition-colors">Privacy</Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12 max-w-4xl">
        <div className="text-center mb-12">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <FileText className="w-10 h-10 text-green-600" />
          </div>
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Syarat & Ketentuan</h1>
          <p className="text-lg text-gray-600">
            Syarat dan ketentuan penggunaan layanan KISWANTI
          </p>
        </div>

        {/* Terms Cards */}
        <div className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <AlertCircle className="w-5 h-5 text-orange-600" />
                <span>Persetujuan Syarat</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4">
                Dengan menggunakan layanan KISWANTI, Anda menyatakan bahwa:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2">
                <li>Anda telah membaca, memahami, dan menyetujui semua syarat dan ketentuan ini</li>
                <li>Anda berusia minimal 18 tahun atau memiliki izin orang tua/wali</li>
                <li>Anda memiliki kapasitas hukum untuk membuat perjanjian yang mengikat</li>
                <li>Informasi yang Anda berikan adalah akurat dan lengkap</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <span>Layanan Kami</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-semibold text-gray-800 mb-2">Deskripsi Layanan</h3>
                <p className="text-gray-600">
                  KISWANTI menyediakan layanan:
                </p>
                <ul className="list-disc list-inside text-gray-600 space-y-1 mt-2">
                  <li>Penjualan makanan dan minuman</li>
                  <li>Pesanan online (jika tersedia)</li>
                  <li>Layanan pengiriman (jika tersedia)</li>
                  <li>Informasi menu dan harga</li>
                  <li>Layanan pelanggan</li>
                </ul>
              </div>
              
              <div>
                <h3 className="font-semibold text-gray-800 mb-2">Ketersediaan Layanan</h3>
                <p className="text-gray-600">
                  Layanan kami tersedia sesuai jam operasional:
                </p>
                <ul className="list-disc list-inside text-gray-600 space-y-1 mt-2">
                  <li>Senin - Jumat: 06:00 - 22:00 WIB</li>
                  <li>Sabtu - Minggu: 06:00 - 23:00 WIB</li>
                  <li>Hari Libur: 07:00 - 22:00 WIB</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Scale className="w-5 h-5 text-blue-600" />
                <span>Hak dan Kewajiban Pelanggan</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-semibold text-gray-800 mb-2">Hak Pelanggan</h3>
                <ul className="list-disc list-inside text-gray-600 space-y-1">
                  <li>Mendapatkan produk yang sesuai dengan pesanan</li>
                  <li>Mendapatkan informasi yang akurat tentang menu dan harga</li>
                  <li>Mengajukan keluhan jika produk tidak sesuai</li>
                  <li>Mendapatkan pelayanan yang ramah dan profesional</li>
                  <li>Membatalkan pesanan sebelum diproses (jika memungkinkan)</li>
                </ul>
              </div>
              
              <div>
                <h3 className="font-semibold text-gray-800 mb-2">Kewajiban Pelanggan</h3>
                <ul className="list-disc list-inside text-gray-600 space-y-1">
                  <li>Memberikan informasi yang benar dan akurat</li>
                  <li>Melakukan pembayaran sesuai harga yang ditetapkan</li>
                  <li>Memperlakukan staf dengan sopan dan hormat</li>
                  <li>Mematuhi aturan dan kebijakan yang berlaku</li>
                  <li>Tidak melakukan tindakan yang merugikan bisnis kami</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-gray-800">Pemesanan dan Pembayaran</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-semibold text-gray-800 mb-2">Proses Pemesanan</h3>
                <ul className="list-disc list-inside text-gray-600 space-y-1">
                  <li>Pesanan dapat dibeli langsung di lokasi</li>
                  <li>Pesanan online memerlukan konfirmasi staf kami</li>
                  <li>Kami berhak menolak pesanan jika kapasitas penuh</li>
                  <li>Perubahan pesanan dapat dilakukan sebelum proses memasak</li>
                </ul>
              </div>
              
              <div>
                <h3 className="font-semibold text-gray-800 mb-2">Metode Pembayaran</h3>
                <ul className="list-disc list-inside text-gray-600 space-y-1">
                  <li>Tunai (Cash)</li>
                  <li>Transfer Bank (jika tersedia)</li>
                  <li>E-Wallet (jika tersedia)</li>
                  <li>Pembayaran harus lunas saat menerima pesanan</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-gray-800">Kebijakan Pengembalian</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-600">
                Pengembalian dana atau penggantian produk dapat dilakukan jika:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2">
                <li>Produk yang diterima tidak sesuai pesanan</li>
                <li>Produk mengandung bahan alergen yang tidak diinformasikan</li>
                <li>Kualitas produk tidak memenuhi standar kami</li>
                <li>Ada kesalahan dari pihak kami dalam pemrosesan pesanan</li>
              </ul>
              <p className="text-gray-600">
                Klaim pengembalian harus diajukan maksimal 1 jam setelah penerimaan produk.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-gray-800">Batasan Tanggung Jawab</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4">
                KISWANTI tidak bertanggung jawab atas:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2">
                <li>Kerugian yang timbul dari penggunaan layanan yang tidak sesuai</li>
                <li>Alergi atau reaksi kesehatan akibat konsumsi produk</li>
                <li>Keterlambatan pengiriman karena faktor eksternal</li>
                <li>Kerusakan produk akibat penanganan yang salah oleh pelanggan</li>
                <li>Kehilangan data atau informasi selama transaksi online</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-gray-800">Kekayaan Intelektual</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4">
                Semua konten di website dan materi promosi KISWANTI dilindungi oleh hukum kekayaan intelektual:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2">
                <li>Nama "KISWANTI" adalah merek dagang terdaftar</li>
                <li>Logo, desain, dan foto adalah hak cipta kami</li>
                <li>Menu dan resep adalah rahasia dagang</li>
                <li>Dilarang menyalin atau menggunakan tanpa izin tertulis</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-gray-800">Privasi dan Keamanan</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">
                Kami berkomitmen melindungi privasi dan keamanan data pelanggan sesuai dengan 
                Kebijakan Privasi kami. Data pribadi akan digunakan hanya untuk tujuan yang 
                telah disetujui dan tidak akan dibagikan kepada pihak ketiga tanpa persetujuan.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-gray-800">Perubahan Syarat dan Ketentuan</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">
                KISWANTI berhak mengubah syarat dan ketentuan ini kapan saja. Perubahan akan 
                diberitahukan melalui website atau media komunikasi lainnya. Penggunaan 
                layanan setelah perubahan berarti Anda menyetujui syarat yang baru.
              </p>
              <p className="text-gray-600 mt-2">
                Syarat dan ketentuan ini terakhir diperbarui pada {new Date().toLocaleDateString('id-ID')}.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-orange-50 border-orange-200">
            <CardHeader>
              <CardTitle className="text-orange-800">Kontak dan Dispute Resolution</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 mb-4">
                Jika Anda memiliki pertanyaan atau perselisihan mengenai syarat dan ketentuan ini:
              </p>
              <div className="space-y-2 text-gray-700">
                <p><strong>Email:</strong> legal@kiswanti.com</p>
                <p><strong>Telepon:</strong> 0823-1204-4648</p>
                <p><strong>Alamat:</strong> BLIMBING, Desa Jatiyoso, Kec. Jatiyoso, 
                   Kab. Karanganyar, Provinsi Jawa Tengah, Kode Pos 57785</p>
              </div>
              <p className="text-gray-700 mt-4">
                Semua perselisihan akan diselesaikan secara musyawarah terlebih dahulu. 
                Jika tidak mencapai kesepakatan, penyelesaian akan dilakukan melalui 
                peradilan yang berwenang di wilayah Kabupaten Karanganyar.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Action Button */}
        <div className="text-center mt-12">
          <Link href="/">
            <Button size="lg" className="bg-orange-600 hover:bg-orange-700">
              Kembali ke Beranda
            </Button>
          </Link>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8 px-4 mt-16">
        <div className="container mx-auto text-center">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <img 
              src="/logo.png" 
              alt="KISWANTI Logo" 
              className="w-8 h-8 rounded-lg object-cover"
            />
            <h3 className="text-lg font-bold text-orange-400">KISWANTI</h3>
          </div>
          <p className="text-gray-400 mb-4">
            © 2024 KISWANTI. Hak Cipta Dilindungi.
          </p>
          <div className="flex justify-center space-x-4 text-sm">
            <Link href="/" className="text-gray-400 hover:text-orange-400 transition-colors">Beranda</Link>
            <Link href="/privacy" className="text-gray-400 hover:text-orange-400 transition-colors">Privacy</Link>
            <Link href="/terms" className="text-gray-400 hover:text-orange-400 transition-colors">Terms</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}