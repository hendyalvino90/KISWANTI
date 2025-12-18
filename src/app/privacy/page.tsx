'use client'

import { Shield, Eye, Lock, UserCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import Link from 'next/link'

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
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
                <p className="text-sm text-gray-600">Privacy Policy</p>
              </div>
            </div>
            <nav className="flex space-x-4">
              <Link href="/" className="text-gray-700 hover:text-orange-600 transition-colors">Beranda</Link>
              <Link href="/terms" className="text-gray-700 hover:text-orange-600 transition-colors">Terms</Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12 max-w-4xl">
        <div className="text-center mb-12">
          <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Shield className="w-10 h-10 text-blue-600" />
          </div>
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Kebijakan Privasi</h1>
          <p className="text-lg text-gray-600">
            KISWANTI berkomitmen untuk melindungi privasi dan keamanan data pelanggan kami
          </p>
        </div>

        {/* Privacy Cards */}
        <div className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Eye className="w-5 h-5 text-blue-600" />
                <span>Data yang Kami Kumpulkan</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-semibold text-gray-800 mb-2">Informasi Pribadi</h3>
                <ul className="list-disc list-inside text-gray-600 space-y-1">
                  <li>Nama lengkap</li>
                  <li>Nomor telepon</li>
                  <li>Alamat email (jika ada)</li>
                  <li>Alamat pengiriman</li>
                </ul>
              </div>
              
              <div>
                <h3 className="font-semibold text-gray-800 mb-2">Informasi Transaksi</h3>
                <ul className="list-disc list-inside text-gray-600 space-y-1">
                  <li>Riwayat pesanan</li>
                  <li>Menu yang dipesan</li>
                  <li>Metode pembayaran</li>
                  <li>Waktu dan tanggal transaksi</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Lock className="w-5 h-5 text-green-600" />
                <span>Keamanan Data</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-600">
                Kami melindungi data Anda dengan berbagai cara:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2">
                <li>Enkripsi data saat transmisi dan penyimpanan</li>
                <li>Akses terbatas hanya untuk staf yang berwenang</li>
                <li>Server yang aman dan terlindungi</li>
                <li>Backup data rutin untuk mencegah kehilangan</li>
                <li>Update keamanan sistem secara berkala</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <UserCheck className="w-5 h-5 text-purple-600" />
                <span>Hak Anda Sebagai Pelanggan</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-600">
                Sebagai pelanggan KISWANTI, Anda memiliki hak:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2">
                <li><strong>Mengakses data</strong> - Meminta salinan data pribadi yang kami simpan</li>
                <li><strong>Memperbaiki data</strong> - Mengoreksi data yang tidak akurat</li>
                <li><strong>Menghapus data</strong> - Meminta penghapusan data pribadi</li>
                <li><strong>Membatasi pengolahan</strong> - Membatasi cara kami menggunakan data Anda</li>
                <li><strong>Menolak pemasaran</strong> - Menolak komunikasi pemasaran dari kami</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-gray-800">Penggunaan Data</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-600">
                Kami menggunakan data Anda untuk:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2">
                <li>Memproses pesanan dan pembayaran</li>
                <li>Meningkatkan layanan dan menu kami</li>
                <li>Mengirimkan informasi promosi (dengan persetujuan)</li>
                <li>Memberikan layanan pelanggan yang lebih baik</li>
                <li>Memenuhi kewajiban hukum dan perpajakan</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-gray-800">Berbagi Data dengan Pihak Ketiga</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-600">
                Kami tidak menjual atau menyewakan data pribadi Anda kepada pihak ketiga. 
                Data hanya akan dibagikan dalam keadaan berikut:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2">
                <li>Dengan persetujuan eksplisit dari Anda</li>
                <li>Untuk memenuhi kewajiban hukum</li>
                <li>Dengan penyedia layanan pembayaran yang tepercaya</li>
                <li>Dengan mitra pengiriman (jika diperlukan)</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-gray-800">Kebijakan Cookies</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-600">
                Website kami menggunakan cookies untuk:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2">
                <li>Mengingat preferensi Anda</li>
                <li>Meningkatkan pengalaman browsing</li>
                <li>Menganalisis traffic website</li>
                <li>Menyimpan item di keranjang belanja</li>
              </ul>
              <p className="text-gray-600">
                Anda dapat menonaktifkan cookies melalui pengaturan browser Anda.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-gray-800">Perubahan Kebijakan</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">
                KISWANTI berhak mengubah kebijakan privasi ini dari waktu ke waktu. 
                Perubahan akan diberitahukan melalui website atau kontak yang tersedia. 
                Kebijakan ini terakhir diperbarui pada {new Date().toLocaleDateString('id-ID')}.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-orange-50 border-orange-200">
            <CardHeader>
              <CardTitle className="text-orange-800">Hubungi Kami</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 mb-4">
                Jika Anda memiliki pertanyaan tentang kebijakan privasi kami, 
                silakan hubungi:
              </p>
              <div className="space-y-2 text-gray-700">
                <p><strong>Email:</strong> privacy@kiswanti.com</p>
                <p><strong>Telepon:</strong> 0823-1204-4648</p>
                <p><strong>Alamat:</strong> BLIMBING, Desa Jatiyoso, Kec. Jatiyoso, 
                   Kab. Karanganyar, Provinsi Jawa Tengah, Kode Pos 57785</p>
              </div>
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