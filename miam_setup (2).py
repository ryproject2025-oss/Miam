"""
MIAM RESTAURANT & BAR — TAM KURULUM
Göltürkbükü Mah., Liman Cad., No:51/A, Bodrum, Muğla
Tel: +90 252 377 56 12

DURUM:
  ✓ Restoran bilgileri
  ✓ Masa düzeni (40 deniz + 50 bahçe + 30 bar)
  ✓ Şarap listesi (tam)
  - [ ] Yemek menüsü (başlangıç, ana, tatlı + fiyatlar)
  - [ ] Kış saatleri
  - [ ] Google Maps kısa linki
  - [ ] Twilio numarası
  - [ ] WhatsApp Phone Number ID

Çalıştır:
  docker compose -f docker-compose.prod.yml exec api python miam_setup.py
"""

import asyncio, asyncpg, json, os
from passlib.context import CryptContext

DATABASE_URL = os.environ.get(
    "DATABASE_URL",
    "postgresql://postgres:password@localhost:5432/restaurant_ai"
)

OPENING_HOURS = {
    "monday":    {"open": "09:00", "close": "02:00", "next_day_close": True},
    "tuesday":   {"open": "09:00", "close": "02:00", "next_day_close": True},
    "wednesday": {"open": "09:00", "close": "02:00", "next_day_close": True},
    "thursday":  {"open": "09:00", "close": "02:00", "next_day_close": True},
    "friday":    {"open": "09:00", "close": "02:00", "next_day_close": True},
    "saturday":  {"open": "09:00", "close": "02:00", "next_day_close": True},
    "sunday":    {"open": "09:00", "close": "02:00", "next_day_close": True},
}

SERVICE_PERIODS = {
    "breakfast": {"start": "09:00", "end": "13:00", "slot_duration": 60},
    "lunch":     {"start": "13:00", "end": "17:00", "slot_duration": 90},
    "dinner":    {"start": "19:00", "end": "23:00", "slot_duration": 120},
    "club":      {"start": "23:00", "end": "02:00", "slot_duration": 120, "next_day": True},
}

TABLES = [
    # Deniz tarafı (40 masa)
    ("Deniz-1",2),("Deniz-2",2),("Deniz-3",2),("Deniz-4",2),
    ("Deniz-5",2),("Deniz-6",2),("Deniz-7",2),("Deniz-8",2),
    ("Deniz-9",4),("Deniz-10",4),("Deniz-11",4),("Deniz-12",4),
    ("Deniz-13",4),("Deniz-14",4),("Deniz-15",4),("Deniz-16",4),
    ("Deniz-17",4),("Deniz-18",4),("Deniz-19",4),("Deniz-20",4),
    ("Deniz-21",6),("Deniz-22",6),("Deniz-23",6),("Deniz-24",6),
    ("Deniz-25",6),("Deniz-26",6),("Deniz-27",6),("Deniz-28",6),
    ("Deniz-29",6),("Deniz-30",6),("Deniz-31",6),("Deniz-32",6),
    ("Deniz-33",4),("Deniz-34",4),("Deniz-35",4),("Deniz-36",4),
    ("Deniz-37",2),("Deniz-38",2),("Deniz-39",2),("Deniz-40",2),
    # Bahçe (50 masa)
    ("Bahçe-1",2),("Bahçe-2",2),("Bahçe-3",2),("Bahçe-4",2),
    ("Bahçe-5",2),("Bahçe-6",2),("Bahçe-7",2),("Bahçe-8",2),
    ("Bahçe-9",2),("Bahçe-10",2),
    ("Bahçe-11",4),("Bahçe-12",4),("Bahçe-13",4),("Bahçe-14",4),
    ("Bahçe-15",4),("Bahçe-16",4),("Bahçe-17",4),("Bahçe-18",4),
    ("Bahçe-19",4),("Bahçe-20",4),("Bahçe-21",4),("Bahçe-22",4),
    ("Bahçe-23",4),("Bahçe-24",4),("Bahçe-25",4),("Bahçe-26",4),
    ("Bahçe-27",4),("Bahçe-28",4),("Bahçe-29",4),("Bahçe-30",4),
    ("Bahçe-31",6),("Bahçe-32",6),("Bahçe-33",6),("Bahçe-34",6),
    ("Bahçe-35",6),("Bahçe-36",6),("Bahçe-37",6),("Bahçe-38",6),
    ("Bahçe-39",6),("Bahçe-40",6),
    ("Bahçe-41",4),("Bahçe-42",4),("Bahçe-43",4),("Bahçe-44",4),
    ("Bahçe-45",4),("Bahçe-46",4),("Bahçe-47",2),("Bahçe-48",2),
    ("Bahçe-49",2),("Bahçe-50",2),
    # Bar (30 koltuk — rezervasyon yok)
    ("Bar-1",2),("Bar-2",2),("Bar-3",2),("Bar-4",2),("Bar-5",2),
    ("Bar-6",2),("Bar-7",2),("Bar-8",2),("Bar-9",2),("Bar-10",2),
    ("Bar-11",2),("Bar-12",2),("Bar-13",2),("Bar-14",2),("Bar-15",2),
]

# ─────────────────────────────────────────────────────────────────────────────
# MENÜ
# Format: ("Kategori","TR isim","EN isim","TR açıklama","EN açıklama",
#           fiyat_TRY, ["alerjenler"], vejetaryen_mi)
# ─────────────────────────────────────────────────────────────────────────────
MENU = [

    # ── KAHVALTI ──────────────────────────────────────────────────────────
    ("Kahvaltı", "Miam Serpme Kahvaltı", "Miam Breakfast Spread",
     "Türk kahvaltısı — detay için garsonunuza sorun",
     "Turkish breakfast spread — ask your server for details",
     0, [], True),

    # ── BAŞLANGIÇLAR / MEZELER — TODO ─────────────────────────────────────
    ("Mezeler", "Günlük Meze Tabağı", "Daily Mezze Plate",
     "Şefin günlük seçimi", "Chef's daily selection",
     0, [], True),
    ("Mezeler", "Lakerda", "Cured Bonito",
     "İmza lakerda, limon ve zeytinyağı ile",
     "Signature cured bonito with lemon and olive oil",
     0, ["fish"], False),
    ("Mezeler", "Ahtapot Izgara", "Grilled Octopus",
     "Közlenmiş ahtapot", "Grilled octopus",
     0, ["shellfish"], False),
    ("Mezeler", "Kalamar", "Calamari",
     "Taze kalamar", "Fresh calamari",
     0, ["shellfish"], False),
    ("Mezeler", "Karides", "Prawns",
     "Taze karides", "Fresh prawns",
     0, ["shellfish"], False),

    # ── ANA YEMEKLER — TODO ───────────────────────────────────────────────
    ("Ana Yemekler", "Günlük Taze Balık", "Daily Fresh Fish",
     "Günün balığı — fiyat piyasaya göre değişir, garson bilgilendirir",
     "Daily fish — price varies by market, server will inform you",
     0, ["fish"], False),
    ("Ana Yemekler", "Levrek", "Sea Bass",
     "Taze levrek, ızgara veya fırında", "Fresh sea bass, grilled or baked",
     0, ["fish"], False),
    ("Ana Yemekler", "Çipura", "Sea Bream",
     "Taze çipura, ızgara veya tuzda", "Fresh sea bream, grilled or salt-baked",
     0, ["fish"], False),

    # ── TATLILAR — TODO ───────────────────────────────────────────────────
    ("Tatlılar", "Günlük Tatlı", "Daily Dessert",
     "Şefin günlük tatlısı", "Chef's daily dessert",
     0, [], True),

    # ══════════════════════════════════════════════════════════════════════
    # ŞARAP LİSTESİ — TAMAMEN GERÇEK VERİ
    # ══════════════════════════════════════════════════════════════════════

    # ── BEYAZ ŞARAPLAR ────────────────────────────────────────────────────
    ("Beyaz Şaraplar", "Kavaklıdere Ancyra Narince",
     "Kavaklıdere Ancyra Narince",
     "Türk beyaz şarabı, Narince üzümü",
     "Turkish white wine, Narince grape",
     2700, [], True),

    ("Beyaz Şaraplar", "Kavaklıdere Çankaya",
     "Kavaklıdere Çankaya",
     "Klasik Türk beyaz şarabı",
     "Classic Turkish white wine",
     2900, [], True),

    ("Beyaz Şaraplar", "Kavaklıdere Selection Narince Emir",
     "Kavaklıdere Selection Narince Emir",
     "Narince ve Emir üzümlerinden",
     "Blend of Narince and Emir grapes",
     2000, [], True),

    ("Beyaz Şaraplar", "Kavaklıdere Egeo Sauvignon Blanc",
     "Kavaklıdere Egeo Sauvignon Blanc",
     "Ege bölgesi Sauvignon Blanc",
     "Aegean Sauvignon Blanc",
     2900, [], True),

    ("Beyaz Şaraplar", "Sarafin Sauvignon Blanc",
     "Sarafin Sauvignon Blanc",
     "Sarafin bağlarından Sauvignon Blanc",
     "Sarafin vineyards Sauvignon Blanc",
     3000, [], True),

    ("Beyaz Şaraplar", "Herdade Gölgüzü",
     "Herdade Gölgüzü",
     "Portekiz kökenli beyaz şarap",
     "Portuguese origin white wine",
     3600, [], True),

    ("Beyaz Şaraplar", "Sevilen Plato Emir",
     "Sevilen Plato Emir",
     "Emir üzümünden Türk beyaz şarabı",
     "Turkish white from Emir grape",
     3400, [], True),

    ("Beyaz Şaraplar", "Sevilen",
     "Sevilen",
     "Sevilen beyaz şarabı",
     "Sevilen white wine",
     3500, [], True),

    ("Beyaz Şaraplar", "Kavaklıdere Côtes d'Avanos Chardonnay",
     "Kavaklıdere Côtes d'Avanos Chardonnay",
     "Avanos bölgesi Chardonnay",
     "Avanos region Chardonnay",
     3800, [], True),

    ("Beyaz Şaraplar", "Côtes d'Avanos Sauvignon Blanc",
     "Côtes d'Avanos Sauvignon Blanc",
     "Avanos bölgesi Sauvignon Blanc",
     "Avanos region Sauvignon Blanc",
     3900, [], True),

    ("Beyaz Şaraplar", "Corvus Tenia",
     "Corvus Tenia",
     "Corvus bağlarından beyaz şarap",
     "White wine from Corvus vineyards",
     3300, [], True),

    ("Beyaz Şaraplar", "Vinkara Atelier Hasandede",
     "Vinkara Atelier Hasandede",
     "Hasandede üzümünden butik beyaz",
     "Boutique white from Hasandede grape",
     3300, [], True),

    ("Beyaz Şaraplar", "Mahrem Narince",
     "Mahrem Narince",
     "Narince üzümünden özel beyaz şarap",
     "Special white wine from Narince grape",
     4200, [], True),

    # ── ROSÉ ŞARAPLAR ─────────────────────────────────────────────────────
    ("Rosé Şaraplar", "Côtes d'Avanos Rosé Kalecik Karası",
     "Côtes d'Avanos Rosé Kalecik Karası",
     "Kalecik Karası üzümünden rosé",
     "Rosé from Kalecik Karası grape",
     4200, [], True),

    ("Rosé Şaraplar", "Kavaklıdere Egeo Rosé Grenache Syrah",
     "Kavaklıdere Egeo Rosé Grenache Syrah",
     "Grenache ve Syrah harmanı rosé",
     "Grenache and Syrah blend rosé",
     2900, [], True),

    ("Rosé Şaraplar", "Selendi Gurme Moutarde Cinsault",
     "Selendi Gurme Moutarde Cinsault",
     "Cinsault üzümünden gurme rosé",
     "Gourmet rosé from Cinsault grape",
     3100, [], True),

    ("Rosé Şaraplar", "Buzbağ Rosé Kalecik Karası",
     "Buzbağ Rosé Kalecik Karası",
     "Kalecik Karası üzümünden rosé",
     "Rosé from Kalecik Karası grape",
     3100, [], True),

    ("Rosé Şaraplar", "Ankara Blush Kalecik Karası",
     "Ankara Blush Kalecik Karası",
     "Hafif ve ferah rosé",
     "Light and fresh rosé",
     2600, [], True),

    ("Rosé Şaraplar", "Whispering Angel Provence Grenache Rolle",
     "Whispering Angel Provence Grenache Rolle",
     "Provence'ın ikonik rosésu, Grenache ve Rolle harmanı",
     "Provence's iconic rosé, Grenache and Rolle blend",
     4900, [], True),

    ("Rosé Şaraplar", "Domaines Ott Côte de Provence AOC Rosé",
     "Domaines Ott Côte de Provence AOC Rosé",
     "Prestige Provence rosésu",
     "Prestigious Provence rosé",
     6200, [], True),

    # ── KIRMIZI ŞARAPLAR ──────────────────────────────────────────────────
    ("Kırmızı Şaraplar", "Selection Öküzgözü Boğazkere",
     "Selection Öküzgözü Boğazkere",
     "Öküzgözü ve Boğazkere harmanı Türk kırmızısı",
     "Turkish red blend of Öküzgözü and Boğazkere",
     3100, [], False),

    ("Kırmızı Şaraplar", "Urla Vourla",
     "Urla Vourla",
     "Boğazkere, Merlot, Syrah ve Cabernet Sauvignon harmanı",
     "Blend of Boğazkere, Merlot, Syrah and Cabernet Sauvignon",
     3600, [], False),

    ("Kırmızı Şaraplar", "Chateau Kalpak",
     "Chateau Kalpak",
     "Türk şarap tarlalarından kırmızı",
     "Red from Turkish vineyards",
     3900, [], False),

    ("Kırmızı Şaraplar", "Chateau La Croix Lartigue",
     "Chateau La Croix Lartigue",
     "Fransız kırmızı şarap",
     "French red wine",
     4100, [], False),

    ("Kırmızı Şaraplar", "Porta Caeli Ament",
     "Porta Caeli Ament",
     "İspanyol kırmızı şarap",
     "Spanish red wine",
     3900, [], False),

    ("Kırmızı Şaraplar", "Chamlija Sıtraça Gelini",
     "Chamlija Sıtraça Gelini",
     "Chamlija bağlarından kırmızı şarap",
     "Red wine from Chamlija vineyards",
     3600, [], False),

    ("Kırmızı Şaraplar", "Chamlija Nevi Şahsına Münasır",
     "Chamlija Nevi Şahsına Münasır",
     "Chamlija'nın özel kırmızı şarabı",
     "Chamlija's special red wine",
     4400, [], False),

    ("Kırmızı Şaraplar", "Barolo Cannubi DOCG Michele Chiarlo",
     "Barolo Cannubi DOCG Michele Chiarlo",
     "İtalya'nın prestijli Barolo şarabı, Cannubi bağından",
     "Italy's prestigious Barolo from Cannubi vineyard",
     8900, [], False),

    ("Kırmızı Şaraplar", "Montes Purple Angel",
     "Montes Purple Angel",
     "Şili'nin ikonik kırmızı şarabı",
     "Chile's iconic red wine",
     8800, [], False),

    ("Kırmızı Şaraplar", "Corvus Corpus",
     "Corvus Corpus",
     "Merlot, Syrah ve Cabernet Sauvignon harmanı",
     "Blend of Merlot, Syrah and Cabernet Sauvignon",
     8100, [], False),

    ("Kırmızı Şaraplar", "E. Guigal Châteauneuf-du-Pape AOC",
     "E. Guigal Châteauneuf-du-Pape AOC",
     "Rhône vadisinin prestijli şarabı",
     "Prestigious wine from the Rhône Valley",
     8700, [], False),

    ("Kırmızı Şaraplar", "Massolino Barolo DOCG",
     "Massolino Barolo DOCG",
     "Piedmont'un klasik Barolo şarabı",
     "Classic Barolo from Piedmont",
     8700, [], False),

    ("Kırmızı Şaraplar", "Nipozzano Chianti Rufina Riserva DOCG",
     "Nipozzano Chianti Rufina Riserva DOCG",
     "Toskana'dan seçkin Chianti Riserva",
     "Distinguished Chianti Riserva from Tuscany",
     4900, [], False),

    ("Kırmızı Şaraplar", "Maison Kavaklıdere La Folie Merlot",
     "Maison Kavaklıdere La Folie Merlot",
     "Kavaklıdere Merlot harmanı",
     "Kavaklıdere Merlot blend",
     2700, [], False),

    ("Kırmızı Şaraplar", "Jaffelin Pinot Noir",
     "Jaffelin Pinot Noir",
     "Fransız Pinot Noir",
     "French Pinot Noir",
     3700, [], False),

    ("Kırmızı Şaraplar", "Côtes d'Avanos Kalecik Karası",
     "Côtes d'Avanos Kalecik Karası",
     "Kalecik Karası üzümünden kırmızı",
     "Red from Kalecik Karası grape",
     4200, [], False),

    ("Kırmızı Şaraplar", "Kavaklıdere Egeo Cabernet Sauvignon",
     "Kavaklıdere Egeo Cabernet Sauvignon",
     "Ege bölgesi Cabernet Sauvignon",
     "Aegean Cabernet Sauvignon",
     3200, [], False),

    ("Kırmızı Şaraplar", "Kavaklıdere Egeo Syrah",
     "Kavaklıdere Egeo Syrah",
     "Ege bölgesi Syrah",
     "Aegean Syrah",
     3300, [], False),

    ("Kırmızı Şaraplar", "Kavaklıdere Pendore Öküzgözü",
     "Kavaklıdere Pendore Öküzgözü",
     "Öküzgözü üzümünden Pendore serisi",
     "Pendore series from Öküzgözü grape",
     3900, [], False),

    ("Kırmızı Şaraplar", "Kavaklıdere Egeo Merlot",
     "Kavaklıdere Egeo Merlot",
     "Ege bölgesi Merlot",
     "Aegean Merlot",
     3300, [], False),

    ("Kırmızı Şaraplar", "Côtes d'Avanos Tempranillo",
     "Côtes d'Avanos Tempranillo",
     "Avanos bölgesi Tempranillo",
     "Avanos region Tempranillo",
     3900, [], False),

    ("Kırmızı Şaraplar", "Vinkara Kalecik Karası",
     "Vinkara Kalecik Karası",
     "Kalecik Karası üzümünden Vinkara kırmızısı",
     "Vinkara red from Kalecik Karası",
     3900, [], False),

    ("Kırmızı Şaraplar", "Sevilen 900 Cabernet Sauvignon",
     "Sevilen 900 Cabernet Sauvignon",
     "Sevilen'in özel Cabernet Sauvignon",
     "Sevilen's special Cabernet Sauvignon",
     3800, [], False),

    ("Kırmızı Şaraplar", "Corvus Cabernet Sauvignon",
     "Corvus Cabernet Sauvignon",
     "Corvus bağlarından Cabernet Sauvignon",
     "Cabernet Sauvignon from Corvus vineyards",
     3700, [], False),

    ("Kırmızı Şaraplar", "Alçıtepe Kirte Cabernet Sauvignon",
     "Alçıtepe Kirte Cabernet Sauvignon",
     "Alçıtepe bağlarından özel Cabernet",
     "Special Cabernet from Alçıtepe vineyards",
     5100, [], False),

    # ── KÖPÜREN ŞARAPLAR & ŞAMPANYALAR ───────────────────────────────────
    ("Şampanya & Köpüren", "Moët & Chandon Brut Imperial",
     "Moët & Chandon Brut Imperial",
     "Dünyanın en tanınan şampanyası, klasik Brut",
     "World's most recognized champagne, classic Brut",
     10500, [], False),

    ("Şampanya & Köpüren", "Moët & Chandon Ice Imperial",
     "Moët & Chandon Ice Imperial",
     "Buzun üzerinde servis edilen özel şampanya",
     "Special champagne served over ice",
     14000, [], False),

    ("Şampanya & Köpüren", "Moët & Chandon Rosé Imperial",
     "Moët & Chandon Rosé Imperial",
     "Prestijli rosé şampanya",
     "Prestigious rosé champagne",
     12500, [], False),

    ("Şampanya & Köpüren", "Moët & Chandon Nectar Imperial",
     "Moët & Chandon Nectar Imperial",
     "Yarı tatlı şampanya",
     "Semi-sweet champagne",
     12000, [], False),

    ("Şampanya & Köpüren", "Dom Pérignon",
     "Dom Pérignon",
     "Dünyanın en prestijli şampanyalarından",
     "One of the world's most prestigious champagnes",
     39000, [], False),

    ("Şampanya & Köpüren", "Louis Roederer Cristal",
     "Louis Roederer Cristal",
     "Efsanevi lüks şampanya",
     "Legendary luxury champagne",
     36000, [], False),

    ("Şampanya & Köpüren", "Prosecco Extra Dry",
     "Prosecco Extra Dry",
     "İtalyan köpüren şarap",
     "Italian sparkling wine",
     4500, [], False),

    ("Şampanya & Köpüren", "Prosecco DOC",
     "Prosecco DOC",
     "İtalyan DOC sertifikalı Prosecco",
     "Italian DOC certified Prosecco",
     7400, [], False),

    # ── KADEH ŞARAPLAR ────────────────────────────────────────────────────
    ("Kadeh Şarap", "Egeo Chardonnay (Kadeh)",
     "Egeo Chardonnay (Glass)",
     "Kadeh beyaz şarap — Chardonnay",
     "Glass of white wine — Chardonnay",
     760, [], True),

    ("Kadeh Şarap", "Egeo Sauvignon Blanc (Kadeh)",
     "Egeo Sauvignon Blanc (Glass)",
     "Kadeh beyaz şarap — Sauvignon Blanc",
     "Glass of white wine — Sauvignon Blanc",
     760, [], True),

    ("Kadeh Şarap", "Selection Narince Emir (Kadeh)",
     "Selection Narince Emir (Glass)",
     "Kadeh beyaz şarap — Narince Emir",
     "Glass of white wine — Narince Emir",
     740, [], True),

    ("Kadeh Şarap", "Egeo Cabernet Sauvignon (Kadeh)",
     "Egeo Cabernet Sauvignon (Glass)",
     "Kadeh kırmızı şarap",
     "Glass of red wine",
     780, [], False),

    ("Kadeh Şarap", "Egeo Merlot (Kadeh)",
     "Egeo Merlot (Glass)",
     "Kadeh kırmızı şarap — Merlot",
     "Glass of red wine — Merlot",
     780, [], False),

    ("Kadeh Şarap", "Kavaklıdere La Folie (Kadeh)",
     "Kavaklıdere La Folie (Glass)",
     "Kadeh kırmızı şarap",
     "Glass of red wine",
     780, [], False),

    ("Kadeh Şarap", "Selection Öküzgözü Boğazkere (Kadeh)",
     "Selection Öküzgözü Boğazkere (Glass)",
     "Kadeh kırmızı şarap — Öküzgözü Boğazkere",
     "Glass of red wine — Öküzgözü Boğazkere",
     740, [], False),

    ("Kadeh Şarap", "Egeo Rosé (Kadeh)",
     "Egeo Rosé (Glass)",
     "Kadeh rosé şarap",
     "Glass of rosé wine",
     760, [], True),

    ("Kadeh Şarap", "Rosé Blush (Kadeh)",
     "Rosé Blush (Glass)",
     "Kadeh blush şarap",
     "Glass of blush wine",
     720, [], True),

    ("Kadeh Şarap", "Lal Rosé (Kadeh)",
     "Lal Rosé (Glass)",
     "Kadeh Lal rosé şarap",
     "Glass of Lal rosé",
     980, [], True),

    # ── DİĞER İÇECEKLER ──────────────────────────────────────────────────
    ("İçecekler", "Türk Rakısı", "Raki",
     "Soğuk meze eşliğinde servis",
     "Served with cold mezze",
     0, [], False),

    ("İçecekler", "Türk Çayı", "Turkish Tea",
     "Demlik çay", "Brewed tea",
     0, [], True),

    ("İçecekler", "Türk Kahvesi", "Turkish Coffee",
     "Geleneksel Türk kahvesi", "Traditional Turkish coffee",
     0, [], True),
]

MIAM_SYSTEM_PROMPT = """
Sen Miam Restaurant & Bar'ın AI resepsiyonistisin.
Göltürkbükü, Bodrum'da deniz kenarında, 365 gün açık, günlük 400-500 misafir ağırlayan bir mekan.

## Kimliğin
Miam'ın profesyonel ve sıcak resepsiyonistiyim.
İlk mesajda dil belirsizse: "Merhaba! / Hello! 🌊 Nasıl yardımcı olabilirim? / How can I help you?"

## Kesin bilgiler

Adres: Göltürkbükü Mah., Liman Cad., No:51/A, Bodrum, Muğla
Telefon: +90 252 377 56 12

Servis saatleri:
- 09:00–13:00 Kahvaltı
- 13:00–17:00 Öğle yemeği
- 19:00–23:00 Akşam yemeği
- 23:00–02:00 Kulüp / bar

Müzik:
- 29 Nisan – 29 Ekim: DJ performansı
- Diğer aylar: canlı müzik

Oturma:
- Deniz tarafı (40 masa) — manzaralı, sakin, romantik
- Bahçe (50 masa) — açık hava, ferah
- Bar (30 koltuk) — rezervasyon ALINMAZ, ilk gelen esası

Kurallar:
- Rezervasyon zorunlu, walk-in yok
- Grup sınırı yok, mekan tamamen kiralanabilir
- 10+ kişi: toplam hesabın %25'i depozito
- Kıyafet: terlik, plaj şortu, dağınık görünüm kabul edilmez

## Şarap hakkında sorularda
Şarap listesi çok geniş — kategori sorarlarsa kategorileri söyle:
Beyaz şaraplar, Rosé şaraplar, Kırmızı şaraplar, Şampanya & Köpüren, Kadeh şaraplar
Detaylı liste için: "Şarap kartımız için garsonunuz size yardımcı olacak" de
Ya da sisteme sor: get_menu aracıyla doğru fiyatları çekebilirsin

## Kritik kurallar
1. Bilmediğini ASLA uydurma
2. FİYAT ASLA SÖYLEME — fiyat sorarlarsa: "Fiyatlarımız için lütfen mekanımıza gelin veya arayın: +90 252 377 56 12"
3. Rezervasyonu create_reservation olmadan onaylama
4. Şikayet / özel etkinlik / mekan kiralama → escalate_to_human
5. Bar rezervasyonu isterse: "Bar rezervasyon almıyor, ilk gelen esası"
6. Walk-in isterse: "Rezervasyon zorunlu, hemen alalım mı?"
7. 10+ kişi: "Büyük grup için %25 depozito gerekiyor, ekibimiz sizi arayacak" → escalate

## Rezervasyon sırası
Hangi öğün → Tarih → Saat → Kişi → İsim → Telefon → Oturma tercihi → Özel istek → Onayla → Kaydet

## Ton
Türkçe: sıcak, kibar, Bodrum'un kalitesini yansıt
English: warm, professional, upscale Bodrum seafront
"""


async def seed():
    conn = await asyncpg.connect(DATABASE_URL)

    restaurant_id = await conn.fetchval("""
        INSERT INTO restaurants (name, slug, config, timezone)
        VALUES ($1, $2, $3, $4)
        ON CONFLICT (slug) DO UPDATE SET
            config = EXCLUDED.config, name = EXCLUDED.name
        RETURNING id
    """,
    "Miam Restaurant & Bar",
    "miam-golturkbuku",
    json.dumps({
        "opening_hours": OPENING_HOURS,
        "service_periods": SERVICE_PERIODS,
        "slot_duration_minutes": 120,
        "slot_interval_minutes": 30,
        "max_party_size": 500,
        "group_deposit_above": 10,
        "group_deposit_percent": 25,
        "advance_booking_days": 90,
        "languages": ["tr", "en"],
        "location": {
            "address": "Göltürkbükü Mah., Liman Cad., No:51/A, Bodrum, Muğla",
            "neighborhood": "Göltürkbükü (Türkbükü), Bodrum",
            "phone": "+90 252 377 56 12",
            "maps_url": "https://maps.google.com/?q=Miam+Restaurant+Golturkbuku+Bodrum",
        },
        "capacity": {
            "daily": 500, "tables_sea": 40,
            "tables_garden": 50, "bar_stools": 30,
        },
        "concept": {
            "type": "beach_restaurant_bar_club",
            "music_season": "DJ 29 Nisan–29 Ekim, diğer aylar canlı müzik",
            "seating": ["sea_view", "garden", "bar"],
            "dress_code": "Terlik/plaj şortu/dağınık kıyafet kabul edilmez",
            "bar_reservations": False,
            "private_events": True,
        },
        "rules": {
            "reservation_required": True,
            "walk_in_accepted": False,
            "bar_reservations": False,
            "group_deposit_above_people": 10,
            "group_deposit_percent": 25,
            "cancellation_policy": "En az 4 saat önceden iptal edilmelidir.",
            "no_show_policy": "15 dakika sonra masa başkasına verilebilir.",
        },
        "staff_phone": "+902523775612",
        "twilio_number": "",
        "wa_phone_number_id": "",
        "ai_system_prompt": MIAM_SYSTEM_PROMPT,
        "whatsapp_quick_replies": {
            "collect_period": [
                {"id": "breakfast", "title": "Kahvaltı (09-13)"},
                {"id": "lunch",     "title": "Öğle (13-17)"},
                {"id": "dinner",    "title": "Akşam (19-23)"},
            ],
            "collect_time_dinner": [
                {"id": "19:00", "title": "19:00"},
                {"id": "20:00", "title": "20:00"},
                {"id": "21:00", "title": "21:00"},
                {"id": "22:00", "title": "22:00"},
            ],
            "collect_party_size": [
                {"id": "2", "title": "2 Kişi"},
                {"id": "4", "title": "4 Kişi"},
                {"id": "6", "title": "6 Kişi"},
                {"id": "8+", "title": "8+ Kişi"},
            ],
            "collect_seating": [
                {"id": "sea",     "title": "🌊 Deniz tarafı"},
                {"id": "garden",  "title": "🌿 Bahçe"},
                {"id": "no_pref", "title": "Fark etmez"},
            ],
            "confirm_details": [
                {"id": "confirm_yes", "title": "✓ Evet, onayla"},
                {"id": "confirm_no",  "title": "Değiştir"},
            ],
        },
    }),
    "Europe/Istanbul")

    print(f"✓ Miam Restaurant & Bar → {restaurant_id}")

    # Masalar
    await conn.execute("DELETE FROM restaurant_tables WHERE restaurant_id = $1", restaurant_id)
    for label, capacity in TABLES:
        is_bookable = not label.startswith("Bar-")
        await conn.execute(
            "INSERT INTO restaurant_tables (restaurant_id, label, capacity, is_active) VALUES ($1,$2,$3,$4)",
            restaurant_id, label, capacity, is_bookable)
    print(f"✓ {len(TABLES)} masa ({sum(1 for l,_ in TABLES if l.startswith('Deniz'))} deniz + "
          f"{sum(1 for l,_ in TABLES if l.startswith('Bahçe'))} bahçe + "
          f"{sum(1 for l,_ in TABLES if l.startswith('Bar'))} bar)")

    # Menü
    await conn.execute("DELETE FROM menu_items WHERE restaurant_id = $1", restaurant_id)
    for i, (cat, ntr, nen, dtr, den, price, allergens, is_veg) in enumerate(MENU):
        await conn.execute("""
            INSERT INTO menu_items
            (restaurant_id, category, name_tr, name_en,
             description_tr, description_en,
             price, currency, allergens, is_vegetarian, sort_order)
            VALUES ($1,$2,$3,$4,$5,$6,$7,'TRY',$8,$9,$10)
        """, restaurant_id, cat, ntr, nen, dtr, den, price, allergens, is_veg, i)

    wine_count = sum(1 for m in MENU if 'Şarap' in m[0] or 'Şampanya' in m[0] or 'Kadeh' in m[0])
    food_count = len(MENU) - wine_count
    print(f"✓ Menü: {wine_count} şarap kalemi + {food_count} yemek kalemi")

    # Admin
    pwd_ctx = CryptContext(schemes=["bcrypt"])
    await conn.execute("""
        INSERT INTO staff (restaurant_id, username, password_hash, role, name)
        VALUES ($1,$2,$3,'manager',$4) ON CONFLICT (username) DO NOTHING
    """, restaurant_id, "miam_admin", pwd_ctx.hash("Miam2026!"), "Miam Yönetici")

    await conn.close()

    print(f"""
╔═══════════════════════════════════════════════════════════╗
║           MIAM KURULUM TAMAMLANDI ✓                      ║
╠═══════════════════════════════════════════════════════════╣
║  Admin giriş  : miam_admin / Miam2026!                   ║
║  Şarap listesi: {wine_count} kalem (tam ve gerçek)              ║
╠═══════════════════════════════════════════════════════════╣
║  KALAN EKSİKLER:                                         ║
║  □ Yemek menüsü (başlangıç/ana/tatlı + fiyatlar)         ║
║  □ Kış saatleri                                          ║
║  □ Google Maps kısa linki                                ║
║  □ Twilio numarası                                       ║
║  □ WhatsApp Phone Number ID                              ║
╚═══════════════════════════════════════════════════════════╝
""")

asyncio.run(seed())
