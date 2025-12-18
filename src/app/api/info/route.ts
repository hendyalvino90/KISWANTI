import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  try {
    const companyInfo = {
      name: "KISWANTI",
      tagline: "Warung Makan & Minuman",
      description: "Warung makan dan minuman favorit di Jatiyoso, Karanganyar dengan menu variatif dan harga terjangkau.",
      address: {
        street: "BLIMBING, Desa/Kelurahan Jatiyoso",
        district: "Kec. Jatiyoso",
        regency: "Kab. Karanganyar",
        province: "Provinsi Jawa Tengah",
        postalCode: "57785"
      },
      contact: {
        phone: "082312044648",
        email: "info@kiswanti.com",
        website: "kiswanti.com"
      },
      operatingHours: {
        weekdays: "06:00 - 22:00",
        weekends: "06:00 - 23:00",
        holidays: "07:00 - 22:00"
      },
      business: {
        type: "Perdagangan Eceran Kaki Lima",
        category: "Food & Beverage",
        services: [
          "Penjualan Makanan",
          "Penjualan Minuman",
          "Layanan Pesan Antar",
          "Makan di Tempat"
        ]
      },
      features: [
        {
          title: "Menu Variatif",
          description: "Berbagai pilihan makanan dan minuman dengan cita rasa yang lezat",
          icon: "utensils"
        },
        {
          title: "Kualitas Terjamin",
          description: "Bahan segar dan higienis untuk setiap menu yang kami sajikan",
          icon: "star"
        },
        {
          title: "Harga Terjangkau",
          description: "Nikmati makanan enak dengan harga yang ramah di kantong",
          icon: "shopping-cart"
        }
      ],
      menu: {
        makanan: [
          { name: "Nasi Goreng", price: "Rp 15.000", rating: 4.8 },
          { name: "Mie Ayam", price: "Rp 12.000", rating: 4.7 },
          { name: "Soto Ayam", price: "Rp 13.000", rating: 4.9 },
          { name: "Bakso", price: "Rp 10.000", rating: 4.6 }
        ],
        minuman: [
          { name: "Es Teh Manis", price: "Rp 4.000", rating: 4.8 },
          { name: "Es Jeruk", price: "Rp 5.000", rating: 4.7 },
          { name: "Kopi Hitam", price: "Rp 3.000", rating: 4.5 },
          { name: "Air Mineral", price: "Rp 2.000", rating: 4.9 }
        ],
        jajanan: [
          { name: "Gorengan", price: "Rp 1.000", rating: 4.6 },
          { name: "Kerupuk", price: "Rp 5.000", rating: 4.7 },
          { name: "Buah Potong", price: "Rp 8.000", rating: 4.8 },
          { name: "Cilok", price: "Rp 6.000", rating: 4.5 }
        ]
      },
      social: {
        facebook: "https://facebook.com/kiswanti",
        instagram: "https://instagram.com/kiswanti",
        whatsapp: "https://wa.me/6282312044648"
      },
      seo: {
        title: "KISWANTI - Warung Makan & Minuman di Jatiyoso, Karanganyar",
        description: "Nikmati berbagai menu makanan dan minuman favorit di KISWANTI. Warung makan terpercaya di Jatiyoso, Karanganyar dengan harga terjangkau.",
        keywords: ["warung makan", "makanan enak", "minuman", "jatiyoso", "karanganyar", "kiswanti", "makanan murah"],
        author: "KISWANTI Team"
      }
    }

    return NextResponse.json({
      success: true,
      data: companyInfo,
      timestamp: new Date().toISOString()
    })

  } catch (error) {
    console.error('Error fetching company info:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Internal server error',
        message: 'Failed to fetch company information'
      },
      { status: 500 }
    )
  }
}