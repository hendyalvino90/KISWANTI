'use client'

import { useState } from 'react'
import { Phone, Mail, MapPin, Clock, Star, ShoppingCart, Coffee, Utensils } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

export default function Home() {
  const [activeMenu, setActiveMenu] = useState('makanan')

  const menuCategories = [
    { id: 'makanan', name: 'Makanan', icon: Utensils },
    { id: 'minuman', name: 'Minuman', icon: Coffee },
    { id: 'jajanan', name: 'Jajanan', icon: ShoppingCart }
  ]

  const products = {
    makanan: [
      { name: 'Nasi Goreng', price: 'Rp 15.000', rating: 4.8 },
      { name: 'Mie Ayam', price: 'Rp 12.000', rating: 4.7 },
      { name: 'Soto Ayam', price: 'Rp 13.000', rating: 4.9 },
      { name: 'Bakso', price: 'Rp 10.000', rating: 4.6 }
    ],
    minuman: [
      { name: 'Es Teh Manis', price: 'Rp 4.000', rating: 4.8 },
      { name: 'Es Jeruk', price: 'Rp 5.000', rating: 4.7 },
      { name: 'Kopi Hitam', price: 'Rp 3.000', rating: 4.5 },
      { name: 'Air Mineral', price: 'Rp 2.000', rating: 4.9 }
    ],
    jajanan: [
      { name: 'Gorengan', price: 'Rp 1.000', rating: 4.6 },
      { name: 'Kerupuk', price: 'Rp 5.000', rating: 4.7 },
      { name: 'Buah Potong', price: 'Rp 8.000', rating: 4.8 },
      { name: 'Cilok', price: 'Rp 6.000', rating: 4.5 }
    ]
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-red-50 to-yellow-50">
      {/* Header */}
      <header className="bg-white shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <img 
                src="/logo.png" 
                alt="KISWANTI Logo" 
                className="w-12 h-12 rounded-lg object-cover"
              />
              <div>
                <h1 className="text-2xl font-bold text-orange-600">KISWANTI</h1>
                <p className="text-sm text-gray-600">Warung Makan & Minuman</p>
              </div>
            </div>
            <nav className="hidden md:flex space-x-6">
              <a href="#beranda" className="text-gray-700 hover:text-orange-600 transition-colors">Beranda</a>
              <a href="#menu" className="text-gray-700 hover:text-orange-600 transition-colors">Menu</a>
              <a href="#kontak" className="text-gray-700 hover:text-orange-600 transition-colors">Kontak</a>
              <a href="/privacy" className="text-gray-700 hover:text-orange-600 transition-colors">Privacy</a>
              <a href="/terms" className="text-gray-700 hover:text-orange-600 transition-colors">Terms</a>
            </nav>
            <Button className="bg-orange-600 hover:bg-orange-700">
              <Phone className="w-4 h-4 mr-2" />
              0823-1204-4648
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="beranda" className="py-20 px-4">
        <div className="container mx-auto text-center">
          <div className="mb-8">
            <h2 className="text-5xl font-bold text-gray-800 mb-4">
              Selamat Datang di <span className="text-orange-600">KISWANTI</span>
            </h2>
            <p className="text-xl text-gray-600 mb-6">
              Warung makan dan minuman favorit di Jatiyoso, Karanganyar
            </p>
            <div className="flex flex-wrap justify-center gap-4 mb-8">
              <div className="bg-white rounded-lg shadow-md p-4 flex items-center space-x-2">
                <Clock className="w-5 h-5 text-orange-600" />
                <span className="text-gray-700">Buka: 06:00 - 22:00</span>
              </div>
              <div className="bg-white rounded-lg shadow-md p-4 flex items-center space-x-2">
                <MapPin className="w-5 h-5 text-orange-600" />
                <span className="text-gray-700">Jatiyoso, Karanganyar</span>
              </div>
              <div className="bg-white rounded-lg shadow-md p-4 flex items-center space-x-2">
                <Star className="w-5 h-5 text-yellow-500" />
                <span className="text-gray-700">4.8/5.0 Rating</span>
              </div>
            </div>
          </div>
          
          <div className="relative mx-auto max-w-4xl">
            <div className="bg-gradient-to-r from-orange-400 to-red-500 rounded-2xl p-8 text-white">
              <h3 className="text-3xl font-bold mb-4">Makanan Enak, Harga Terjangkau!</h3>
              <p className="text-lg mb-6">Nikmati berbagai menu makanan dan minuman favorit dengan cita rasa khas</p>
              <Button size="lg" className="bg-white text-orange-600 hover:bg-gray-100">
                Lihat Menu Kami
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto">
          <h3 className="text-3xl font-bold text-center text-gray-800 mb-12">Mengapa Memilih KISWANTI?</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center p-6 hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Utensils className="w-8 h-8 text-orange-600" />
              </div>
              <h4 className="text-xl font-semibold mb-2">Menu Variatif</h4>
              <p className="text-gray-600">Berbagai pilihan makanan dan minuman dengan cita rasa yang lezat</p>
            </Card>
            
            <Card className="text-center p-6 hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-green-600" />
              </div>
              <h4 className="text-xl font-semibold mb-2">Kualitas Terjamin</h4>
              <p className="text-gray-600">Bahan segar dan higienis untuk setiap menu yang kami sajikan</p>
            </Card>
            
            <Card className="text-center p-6 hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <ShoppingCart className="w-8 h-8 text-blue-600" />
              </div>
              <h4 className="text-xl font-semibold mb-2">Harga Terjangkau</h4>
              <p className="text-gray-600">Nikmati makanan enak dengan harga yang ramah di kantong</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="py-16 px-4">
        <div className="container mx-auto">
          <h3 className="text-3xl font-bold text-center text-gray-800 mb-12">Menu Kami</h3>
          
          {/* Category Tabs */}
          <div className="flex justify-center mb-8">
            <div className="bg-white rounded-lg shadow-md p-1 flex space-x-2">
              {menuCategories.map((category) => {
                const Icon = category.icon
                return (
                  <button
                    key={category.id}
                    onClick={() => setActiveMenu(category.id)}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-md transition-colors ${
                      activeMenu === category.id
                        ? 'bg-orange-600 text-white'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{category.name}</span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Products Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {products[activeMenu as keyof typeof products].map((product, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="h-48 bg-gradient-to-br from-orange-100 to-red-100 flex items-center justify-center">
                  <Utensils className="w-16 h-16 text-orange-600" />
                </div>
                <CardContent className="p-4">
                  <h4 className="font-semibold text-lg mb-2">{product.name}</h4>
                  <div className="flex items-center justify-between">
                    <span className="text-orange-600 font-bold">{product.price}</span>
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 text-yellow-500 fill-current" />
                      <span className="text-sm text-gray-600">{product.rating}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="kontak" className="py-16 px-4 bg-white">
        <div className="container mx-auto">
          <h3 className="text-3xl font-bold text-center text-gray-800 mb-12">Hubungi Kami</h3>
          <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            <div>
              <h4 className="text-xl font-semibold mb-6 text-orange-600">Informasi Kontak</h4>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Phone className="w-5 h-5 text-orange-600" />
                  <span>0823-1204-4648</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="w-5 h-5 text-orange-600" />
                  <span>info@kiswanti.com</span>
                </div>
                <div className="flex items-start space-x-3">
                  <MapPin className="w-5 h-5 text-orange-600 mt-1" />
                  <div>
                    <p>BLIMBING, Desa/Kelurahan Jatiyoso</p>
                    <p>Kec. Jatiyoso, Kab. Karanganyar</p>
                    <p>Provinsi Jawa Tengah</p>
                    <p>Kode Pos: 57785</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="text-xl font-semibold mb-6 text-orange-600">Jam Buka</h4>
              <div className="bg-orange-50 rounded-lg p-6">
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span>Senin - Jumat</span>
                    <span className="font-semibold">06:00 - 22:00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sabtu - Minggu</span>
                    <span className="font-semibold">06:00 - 23:00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Hari Libur</span>
                    <span className="font-semibold">07:00 - 22:00</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <img 
                  src="/logo.png" 
                  alt="KISWANTI Logo" 
                  className="w-10 h-10 rounded-lg object-cover"
                />
                <h3 className="text-xl font-bold text-orange-400">KISWANTI</h3>
              </div>
              <p className="text-gray-300">
                Warung makan dan minuman favorit di Jatiyoso dengan menu variatif dan harga terjangkau.
              </p>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4 text-orange-400">Menu Cepat</h4>
              <ul className="space-y-2">
                <li><a href="#beranda" className="text-gray-300 hover:text-orange-400 transition-colors">Beranda</a></li>
                <li><a href="#menu" className="text-gray-300 hover:text-orange-400 transition-colors">Menu</a></li>
                <li><a href="#kontak" className="text-gray-300 hover:text-orange-400 transition-colors">Kontak</a></li>
                <li><a href="/privacy" className="text-gray-300 hover:text-orange-400 transition-colors">Privacy Policy</a></li>
                <li><a href="/terms" className="text-gray-300 hover:text-orange-400 transition-colors">Terms & Conditions</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4 text-orange-400">Hubungi Kami</h4>
              <div className="space-y-2 text-gray-300">
                <p>📞 0823-1204-4648</p>
                <p>📧 info@kiswanti.com</p>
                <p>📍 Jatiyoso, Karanganyar</p>
                <p>🏷️ Kode Pos: 57785</p>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-700 mt-8 pt-8 text-center">
            <p className="text-gray-400">
              © 2024 KISWANTI. Hak Cipta Dilindungi. Dibuat dengan ❤️ untuk pelanggan setia kami.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}